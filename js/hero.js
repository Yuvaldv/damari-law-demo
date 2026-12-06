/* A compass as you scroll: the ring and ticks draw in while the needle spins,
   then it swings, wobbles and settles on north, and "יש כיוון." appears. */
(() => {
  const hero = document.querySelector("[data-hero]");
  if (!hero) return;
  const needle = hero.querySelector("[data-needle]");
  const ring = hero.querySelector("[data-ring]");
  const ticks = [...hero.querySelectorAll("[data-ticks] path")];
  const len = 2 * Math.PI * 184;
  ring.style.strokeDasharray = len;
  const clamp = (x) => Math.min(1, Math.max(0, x));
  window.HERO = {
    update(p) {
      ring.style.strokeDashoffset = (len * (1 - clamp(p / 0.3))).toFixed(1);
      const shown = Math.round(clamp(p / 0.3) * ticks.length);
      ticks.forEach((t, i) => t.classList.toggle("on", i < shown));
      const t = clamp((p - 0.04) / 0.6);
      const spin = 900 * Math.pow(1 - t, 2.2);
      const wobble = 38 * Math.sin(t * Math.PI * 5) * Math.pow(1 - t, 1.5) * (t > 0 ? 1 : 0);
      needle.style.transform = `rotate(${(spin + wobble + 37 * (1 - t)).toFixed(2)}deg)`;
      hero.classList.toggle("is-set", p >= 0.66);
    },
  };
  window.HERO.update(0);
})();
