// Scrap Circle API — runs as a Neon Function (deploy with `neon deploy`).
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { attachDatabasePool } from '@neon/functions';
import { Pool } from 'pg';
import { createHmac, timingSafeEqual } from 'node:crypto';

const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 5 });
attachDatabasePool(pool);

const DEFAULT_CONTACT = {
  phone: '9738776573',
  whatsapp: '9738776573',
  email: 'scrapcircletraders@gmail.com',
  address: 'Your shop address\nCity - PIN code',
  supportHours: '9 AM - 7 PM, Monday to Sunday',
};

const SEED = [
  { name: 'Paper', items: [['Newspaper', '📰', 14, 'kg'], ['Books / Copies', '📚', 12, 'kg'], ['Cardboard', '📦', 8, 'kg']] },
  { name: 'Plastic', items: [['Soft Plastic', '🛍️', 10, 'kg'], ['Hard Plastic', '🧴', 8, 'kg']] },
  { name: 'Metals', items: [['Iron', '🔩', 26, 'kg'], ['Aluminium', '🥫', 105, 'kg'], ['Copper', '🔌', 425, 'kg'], ['Brass', '🔔', 305, 'kg']] },
  { name: 'E-Waste', items: [['Computer CPU', '🖥️', 400, 'pc'], ['Laptop', '💻', 300, 'pc']] },
];

// ---------- database setup (runs once per instance) ----------
let ready: Promise<void> | null = null;
function init() {
  ready ??= (async () => {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS scrap_groups (
        id SERIAL PRIMARY KEY, name TEXT NOT NULL, sort INT NOT NULL DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT now());
      CREATE TABLE IF NOT EXISTS scrap_items (
        id SERIAL PRIMARY KEY,
        group_id INT NOT NULL REFERENCES scrap_groups(id) ON DELETE CASCADE,
        name TEXT NOT NULL, icon TEXT NOT NULL DEFAULT '♻️',
        price NUMERIC(10,2) NOT NULL DEFAULT 0, unit TEXT NOT NULL DEFAULT 'kg',
        popular BOOLEAN NOT NULL DEFAULT false, sort INT NOT NULL DEFAULT 0);
      CREATE TABLE IF NOT EXISTS site_settings (key TEXT PRIMARY KEY, value JSONB NOT NULL);
    `);
    await pool.query(
      `INSERT INTO site_settings (key, value) VALUES ('contact', $1) ON CONFLICT (key) DO NOTHING`,
      [JSON.stringify(DEFAULT_CONTACT)]
    );
    const { rows } = await pool.query('SELECT count(*)::int AS n FROM scrap_groups');
    if (rows[0].n === 0) {
      for (const [gi, g] of SEED.entries()) {
        const r = await pool.query('INSERT INTO scrap_groups (name, sort) VALUES ($1,$2) RETURNING id', [g.name, gi]);
        for (const [ii, [name, icon, price, unit]] of g.items.entries()) {
          await pool.query(
            'INSERT INTO scrap_items (group_id,name,icon,price,unit,popular,sort) VALUES ($1,$2,$3,$4,$5,$6,$7)',
            [r.rows[0].id, name, icon, price, unit, ii === 0, ii]
          );
        }
      }
    }
  })().catch((e) => { ready = null; throw e; });
  return ready;
}

// ---------- auth: signed token, credentials from env ----------
const secret = () => process.env.ADMIN_TOKEN_SECRET || process.env.ADMIN_PASSWORD || '';
const sign = (data: string) => createHmac('sha256', secret()).update(data).digest('base64url');
const safeEq = (a: string, b: string) => {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};
function makeToken(user: string) {
  const payload = Buffer.from(JSON.stringify({ u: user, exp: Date.now() + 12 * 3600_000 })).toString('base64url');
  return `${payload}.${sign(payload)}`;
}
function checkToken(token?: string) {
  if (!token) return false;
  const [payload, sig] = token.split('.');
  if (!payload || !sig || !safeEq(sig, sign(payload))) return false;
  try { return JSON.parse(Buffer.from(payload, 'base64url').toString()).exp > Date.now(); } catch { return false; }
}

// ---------- helpers ----------
async function getRates() {
  const g = await pool.query('SELECT id, name FROM scrap_groups ORDER BY sort, id');
  const i = await pool.query('SELECT id, group_id, name, icon, price::float AS price, unit, popular FROM scrap_items ORDER BY sort, id');
  return g.rows.map((grp) => ({ ...grp, items: i.rows.filter((it) => it.group_id === grp.id) }));
}

type ItemIn = { name: string; icon: string; price: number; unit: string; popular?: boolean };
function cleanGroup(body: any) {
  const name = String(body?.name ?? '').trim();
  const items: ItemIn[] = Array.isArray(body?.items) ? body.items : [];
  if (!name) throw new Error('Group name is required');
  const clean = items
    .map((it) => ({
      name: String(it.name ?? '').trim(), icon: String(it.icon || '♻️'),
      price: Number(it.price), unit: it.unit === 'pc' ? 'pc' : 'kg', popular: !!it.popular,
    }))
    .filter((it) => it.name);
  if (clean.some((it) => !Number.isFinite(it.price) || it.price < 0)) throw new Error('Every item needs a valid price');
  return { name, items: clean };
}

async function saveGroup(id: number | null, body: any) {
  const { name, items } = cleanGroup(body);
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    if (id == null) {
      const r = await client.query(
        'INSERT INTO scrap_groups (name, sort) VALUES ($1, (SELECT coalesce(max(sort),0)+1 FROM scrap_groups)) RETURNING id', [name]);
      id = r.rows[0].id;
    } else {
      const r = await client.query('UPDATE scrap_groups SET name=$1 WHERE id=$2', [name, id]);
      if (r.rowCount === 0) throw new Error('Group not found');
      await client.query('DELETE FROM scrap_items WHERE group_id=$1', [id]);
    }
    for (const [i, it] of items.entries()) {
      await client.query(
        'INSERT INTO scrap_items (group_id,name,icon,price,unit,popular,sort) VALUES ($1,$2,$3,$4,$5,$6,$7)',
        [id, it.name, it.icon, it.price, it.unit, it.popular, i]);
    }
    await client.query('COMMIT');
    return id;
  } catch (e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }
}

// ---------- routes ----------
const app = new Hono();
app.use('*', cors({ origin: '*', allowHeaders: ['authorization', 'content-type'], allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'] }));
app.use('*', async (_c, next) => { await init(); await next(); });
app.onError((err, c) => c.json({ error: err.message || 'Server error' }, 400));

app.get('/', (c) => c.json({ ok: true, service: 'scrap-circle-api' }));
app.get('/rates', async (c) => c.json(await getRates()));
app.get('/contact', async (c) => {
  const r = await pool.query(`SELECT value FROM site_settings WHERE key='contact'`);
  return c.json({ ...DEFAULT_CONTACT, ...(r.rows[0]?.value ?? {}) });
});

app.post('/login', async (c) => {
  const { username = '', password = '' } = await c.req.json().catch(() => ({}));
  const U = process.env.ADMIN_USERNAME || '', P = process.env.ADMIN_PASSWORD || '';
  if (!U || !P) return c.json({ error: 'Admin login is not configured on the server' }, 500);
  if (!safeEq(String(username), U) || !safeEq(String(password), P)) return c.json({ error: 'Wrong username or password' }, 401);
  return c.json({ token: makeToken(U) });
});

// everything under /admin needs a valid token
app.use('/admin/*', async (c, next) => {
  const token = c.req.header('authorization')?.replace(/^Bearer\s+/i, '');
  if (!checkToken(token)) return c.json({ error: 'Please log in again' }, 401);
  await next();
});

app.get('/admin/check', (c) => c.json({ ok: true }));
app.post('/admin/groups', async (c) => c.json({ id: await saveGroup(null, await c.req.json()) }));
app.put('/admin/groups/:id', async (c) => c.json({ id: await saveGroup(Number(c.req.param('id')), await c.req.json()) }));
app.delete('/admin/groups/:id', async (c) => {
  await pool.query('DELETE FROM scrap_groups WHERE id=$1', [Number(c.req.param('id'))]);
  return c.json({ ok: true });
});
app.put('/admin/contact', async (c) => {
  const b = await c.req.json();
  const value = {
    phone: String(b.phone ?? '').trim(), whatsapp: String(b.whatsapp ?? b.phone ?? '').trim(),
    email: String(b.email ?? '').trim(), address: String(b.address ?? '').trim(),
    supportHours: String(b.supportHours ?? '').trim(),
  };
  if (!value.phone) throw new Error('Phone number is required');
  await pool.query(
    `INSERT INTO site_settings (key, value) VALUES ('contact', $1) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`,
    [JSON.stringify(value)]);
  return c.json(value);
});

export default app;
