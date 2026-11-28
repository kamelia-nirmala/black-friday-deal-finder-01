// The query a fresh visit starts from, and the translation between it and the URL hash.
//
// This is the only state module the shell loads, so it holds nothing that needs the deals: no counts, no maths,
// just the shape of a query and how it is spelled in a link. Everything that filters or renders arrives later.

export const EMPTY_QUERY = {
  q: '',
  category: 'all',
  store: 'all',
  cut: 'any',
  verdict: 'all',
  sort: 'biggest-cut',
};

export function isPristine(query) {
  return (
    query.q === '' &&
    query.category === 'all' &&
    query.store === 'all' &&
    query.cut === 'any' &&
    query.verdict === 'all'
  );
}

// Only what differs from the default goes into the hash, so a pristine list has a clean "#/" and a filtered one
// reads like "#/Toys?cut=thirty".
export function toHash(query) {
  const params = new URLSearchParams();
  if (query.q) params.set('q', query.q);
  if (query.store !== 'all') params.set('store', query.store);
  if (query.cut !== 'any') params.set('cut', query.cut);
  if (query.verdict !== 'all') params.set('verdict', query.verdict);
  if (query.sort !== EMPTY_QUERY.sort) params.set('sort', query.sort);
  const path = query.category === 'all' ? '/' : `/${encodeURIComponent(query.category)}`;
  const search = params.toString();
  return `#${path}${search ? '?' + search : ''}`;
}

// Three routes: the list (#/), one deal (#/deal/<id>) and the store board (#/board).
export function readHash(hash) {
  const raw = String(hash ?? '').replace(/^#/, '');
  if (!raw || raw === '/') return { route: 'list' };

  const dealMatch = /^\/deal\/(.+)$/.exec(raw);
  if (dealMatch) return { route: 'deal', id: decodeURIComponent(dealMatch[1]) };

  if (raw === '/board') return { route: 'board' };

  const [path, search] = raw.split('?');
  const params = new URLSearchParams(search ?? '');
  const query = { ...EMPTY_QUERY };
  if (path && path !== '/') query.category = decodeURIComponent(path.replace(/^\//, ''));
  for (const key of ['q', 'store', 'cut', 'verdict', 'sort']) {
    const value = params.get(key);
    if (value) query[key] = value;
  }
  return { route: 'list', query };
}
