// Translates every visible string in place, including content React adds later. Needs internet.
export const LANGUAGES = [["en", "English"], ["hi", "हिन्दी"], ["te", "తెలుగు"], ["ta", "தமிழ்"], ["ar", "العربية"], ["fr", "Français"]];
const ATTRS = ["placeholder", "aria-label", "title", "alt"];
const originals = new WeakMap();
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ } };
export const currentLanguage = () => read("neon-lang", "en");

let timer, busy = false, again = false;

function slots() {
  const list = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const el = node.nodeType === 3 ? node.parentElement : node;
    if (el.closest(".notranslate, script, style")) continue;
    if (node.nodeType === 3) {
      if (el.tagName !== "TEXTAREA") list.push([node, "text", node.nodeValue]);
    } else ATTRS.forEach((a) => el.hasAttribute(a) && list.push([node, a, el.getAttribute(a)]));
  }
  return list.map(([node, key, value]) => {
    const saved = originals.get(node) || {};
    if (!saved[key] || saved[key].shown !== value) saved[key] = { source: value, shown: value };
    originals.set(node, saved);
    return { node, key, entry: saved[key] };
  }).filter((s) => /[a-z]{2}/i.test(s.entry.source));
}

function show({ node, key, entry }, value) {
  if (entry.shown === value) return;
  // Keep the English value of dropdown options, so filters and forms still work.
  const option = key === "text" && node.parentElement.tagName === "OPTION" && node.parentElement;
  if (option && !option.hasAttribute("value")) option.setAttribute("value", entry.source);
  entry.shown = value;
  if (key === "text") node.nodeValue = value;
  else node.setAttribute(key, value);
}

async function request(text, lang) {
  const res = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${lang}&dt=t&q=${encodeURIComponent(text)}`);
  if (!res.ok) throw new Error("Translation failed");
  return (await res.json())[0].map((part) => part[0]).join("");
}

async function run() {
  if (busy) { again = true; return; }
  busy = true;
  const lang = currentLanguage();
  const all = slots();
  if (lang === "en") all.forEach((s) => show(s, s.entry.source));
  else {
    const cache = read(`neon-tr-${lang}`, {});
    const clean = (s) => s.entry.source.replace(/\s+/g, " ").trim();
    const apply = () => all.forEach((s) => cache[clean(s)] && currentLanguage() === lang && show(s, s.entry.source.replace(s.entry.source.trim(), () => cache[clean(s)])));
    apply();
    const missing = [...new Set(all.map(clean))].filter((t) => !cache[t]);
    try {
      while (missing.length && currentLanguage() === lang) {
        const batch = [missing.shift()];
        while (missing.length && batch.join("\n").length + missing[0].length < 1200) batch.push(missing.shift());
        let out = (await request(batch.join("\n"), lang)).split("\n");
        if (out.length !== batch.length) out = await Promise.all(batch.map((t) => request(t, lang)));
        batch.forEach((t, i) => { cache[t] = out[i].trim(); });
        apply();
      }
      write(`neon-tr-${lang}`, cache);
    } catch {
      window.dispatchEvent(new CustomEvent("neon-toast", { detail: "Translation is unavailable. Check your connection." }));
      again = false;
      busy = false;
      return;
    }
  }
  busy = false;
  if (again || currentLanguage() !== lang) { again = false; schedule(); }
}

function schedule() { clearTimeout(timer); timer = setTimeout(run, 80); }

function direction() {
  document.documentElement.lang = currentLanguage();
  document.documentElement.dir = currentLanguage() === "ar" ? "rtl" : "ltr";
}

export function setLanguage(code) {
  write("neon-lang", code);
  direction();
  window.dispatchEvent(new Event("neon-lang"));
  schedule();
}

export function startTranslator() {
  document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
  direction();
  new MutationObserver(() => currentLanguage() !== "en" && schedule())
    .observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  schedule();
}
