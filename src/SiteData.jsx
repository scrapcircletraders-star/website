import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from './api.js';
import { defaultContact } from './config.js';

const Ctx = createContext(null);

// Turns "97387 76573" into "919738776573" for wa.me / tel: links.
export const toIntl = (num = '') => {
  const d = String(num).replace(/\D/g, '');
  return d.length === 10 ? '91' + d : d;
};

export function SiteDataProvider({ children }) {
  const [contact, setContact] = useState(defaultContact);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const reload = useCallback(async () => {
    try {
      const [c, r] = await Promise.all([api('/contact'), api('/rates')]);
      setContact(c);
      setGroups(r);
      setError('');
    } catch (e) {
      setError('Could not load latest rates. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { reload(); }, [reload]);

  const phoneIntl = toIntl(contact.phone);
  const whatsappIntl = toIntl(contact.whatsapp || contact.phone);
  return (
    <Ctx.Provider value={{ contact, groups, loading, error, reload, phoneIntl, whatsappIntl }}>
      {children}
    </Ctx.Provider>
  );
}

export const useSiteData = () => useContext(Ctx);
