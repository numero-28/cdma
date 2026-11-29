/* =========================================================
   CDMA · Ciudad de Madrid — Menú
   ========================================================= */

// Enlace de Google Maps del local. Cuando lo tengas, pégalo aquí
// y se aplica a las dos direcciones (landing y footer).
const MAPS_URL = "";

// Cuánto baja la página al pulsar el botón (0.3 = 30% de la pantalla).
const REVEAL = 0.3;

// Duración de las animaciones de scroll, en milisegundos.
const DURATION = 1100;

(function () {
  const html = document.documentElement;
  const cta = document.getElementById("cta");
  const backTop = document.getElementById("back-top");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Enlace de Maps
  if (MAPS_URL) {
    document.querySelectorAll(".js-maps").forEach((a) => (a.href = MAPS_URL));
  }

  // Siempre empieza arriba y con el scroll bloqueado
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.scrollTo(0, 0);
  html.classList.add("is-locked");

  // Scroll animado con easing
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  let rafId = null;

  function scrollToY(target) {
    cancelAnimationFrame(rafId);
    const start = window.scrollY;
    const distance = target - start;

    if (reduceMotion || Math.abs(distance) < 2) {
      window.scrollTo(0, target);
      return;
    }

    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min((now - t0) / DURATION, 1);
      window.scrollTo(0, start + distance * ease(p));
      if (p < 1) rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
  }

  // Si el usuario toca la rueda o la pantalla, se cancela la animación
  ["wheel", "touchstart"].forEach((evt) =>
    window.addEventListener(evt, () => cancelAnimationFrame(rafId), { passive: true })
  );

  // "A POR LO QUE VIENES": desbloquea y revela parte del menú
  cta.addEventListener("click", () => {
    html.classList.remove("is-locked");
    scrollToY(Math.round(window.innerHeight * REVEAL));
  });

  // Al ser un <div>, que también funcione con Enter y Espacio
  cta.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      cta.click();
    }
  });

  // Logo del footer: vuelve a la landing
  backTop.addEventListener("click", (e) => {
    e.preventDefault();
    scrollToY(0);
  });
})();