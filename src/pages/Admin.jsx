import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { ICONS, business } from '../config.js';
import { useSiteData } from '../SiteData.jsx';

const TOKEN_KEY = 'scrapcircle_admin_token';
const emptyItem = () => ({ name: '', icon: '♻️', price: '', unit: 'kg', popular: false });

// ---------------- Login ----------------
function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setError('');
    try {
      const { token } = await api('/login', { method: 'POST', body: { username, password } });
      sessionStorage.setItem(TOKEN_KEY, token);
      onLogin(token);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="admin-login">
      <form className="form single" onSubmit={submit}>
        <div className="logo center-logo"><span className="logo-icon">♻</span>{business.name}</div>
        <h3>Admin Login</h3>
        <label>Username<input required autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value)} /></label>
        <label>Password<input required type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        {error && <p className="error">{error}</p>}
        <button className="btn btn-dark" disabled={busy}>{busy ? 'Logging in...' : 'Login'}</button>
      </form>
    </div>
  );
}

// ---------------- Icon picker ----------------
function IconPicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="icon-picker">
      <button type="button" className="icon-btn" onClick={() => setOpen(!open)} title="Choose icon">{value}</button>
      {open && (
        <div className="icon-grid" onMouseLeave={() => setOpen(false)}>
          {ICONS.map((ic) => (
            <button type="button" key={ic} className={ic === value ? 'sel' : ''} onClick={() => { onChange(ic); setOpen(false); }}>{ic}</button>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------------- Group editor (group + many items) ----------------
function GroupEditor({ initial, token, onSaved, onCancel, onAuthFail }) {
  const [name, setName] = useState(initial?.name || '');
  const [items, setItems] = useState(initial?.items?.length ? initial.items.map((i) => ({ ...i })) : [emptyItem()]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const update = (idx, key, val) => setItems(items.map((it, i) => (i === idx ? { ...it, [key]: val } : it)));
  const remove = (idx) => setItems(items.filter((_, i) => i !== idx));

  const save = async (e) => {
    e.preventDefault();
    setBusy(true); setError('');
    try {
      const body = { name, items: items.filter((i) => i.name.trim()).map((i) => ({ ...i, price: Number(i.price) })) };
      if (initial?.id) await api(`/admin/groups/${initial.id}`, { method: 'PUT', body, token });
      else await api('/admin/groups', { method: 'POST', body, token });
      onSaved();
    } catch (err) {
      if (err.status === 401) return onAuthFail();
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="group-editor" onSubmit={save}>
      <label className="group-name">Group name
        <input required placeholder="e.g. Metals" value={name} onChange={(e) => setName(e.target.value)} />
      </label>

      <div className="item-head">
        <span>Icon</span><span>Item name</span><span>Price (₹)</span><span>Per</span><span title="Show on home page">Home</span><span />
      </div>
      {items.map((it, idx) => (
        <div className="item-row" key={idx}>
          <IconPicker value={it.icon} onChange={(v) => update(idx, 'icon', v)} />
          <input placeholder="e.g. Copper" value={it.name} onChange={(e) => update(idx, 'name', e.target.value)} />
          <input type="number" min="0" step="0.01" placeholder="0" required={!!it.name.trim()} value={it.price} onChange={(e) => update(idx, 'price', e.target.value)} />
          <select value={it.unit} onChange={(e) => update(idx, 'unit', e.target.value)}>
            <option value="kg">kg</option><option value="pc">piece</option>
          </select>
          <input type="checkbox" checked={!!it.popular} onChange={(e) => update(idx, 'popular', e.target.checked)} title="Show in Popular Rates on home page" />
          <button type="button" className="icon-del" onClick={() => remove(idx)} title="Remove item">✕</button>
        </div>
      ))}
      <button type="button" className="btn btn-outline" onClick={() => setItems([...items, emptyItem()])}>+ Add item</button>

      {error && <p className="error">{error}</p>}
      <div className="editor-actions">
        <button type="button" className="btn btn-plain" onClick={onCancel}>Cancel</button>
        <button className="btn btn-dark" disabled={busy}>{busy ? 'Saving...' : 'Save'}</button>
      </div>
    </form>
  );
}

// ---------------- Rates tab ----------------
function RatesTab({ token, onAuthFail }) {
  const { groups, reload } = useSiteData();
  const [editing, setEditing] = useState(null); // null | 'new' | group

  const saved = async () => { await reload(); setEditing(null); };
  const del = async (g) => {
    if (!window.confirm(`Delete group "${g.name}" and all ${g.items.length} items in it? This cannot be undone.`)) return;
    try { await api(`/admin/groups/${g.id}`, { method: 'DELETE', token }); await reload(); }
    catch (err) { if (err.status === 401) onAuthFail(); else alert(err.message); }
  };

  if (editing) {
    return (
      <div className="admin-card">
        <h2>{editing === 'new' ? 'Add Group' : `Edit ${editing.name}`}</h2>
        <GroupEditor initial={editing === 'new' ? null : editing} token={token} onSaved={saved} onCancel={() => setEditing(null)} onAuthFail={onAuthFail} />
      </div>
    );
  }

  return (
    <>
      <div className="section-head">
        <h2>Scrap Groups & Items</h2>
        <button className="btn btn-dark" onClick={() => setEditing('new')}>+ Add Group</button>
      </div>
      {!groups.length && <p className="muted">No groups yet. Click "Add Group" to create one.</p>}
      {groups.map((g) => (
        <div className="admin-card" key={g.id}>
          <div className="section-head">
            <h3>{g.name} <small className="muted">({g.items.length} items)</small></h3>
            <div className="editor-actions">
              <button className="btn btn-outline" onClick={() => setEditing(g)}>Edit</button>
              <button className="btn btn-danger" onClick={() => del(g)}>Delete</button>
            </div>
          </div>
          <div className="admin-items">
            {g.items.map((i) => (
              <span className="chip" key={i.id}><span>{i.icon}</span>{i.name} — ₹{i.price}/{i.unit}{i.popular ? ' ⭐' : ''}</span>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

// ---------------- Contact tab ----------------
function ContactTab({ token, onAuthFail }) {
  const { contact, reload } = useSiteData();
  const [form, setForm] = useState(contact);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => setForm(contact), [contact]);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    setBusy(true); setMsg('');
    try { await api('/admin/contact', { method: 'PUT', body: form, token }); await reload(); setMsg('✅ Saved'); }
    catch (err) { if (err.status === 401) onAuthFail(); else setMsg(err.message); }
    finally { setBusy(false); }
  };

  return (
    <div className="admin-card">
      <h2>Contact Details</h2>
      <form className="form" onSubmit={save}>
        <label>Phone number<input required value={form.phone} onChange={set('phone')} /></label>
        <label>WhatsApp number<input value={form.whatsapp} onChange={set('whatsapp')} /></label>
        <label className="full">Email<input type="email" value={form.email} onChange={set('email')} /></label>
        <label className="full">Address<textarea rows={3} placeholder={'Shop name\nStreet, Area\nCity - PIN'} value={form.address} onChange={set('address')} /></label>
        <label className="full">Support hours<input value={form.supportHours} onChange={set('supportHours')} /></label>
        <div className="full editor-actions">
          {msg && <span className="muted">{msg}</span>}
          <button className="btn btn-dark" disabled={busy}>{busy ? 'Saving...' : 'Save'}</button>
        </div>
      </form>
    </div>
  );
}

// ---------------- Page ----------------
export default function Admin() {
  const [token, setToken] = useState(() => sessionStorage.getItem(TOKEN_KEY));
  const [tab, setTab] = useState('rates');

  const logout = () => { sessionStorage.removeItem(TOKEN_KEY); setToken(null); };

  // Check a saved token is still valid.
  useEffect(() => {
    if (token) api('/admin/check', { token }).catch(logout);
  }, [token]);

  if (!token) return <Login onLogin={setToken} />;

  return (
    <div className="container page admin">
      <div className="section-head">
        <h1>Admin</h1>
        <button className="btn btn-plain" onClick={logout}>Logout</button>
      </div>
      <div className="filter-row admin-tabs">
        <button className={tab === 'rates' ? 'pill active' : 'pill'} onClick={() => setTab('rates')}>Scrap Rates</button>
        <button className={tab === 'contact' ? 'pill active' : 'pill'} onClick={() => setTab('contact')}>Contact Details</button>
      </div>
      {tab === 'rates' ? <RatesTab token={token} onAuthFail={logout} /> : <ContactTab token={token} onAuthFail={logout} />}
    </div>
  );
}
