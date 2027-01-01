export function load(key) {
  try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; }
}
export function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
}
export function match(text, list) {
  const words = text.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2);
  return list
    .map((p) => {
      const haystack = `${p.name} ${p.category} ${p.subcategory} ${p.spec} ${p.material} ${p.origin}`.toLowerCase();
      return { ...p, hits: [...new Set(words.filter((w) => haystack.includes(w)))] };
    })
    .filter((p) => p.hits.length)
    .sort((a, b) => b.hits.length - a.hits.length);
}
