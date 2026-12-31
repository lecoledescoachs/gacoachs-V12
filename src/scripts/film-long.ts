// Lecteur des films : des plans qui se poussent l'un l'autre, légendes synchronisées, pause, pas de son.
import { borne, doux, rendre } from './film-ga';
import { image } from './film-infos';
import { creerLieux } from './film-lieux';
function monter(racine: HTMLElement) {
  const F = JSON.parse(racine.querySelector('script[type="application/json"]')!.textContent || '{}'), P = F.plans as any[];
  const cv = racine.querySelector('canvas')!, c = cv.getContext('2d')!, bt = racine.querySelector<HTMLButtonElement>('[data-pause]')!, caps = [...racine.querySelectorAll<HTMLElement>('[data-cap]')], barre = racine.querySelector<HTMLElement>('[data-barre] i')!, compte = racine.querySelector<HTMLElement>('[data-compte]');
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches, DEB: number[] = []; let T = 0; for (const p of P) { DEB.push(T); T += p.d; }
  const lieux: any = F.lieux ? creerLieux(c, F.lieux) : null, PASS = .62;
  let W = 0, HT = 0, t = calme ? T - .6 : 0, avant = 0, vu = false, pause = calme, boucle = 0, actif = -1, pret = false, parti = calme, tours = 0;
  const charger = () => { if (pret) return; pret = true; (F.images || []).forEach(image); };
  const plan = (i: number, l: number) => { const p = P[i]; if (p.plein) lieux[p.plein]((p.off || 0) + l); else rendre(c, p.sc, l, W, HT); };
  function dessiner() {
    if (!W) return; let i = P.length - 1; while (i > 0 && t < DEB[i]) i--; const l = t - DEB[i]; c.globalAlpha = 1;
    if (i > 0 && l < PASS && !P[i].lie) {
      const u = doux(l / PASS), X = W * (1 - u);
      c.save(); c.beginPath(); c.rect(0, 0, X, HT); c.clip(); c.translate(-W * .28 * u, 0); plan(i - 1, P[i - 1].d + l); c.restore();
      c.save(); c.beginPath(); c.rect(X, 0, W - X, HT); c.clip(); c.translate(W * .28 * (1 - u), 0); plan(i, l); c.restore();
      const g = c.createLinearGradient(X - 70, 0, X + 70, 0), a = Math.sin(u * Math.PI); g.addColorStop(0, 'rgba(60,130,255,0)'); g.addColorStop(.5, `rgba(190,216,255,${.8 * a})`); g.addColorStop(1, 'rgba(60,130,255,0)'); c.fillStyle = g; c.fillRect(X - 70, 0, 140, HT);
    } else plan(i, l);
    const v = calme ? 0 : Math.max(tours ? 1 - t / .6 : 0, (t - T + .5) / .5); if (v > 0) { c.fillStyle = `rgba(6,13,31,${borne(v)})`; c.fillRect(0, 0, W, HT); }
    if (i !== actif) { actif = i; caps.forEach((e, k) => e.classList.toggle('on', k === i)); }
    if (compte && lieux && P[i].plein === 'villes') compte.textContent = String(Math.max(1, lieux.compte(l)));
    barre.style.transform = `scaleX(${borne(t / T)})`;
  }
  function tour(n: number) { boucle = 0; if (!vu || pause || document.hidden) return; t += Math.min(.05, (n - avant) / 1000); avant = n; if (t >= T) { t = 0; tours++; } dessiner(); boucle = requestAnimationFrame(tour); }
  const lancer = () => { if (!boucle && vu && !pause && parti) { avant = performance.now(); boucle = requestAnimationFrame(tour); } };
  const etat = () => { racine.classList.toggle('en-pause', pause); bt.setAttribute('aria-label', pause ? 'Lire le film' : 'Mettre le film en pause'); };
  bt.addEventListener('click', () => { pause = !pause; etat(); lancer(); }); document.addEventListener('visibilitychange', lancer);
  new ResizeObserver(() => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, r.width < 900 ? 1.6 : 2); W = r.width; HT = r.height; cv.width = Math.round(W * d); cv.height = Math.round(HT * d); c.setTransform(d, 0, 0, d, 0, 0); lieux?.taille(W, HT); dessiner(); }).observe(cv);
  new IntersectionObserver((e) => { vu = e[0].isIntersecting; if (vu) setTimeout(charger, calme ? 0 : 3500); lancer(); }, { threshold: .12 }).observe(cv);
  // la première image est affichée tout de suite, la lecture attend que la page soit chargée
  const partir = () => setTimeout(() => { parti = true; lancer(); }, 1300); if (document.readyState === 'complete') partir(); else addEventListener('load', partir, { once: true });
  document.fonts?.ready.then(() => { lieux?.taille(W, HT); dessiner(); }); if (calme) { charger(); setTimeout(dessiner, 900); } etat();
  Object.assign(racine, { duree: T, plans: DEB, allerA: (s: number) => { charger(); pause = true; t = s; dessiner(); etat(); } });
}
document.querySelectorAll<HTMLElement>('[data-film]').forEach((e) => { if (!e.dataset.pret) { e.dataset.pret = '1'; monter(e); } });
