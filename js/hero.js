/* "נדחתה" → "התקבלה": a decision letter rises off a lamp-lit desk as you scroll,
   red ink strikes through the rejection, and an approval stamp slams down. */
(() => {
  const hero = document.querySelector("[data-hero]");
  if (!hero) return;
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const out3 = (t) => 1 - Math.pow(1 - t, 3);
  const in2 = (t) => t * t;
  let stamped = false;
  window.HERO = {
    update(p) {
      const rise = out3(clamp(p / 0.38));
      const strike = out3(clamp((p - 0.38) / 0.16));
      const slam = in2(clamp((p - 0.58) / 0.1));
      hero.style.setProperty("--rise", rise.toFixed(4));
      hero.style.setProperty("--strike", strike.toFixed(4));
      hero.style.setProperty("--slam", slam.toFixed(4));
      const now = slam >= 0.999;
      if (now !== stamped) { stamped = now; hero.classList.toggle("is-stamped", now); }
    },
  };
  window.HERO.update(0);
})();
