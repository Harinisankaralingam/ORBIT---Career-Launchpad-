import { useCallback, useEffect, useState } from 'react';
import api, { message } from '../services/api';
export default function useFetch(url) {
  const [state, set] = useState({ loading: true });
  const load = useCallback(signal => api.get(url, { signal }).then(r => set({ data: r.data }))
    .catch(e => e.code !== 'ERR_CANCELED' && set({ error: message(e) })), [url]);
  useEffect(() => { const c = new AbortController(); set({ loading: true }); load(c.signal); return () => c.abort(); }, [load]);
  return { ...state, reload: () => load() };
}
