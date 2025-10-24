/* utility functions */
function save(key, arr){ localStorage.setItem(key, JSON.stringify(arr||[])); }
function load(key){ try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch(e){ return []; } }
function qsParam(name){ const u = new URL(location.href); return u.searchParams.get(name); }
