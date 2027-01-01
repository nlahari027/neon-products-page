// Friendly inline validation for every form on the site.
const today = () => new Date().toLocaleDateString("en-CA");
const NAME = ["name", "contactName"];

function prepare(field) {
  const { name, type, form } = field;
  const isProductName = NAME.includes(name) && form?.querySelector('[name="stock"]');
  if (NAME.includes(name) && !isProductName) { field.minLength = 2; field.maxLength = 60; field.pattern = "[\\p{L} .'\\-]{2,60}"; }
  if (type === "email") field.pattern = "[^@\\s]+@[^@\\s]+\\.[A-Za-z]{2,}";
  if (type === "tel") { field.pattern = "\\+?[0-9 \\-]{7,15}"; field.maxLength = 16; }
  if (name === "quantity") { field.min = 1; field.step = 1; }
  if (field.tagName === "TEXTAREA") { field.maxLength = 500; if (field.required) field.minLength = 10; }
  if (type === "date") field.min = today();
  if (type === "file") field.setCustomValidity(field.files[0]?.size > 5 * 1024 * 1024 ? "File must be smaller than 5 MB." : "");
}

function message(field) {
  const v = field.validity;
  if (v.valueMissing) return "This field is required.";
  if (field.type === "email" && !v.valid) return "Enter a valid email, like name@company.com.";
  if (field.type === "tel" && v.patternMismatch) return "Enter 7 to 15 digits.";
  if (NAME.includes(field.name) && v.patternMismatch) return "Use letters only, at least 2.";
  if (v.tooShort) return `Enter at least ${field.minLength} characters.`;
  return field.validationMessage;
}

function show(field) {
  const label = field.closest("label");
  if (!label) return;
  label.querySelector(".error")?.remove();
  const bad = !field.validity.valid;
  field.setAttribute("aria-invalid", bad);
  if (!bad) return;
  const note = document.createElement("span");
  note.className = "error";
  note.textContent = message(field);
  label.append(note);
}

export function startValidation() {
  const isField = (el) => el.matches?.("form input, form select, form textarea") && !el.closest(".searchbox");
  document.addEventListener("focusin", (e) => isField(e.target) && prepare(e.target));
  document.addEventListener("click", (e) => {
    e.target.closest?.("button")?.form?.querySelectorAll("input, select, textarea").forEach((f) => isField(f) && prepare(f));
  }, true);
  document.addEventListener("focusout", (e) => isField(e.target) && show(e.target));
  document.addEventListener("input", (e) => {
    if (!isField(e.target)) return;
    prepare(e.target);
    if (e.target.getAttribute("aria-invalid") === "true") show(e.target);
  });
  document.addEventListener("invalid", (e) => { e.preventDefault(); show(e.target); e.target.form?.querySelector(":invalid")?.focus(); }, true);
  document.addEventListener("reset", (e) => e.target.querySelectorAll(".error").forEach((n) => n.remove()), true);
}
