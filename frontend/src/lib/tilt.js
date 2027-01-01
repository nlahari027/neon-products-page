// Tilts the product card under the mouse pointer.
const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let active = null;

function reset() {
  if (active) active.style.transform = "";
  active = null;
}

if (!still) {
  document.addEventListener("pointermove", (e) => {
    const card = e.pointerType === "mouse" ? e.target.closest?.(".card") : null;
    if (card !== active) reset();
    if (!card) return;
    active = card;
    const box = card.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    card.style.transform = `perspective(800px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-6px)`;
  });
  document.addEventListener("pointerleave", reset);
}
