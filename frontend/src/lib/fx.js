// Motion that answers a click: the product flies to the cart, saving bursts into hearts.
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const float = (el, x, y) => { Object.assign(el.style, { position: "fixed", left: `${x}px`, top: `${y}px`, zIndex: 999, pointerEvents: "none" }); el.classList.add("notranslate"); document.body.append(el); return el; };

document.addEventListener("click", (e) => {
  const button = e.target.closest?.("[data-fx]");
  if (!button || still()) return;
  const b = button.getBoundingClientRect();
  if (button.dataset.fx === "save") {
    for (let i = 0; i < 12; i++) {
      const heart = float(document.createElement("span"), b.x + b.width / 2, b.y);
      heart.textContent = "♥";
      heart.style.color = i % 2 ? "#ff6a00" : "#ffb300";
      const angle = (i / 12) * Math.PI * 2;
      heart.animate([{ transform: "scale(.4)" }, { transform: `translate(${Math.cos(angle) * 70}px, ${Math.sin(angle) * 70}px) scale(1.6) rotate(${i * 30}deg)`, opacity: 0 }], { duration: 750, easing: "cubic-bezier(.2,.8,.3,1)" }).onfinish = () => heart.remove();
    }
    return;
  }
  const source = button.closest(".card, li, .preview")?.querySelector("img");
  const cart = document.querySelector(".cart");
  if (!source || !cart) return;
  const a = source.getBoundingClientRect(), c = cart.getBoundingClientRect();
  const y = Math.max(c.y, 10);
  const ghost = float(source.cloneNode(), b.x, b.y - 60);
  Object.assign(ghost.style, { width: `${Math.min(a.width, 160)}px`, height: "100px", objectFit: "cover", borderRadius: "14px", boxShadow: "0 12px 30px #0004" });
  const dx = c.x - b.x - 60, dy = y - b.y + 10;
  ghost.animate([
    { transform: "none" },
    { transform: `translate(${dx / 2}px, ${Math.min(dy, 0) - 140}px) scale(.7) rotate(12deg)`, offset: 0.45 },
    { transform: `translate(${dx}px, ${dy}px) scale(.1) rotate(360deg)` },
  ], { duration: 900, easing: "ease-in-out" }).onfinish = () => {
    ghost.remove();
    cart.animate([{ scale: 1 }, { scale: 1.8, rotate: "-18deg" }, { scale: 0.85, rotate: "12deg" }, { scale: 1 }], 600);
  };
}, true);
