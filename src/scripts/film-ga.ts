// Films GA : une scène de nuit, un seul point de lumière, le coach en bleu. Dessiné en canvas, sans bibliothèque.
// Repère : sol à y = 0, le haut est négatif, une personne mesure environ 400 unités.
type P = { p: number[]; t: number; h: number; fl: number[]; fr: number[]; hl: number[]; hr: number[]; oy?: number };
export type Cle = [number, number, any];
const H = 400, DUREE = 14;
export const TAU = Math.PI * 2;
const rad = (d: number) => (d * Math.PI) / 180;
export const borne = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const doux = (u: number) => { u = borne(u); return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
// petit recul avant, léger dépassement après
export const elan = (u: number) => { u = borne(u); const s = 1.1; return u < .5 ? (Math.pow(2 * u, 2) * ((s + 1) * 2 * u - s)) / 2 : (Math.pow(2 * u - 2, 2) * ((s + 1) * (u * 2 - 2) + s) + 2) / 2; };

const pose = (o: Partial<P> = {}): P => ({ p: [0, -.485], t: 0, h: 0, fl: [-.045, 0], fr: [.05, 0], hl: [-.05, .285], hr: [.06, .285], ...o });
const POSES: Record<string, P> = {
  debout: pose(), fier: pose({ t: -3, h: -5, hl: [-.09, .27], hr: [.09, .27] }),
  las: pose({ t: 9, h: 22, hl: [.03, .285], hr: [.08, .28] }),
  assis: pose({ p: [-.02, -.275], t: 3, fl: [.2, 0], fr: [.24, 0], hl: [.17, .19], hr: [.2, .19] }),
  affale: pose({ p: [0, -.27], t: 15, h: 26, fl: [.2, 0], fr: [.25, 0], hl: [.17, .21], hr: [.21, .2] }),
  tape: pose({ p: [-.02, -.275], t: 14, h: 16, fl: [.18, 0], fr: [.23, 0], hl: [.24, .12], hr: [.26, .12] }),
  avant: pose({ p: [.02, -.29], t: 36, h: -14, fl: [.13, 0], fr: [.17, 0], hl: [.22, .1], hr: [.24, .1] }),
  squat: pose({ p: [-.13, -.27], t: 32, h: -16, fl: [-.05, 0], fr: [.06, 0], hl: [.27, -.03], hr: [.29, -.03] }),
  squatRate: pose({ p: [-.04, -.33], t: 54, h: 14, fl: [-.05, 0], fr: [.05, 0], hl: [.1, .26], hr: [.12, .26] }),
  bras: pose({ t: -3, h: -8, hl: [-.1, -.29], hr: [.12, -.29] }),
  epaules: pose({ hl: [.09, -.02], hr: [.13, -.02] }), pousse: pose({ h: -6, hl: [-.02, -.3], hr: [.05, -.3] }),
  genouG: pose({ t: 2, fl: [.12, -.25], hl: [-.12, .2], hr: [.2, .02] }), genouD: pose({ t: 2, fr: [.14, -.25], hl: [.18, .02], hr: [-.1, .2] }),
  fente: pose({ p: [0, -.36], fl: [-.27, 0], fr: [.22, 0], hl: [-.02, .27], hr: [.05, .27] }),
  equilibre: pose({ t: 6, fl: [-.22, -.13], hl: [-.24, .04], hr: [.27, .04] }),
  montre: pose({ t: 4, h: 4, hl: [-.04, .28], hr: [.29, -.01] }), notes: pose({ h: 14, hl: [.16, .13], hr: [.19, .12] }),
  salue: pose({ t: -2, h: -3, hr: [.13, -.26] }), micro: pose({ t: -3, h: -4, hl: [-.2, .16], hr: [.13, -.04] }),
  microHaut: pose({ t: -10, h: -16, hl: [-.2, -.24], hr: [.12, -.07], fl: [-.12, 0], fr: [.11, 0] }),
  parle: pose({ t: 3, hl: [.18, .08], hr: [.27, .02] }), hanche: pose({ t: -5, h: -6, fl: [-.1, 0], fr: [.09, 0], hl: [-.1, .27], hr: [.03, .19] }),
  accroupi: pose({ p: [-.09, -.3], t: 28, h: -10, hl: [-.2, .14], hr: [-.17, .16] }),
  saut: pose({ t: -5, h: -12, fl: [-.12, -.04], fr: [.08, -.01], hl: [-.16, -.27], hr: [.18, -.27], oy: -.2 }),
  planche: pose({ p: [0, -.2], t: 73, h: -44, fl: [-.425, 0], fr: [-.41, 0], hl: [-.01, .275], hr: [.015, .275] }), pompe: pose({ p: [0, -.125], t: 83, h: -48, fl: [-.445, 0], fr: [-.43, 0], hl: [-.01, .13], hr: [.015, .13] }),
  souleveBas: pose({ p: [-.13, -.27], t: 44, h: -14, fl: [-.05, 0], fr: [.06, 0], hl: [.1, .25], hr: [.13, .25] }), dosRond: pose({ p: [-.05, -.42], t: 82, h: 26, hl: [.03, .28], hr: [.06, .28] }), porte: pose({ t: -2, hl: [.17, .17], hr: [.19, .17] }),
  etire: pose({ t: -9, h: -8, hl: [.05, -.29], hr: [.07, .27] }), respire: pose({ t: -5, h: -10, hl: [-.2, .2], hr: [.2, .2] }), souffle: pose({ p: [-.06, -.45], t: 42, h: -4, hl: [-.06, .24], hr: [-.02, .25] }),
  boxe: pose({ t: 6, fl: [-.13, 0], fr: [.09, 0], hl: [.13, .02], hr: [.16, -.03] }), direct: pose({ t: 13, fl: [-.13, 0], fr: [.1, 0], hl: [.12, .03], hr: [.3, -.01] }),
  danseG: pose({ t: -6, h: -6, fl: [-.15, 0], fr: [.12, -.07], hl: [-.24, -.12], hr: [.2, .12] }), danseD: pose({ t: 5, h: 4, fl: [-.13, -.07], fr: [.13, 0], hl: [-.2, .12], hr: [.24, -.13] }),
  assisBras: pose({ p: [-.02, -.275], t: -2, h: -6, fl: [.2, 0], fr: [.24, 0], hl: [.02, -.29], hr: [.07, -.29] }), assisJambe: pose({ p: [-.02, -.275], t: 2, fl: [.2, 0], fr: [.4, -.2], hl: [.1, .22], hr: [.13, .22] }), assisPousse: pose({ p: [-.02, -.275], t: 6, fl: [.2, 0], fr: [.24, 0], hl: [.27, .04], hr: [.29, .04] }),
  tireH: pose({ t: 4, hl: [.28, .03], hr: [.29, .03] }), tireB: pose({ t: -6, hl: [.03, .15], hr: [.06, .15] }), curlB: pose({ hl: [.02, .28], hr: [.05, .28] }), curlH: pose({ t: -2, hl: [.12, .04], hr: [.15, .04] }), tel: pose({ h: 14, hl: [.1, .16], hr: [.14, .1] }), epuise: pose({ p: [-.02, -.275], t: 24, h: 34, fl: [.2, 0], fr: [.24, 0], hl: [.16, .16], hr: [.19, .16] }), accoude: pose({ t: 11, h: 4, hl: [.2, .14], hr: [.22, .14], fl: [-.1, 0] }),
  tend: pose({ t: 6, hr: [.3, .06], hl: [-.02, .28] }),
};
const lerpP = (a: P, b: P, u: number, uh = u, ut = u): P => ({
  p: [mix(a.p[0], b.p[0], u), mix(a.p[1], b.p[1], u)], t: mix(a.t, b.t, ut), h: mix(a.h, b.h, uh),
  fl: a.fl.map((v, i) => mix(v, b.fl[i], doux(u))), fr: a.fr.map((v, i) => mix(v, b.fr[i], doux(u))),
  hl: a.hl.map((v, i) => mix(v, b.hl[i], uh)), hr: a.hr.map((v, i) => mix(v, b.hr[i], uh)), oy: mix(a.oy || 0, b.oy || 0, u),
});
// marche et course : l'avancée du cycle vient de la distance parcourue, les pieds ne glissent pas
function pas(d: number, course = false): P {
  const s = course ? .2 : .145, lev = course ? .2 : .07;
  const pied = (ph: number) => { ph = ((ph % 1) + 1) % 1; if (ph < .5) return [mix(s, -s, ph * 2), 0]; const v = (ph - .5) * 2; return [mix(-s, s, doux(v)), -Math.sin(v * Math.PI) * lev]; };
  const ph = d / (4 * s), b = Math.sin(ph * TAU), osc = course ? .2 : .13;
  return pose({ p: [0, (course ? -.455 : -.475) + Math.cos(ph * TAU * 2) * (course ? .02 : .008)], t: course ? 13 : 4, h: course ? -5 : 0, fl: pied(ph + .5), fr: pied(ph), hl: [Math.sin(ph * TAU + Math.PI / 2) * osc, course ? .1 : .25], hr: [Math.sin(ph * TAU - Math.PI / 2) * osc, course ? .1 : .25] });
}
function resoudre(q: any, t: number, dec: number): P {
  if (typeof q === 'string') { const o = POSES[q]; const r = Math.sin((t + dec) * 1.9) * .004; return { ...o, p: [o.p[0], o.p[1] + r] }; }
  if (q.course) return pas((t + dec) * q.course, true);
  const u = (1 - Math.cos((((t - (q.t0 || 0) - dec) / q.per) % 1) * TAU)) / 2; // répétitions
  const n = q.suite ? q.suite : [q.a, q.b];
  if (q.suite) { const k = (t - (q.t0 || 0) - dec) / q.per, i = Math.floor(k), v = elan(borne((k - i) * 1.5)); const g = (j: number) => POSES[n[((j % n.length) + n.length) % n.length]]; return lerpP(g(i - 1), g(i), v, elan(borne((k - i) * 1.5 - .12))); }
  return lerpP(POSES[n[0]], POSES[n[1]], t - dec < (q.t0 || 0) ? 0 : u, t - dec < (q.t0 || 0) ? 0 : (1 - Math.cos((((t - .07 - (q.t0 || 0) - dec) / q.per) % 1) * TAU)) / 2);
}
function piste(c: Cle[], t: number, dec = 0): P {
  let cur = resoudre(c[0][2], t, dec);
  for (let i = 1; i < c.length; i++) { const [s, d, q] = c[i]; const u = (t - dec - s) / d; if (u <= 0) break; const cible = resoudre(q, t, dec); cur = u >= 1.25 ? cible : lerpP(cur, cible, elan(u), elan(u - .13), elan(u - .05)); }
  return cur;
}
export function val(c: Cle[], t: number, dec = 0): number { let v = c[0][2]; for (let i = 1; i < c.length; i++) { const u = (t - dec - c[i][0]) / c[i][1]; if (u <= 0) break; v = mix(v, c[i][2], doux(u)); } return v; }

const teinte = (a: number[], b: number[], u: number) => `rgb(${a.map((v, i) => Math.round(mix(v, b[i], u))).join(',')})`;
function genou(a: number[], b: number[], l1: number, l2: number, sens: number) {
  const dx = b[0] - a[0], dy = b[1] - a[1]; let d = Math.hypot(dx, dy) || .001; const m = (l1 + l2) * .9995, k = d > m ? m / d : 1;
  const bx = a[0] + dx * k, by = a[1] + dy * k; d = Math.min(d, m);
  const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)), ux = (bx - a[0]) / d, uy = (by - a[1]) / d;
  return [[a[0] + ux * x + uy * h * sens, a[1] + uy * x - ux * h * sens], [bx, by]];
}
export type Perso = { g?: Cle[] | number; ch?: string; y?: Cle[]; course?: boolean; r?: 'coach' | 'client' | 'senior' | 'soin' | 'artiste'; x: Cle[] | number; f?: Cle[] | number; k: Cle[]; dec?: number; e?: Cle[]; o?: Cle[]; tient?: string; tp?: [number, number]; ech?: number; z?: number };
export function perso(c: CanvasRenderingContext2D, F: Perso, t: number, mains: any[]) {
  const dec = F.dec || 0, X = Array.isArray(F.x) ? F.x : [[0, 1, F.x]] as Cle[], x = val(X, t, dec), v = (val(X, t + .04, dec) - val(X, t - .04, dec)) / .08;
  let q = piste(F.k, t, dec); const w = borne(Math.abs(v) / 55); const ech = (F.ech || 1) * H;
  let face = Array.isArray(F.f) ? val(F.f, t, dec) : (F.f ?? 1);
  const mainsFixes = F.tient === 'caisse' || F.tient === 'notes' || F.tient === 'plateau'; const hl0 = q.hl, hr0 = q.hr; if (w > 0) { face = mix(face, Math.sign(v) || face, doux(w)); q = lerpP(q, pas((x * Math.sign(v || 1)) / ech, !!F.course), w); if (mainsFixes) q = { ...q, hl: hl0, hr: hr0 }; }
  const s = Math.abs(face) < .18 ? .18 * (face < 0 ? -1 : 1) : face, coach = F.r === 'coach', e = coach ? 1 : F.e ? val(F.e, t, dec) : .15;
  c.save(); c.globalAlpha = F.o ? val(F.o, t, dec) : 1; c.translate(x, (F.z || 0) + (F.y ? val(F.y, t, dec) : 0)); const G = F.g === undefined ? 0 : Array.isArray(F.g) ? val(F.g, t, dec) : F.g, gj = 1 + G * .42, gb = 1 + G * .3;
  c.save(); c.scale(1, .16); c.fillStyle = `rgba(0,0,0,${.5 * (1 + (q.oy || 0) * 2)})`; c.beginPath(); c.arc(q.p[0] * ech * s, 0, ech * .2, 0, TAU); c.fill(); c.restore();
  c.translate(0, (q.oy || 0) * ech); c.scale(ech * s, ech); c.lineCap = 'round'; c.lineJoin = 'round';
  const col = coach ? { h: '#2f7bff', hf: '#1e57c4', j: '#30497f', jf: '#22365f', p: '#e8efff', pf: '#a9bbe2' }
    : { h: teinte([84, 99, 134], F.r === 'artiste' ? [236, 241, 255] : F.r === 'soin' ? [232, 240, 255] : [206, 219, 248], F.r === 'soin' ? 1 : e), hf: teinte([58, 70, 99], [142, 160, 205], e), j: teinte([52, 63, 92], [96, 116, 165], e), jf: teinte([39, 48, 73], [66, 82, 124], e), p: teinte([120, 135, 170], [240, 245, 255], e), pf: teinte([82, 95, 128], [168, 184, 222], e) };
  const a = rad(q.t), hip = q.p, ep = [hip[0] + Math.sin(a) * .29, hip[1] - Math.cos(a) * .29], ah = rad(q.t * .55 + q.h), cou = [ep[0] + Math.sin(ah) * .045, ep[1] - Math.cos(ah) * .045], tete = [ep[0] + Math.sin(ah) * .118, ep[1] - Math.cos(ah) * .118];
  const tr = (pts: number[][], l: number, st: string) => { c.strokeStyle = st; c.lineWidth = l; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) c.lineTo(p[0], p[1]); c.stroke(); };
  const fuseau = (p: number[], q: number[], l1: number, l2: number, st: string) => { const d = Math.atan2(q[1] - p[1], q[0] - p[0]); c.fillStyle = st; c.beginPath(); c.arc(p[0], p[1], l1 / 2, d + Math.PI / 2, d - Math.PI / 2); c.arc(q[0], q[1], l2 / 2, d - Math.PI / 2, d + Math.PI / 2); c.closePath(); c.fill(); };
  const jambe = (p: number[], cl: string, sh: string) => { const [g, f] = genou([hip[0], hip[1] + .01], [p[0], p[1] - .035], .2215, .2215, 1); fuseau([hip[0], hip[1] + .01], g, .092 * gj, .076 * gj, cl); fuseau(g, f, .076 * gj, .054, cl); tr([[f[0] - .012, f[1] + .014], [f[0] + .056, f[1] + .018]], .042, sh); };
  const bras = (m: number[], m1: string, m2: string, bordure = '') => { const [co, ma] = genou(ep, [ep[0] + m[0], ep[1] + m[1]], .152, .15, -1); const mi = [mix(ep[0], co[0], .72), mix(ep[1], co[1], .72)]; if (bordure) tr([[ep[0], ep[1] + .03], mi], .084, bordure); fuseau(mi, co, .05 * gb, .048 * gb, m2); fuseau(co, ma, .048, .038, m2); tr([[ep[0], ep[1] + .012], mi], .068 * gb, m1); return ma; };
  const m1 = bras(q.hl, col.hf, col.pf); jambe(q.fl, col.jf, coach ? '#c9d6f5' : col.pf);
  tr([cou, tete], .05, col.pf); jambe(q.fr, col.j, coach ? '#ffffff' : col.p);
  // buste : polo du coach avec un liseré de lumière
  const n = [Math.cos(a), Math.sin(a)], bord = (p: number[], l: number) => [p[0] + n[0] * l, p[1] + n[1] * l];
  c.fillStyle = col.h; c.strokeStyle = col.h; c.lineWidth = .066; c.beginPath(); const A = bord(ep, -.052 - .012 * G), B = bord(ep, .052 + .012 * G), C = bord(hip, .036 + .034 * G), D = bord(hip, -.036 - .03 * G); c.moveTo(A[0], A[1] + .012); c.lineTo(B[0], B[1] + .012); c.lineTo(C[0], C[1]); c.lineTo(D[0], D[1]); c.closePath(); c.fill(); c.stroke(); if (G > .02) { const vx = mix(ep[0], hip[0], .62) + n[0] * .016 * G, vy = mix(ep[1], hip[1], .62) + n[1] * .016 * G; c.beginPath(); c.ellipse(vx, vy, .066 + .042 * G, .15, a, 0, TAU); c.fill(); }
  if (coach) { c.strokeStyle = 'rgba(190,219,255,.75)'; c.lineWidth = .008; c.beginPath(); c.moveTo(A[0] - .024, A[1] + .03); c.lineTo(D[0] - .024, D[1] - .01); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(mix(B[0], C[0], .26) - .012, mix(B[1], C[1], .26), .011, 0, TAU); c.fill(); }
  c.fillStyle = col.p; c.beginPath(); c.ellipse(tete[0], tete[1], .06, .068, ah, 0, TAU); c.fill();
  c.fillStyle = F.r === 'senior' ? '#dfe6f7' : coach ? '#122146' : teinte([34, 42, 66], [52, 66, 108], e); c.save(); c.translate(tete[0], tete[1]); c.rotate(ah); c.beginPath(); c.moveTo(.05, -.034); c.bezierCurveTo(.062, -.082, -.03, -.092, -.056, -.05); c.bezierCurveTo(-.078, -.014, -.068, .022, -.05, .04); c.quadraticCurveTo(-.034, .03, -.034, .004); c.quadraticCurveTo(-.03, -.024, -.006, -.03); c.quadraticCurveTo(.024, -.03, .05, -.034); c.fill(); c.restore();
  if (F.ch === 'q') { c.beginPath(); c.ellipse(tete[0] - .078, tete[1] + .03 + Math.abs(v) * .00006, .024, .062, .32 - Math.min(.7, Math.abs(v) * .003), 0, TAU); c.fill(); }
  if (F.r === 'senior') { c.beginPath(); c.arc(tete[0] - .06, tete[1] - .035, .027, 0, TAU); c.fill(); }
  const m2 = bras(q.hr, coach ? '#4a8eff' : col.h, col.p, col.hf);
  if (F.tient === 'barre' || F.tient === 'halteres') { const bx = (m1[0] + m2[0]) / 2, by = (m1[1] + m2[1]) / 2; const plat = (r: number, l: number) => { c.fillStyle = '#17233f'; c.strokeStyle = '#6f8bc8'; c.lineWidth = .012; c.beginPath(); c.arc(bx, by, r, 0, TAU); c.fill(); c.stroke(); c.fillStyle = '#cfdcff'; c.beginPath(); c.arc(bx, by, l, 0, TAU); c.fill(); }; plat(F.tient === 'barre' ? .13 : .06, .02); }
  if (F.tient && (!F.tp || (t >= F.tp[0] && t < F.tp[1]))) { const bx = (m1[0] + m2[0]) / 2, by = (m1[1] + m2[1]) / 2;
    if (F.tient === 'caisse') { c.fillStyle = '#7f9ad6'; c.beginPath(); c.roundRect(bx - .06, by - .1, .2, .17, .014); c.fill(); c.fillStyle = '#5b78b8'; c.fillRect(bx + .025, by - .1, .03, .17); }
    if (F.tient === 'kettle') { c.strokeStyle = '#8aa6e2'; c.lineWidth = .02; c.beginPath(); c.arc(bx + .01, by + .02, .035, Math.PI, 0); c.stroke(); c.fillStyle = '#4c70bf'; c.beginPath(); c.arc(bx + .01, by + .075, .055, 0, TAU); c.fill(); }
    if (F.tient === 'ballon') { c.fillStyle = '#8fb8ff'; c.beginPath(); c.arc(bx + .05, by, .055, 0, TAU); c.fill(); }
    if (F.tient === 'tel') { c.fillStyle = '#dfeaff'; c.save(); c.translate(m2[0] + .012, m2[1] - .02); c.rotate(.25); c.beginPath(); c.roundRect(-.018, -.045, .036, .08, .008); c.fill(); c.restore(); }
    if (F.tient === 'plateau') { c.fillStyle = '#cfdcff'; c.fillRect(bx - .08, by - .02, .24, .014); }
    if (F.tient === 'valise') { c.fillStyle = '#5b78b8'; c.beginPath(); c.roundRect(m1[0] - .08, m1[1] + .02, .16, .15, .02); c.fill(); }
  }
  if (F.tient === 'notes') { c.save(); c.translate(m2[0] + .01, m2[1] - .03); c.rotate(-.35); c.fillStyle = '#f3f7ff'; c.fillRect(-.055, -.075, .12, .15); c.fillStyle = '#7ea6f5'; for (let i = 0; i < 4; i++) c.fillRect(-.038, -.05 + i * .03, .085 * (i % 2 ? .7 : 1), .009); c.restore(); }
  if (F.tient === 'micro') { tr([m2, [m2[0] + .012, m2[1] - .05]], .02, '#8fa6da'); c.fillStyle = '#fff'; c.beginPath(); c.arc(m2[0] + .014, m2[1] - .066, .021, 0, TAU); c.fill(); }
  c.restore();
  mains.push([x + m2[0] * ech * s, (m2[1] + (q.oy || 0)) * ech]);
}

// ---------- décors ----------
type D = (c: CanvasRenderingContext2D, t: number, o: any) => void;
export const rect = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, f?: string, s?: string, l = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = l; c.stroke(); } };
export const ligne = (c: CanvasRenderingContext2D, p: number[][], s: string, l = 4) => { c.strokeStyle = s; c.lineWidth = l; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.stroke(); };
const N = { a: '#0e1a35', b: '#15244a', c: '#1f3363', d: '#2d477f' };
export const DECOR: Record<string, D> = {
  chaise: (c, t, o) => { for (const x of o.xs) { ligne(c, [[x - 48, -108], [x + 34, -108]], N.d, 13); ligne(c, [[x - 50, -108], [x - 60, -222]], N.d, 11); ligne(c, [[x - 44, -104], [x - 54, 0]], N.c, 7); ligne(c, [[x + 28, -104], [x + 36, 0]], N.c, 7); } },
  fauteuil: (c, t, o) => { for (const x of o.xs) { rect(c, x - 82, -250, 46, 220, 22, N.c); rect(c, x - 74, -108, 122, 84, 18, N.b); rect(c, x - 60, -118, 106, 26, 13, N.d); ligne(c, [[x - 60, -24], [x - 60, 0]], N.d, 8); ligne(c, [[x + 36, -24], [x + 36, 0]], N.d, 8); } },
  canape: (c, t, o) => { const x = o.x; rect(c, x - 150, -214, 300, 190, 34, N.b); rect(c, x - 170, -150, 52, 134, 24, N.c); rect(c, x + 118, -150, 52, 134, 24, N.c); rect(c, x - 120, -114, 240, 36, 16, N.d); },
  bureau: (c, t, o) => { for (const x of o.xs) { const w = o.leve ? val(o.leve, t) : 1; ligne(c, [[x + 66, -166], [x + 196, -166]], N.d, 10); ligne(c, [[x + 184, -160], [x + 184, 0]], N.c, 8); rect(c, x + 112, -262, 14, 92, 4, N.d); ligne(c, [[x + 100, -170], [x + 146, -170]], N.d, 8); c.save(); c.globalAlpha *= .5 * w; const g = c.createLinearGradient(x + 112, 0, x + 10, 0); g.addColorStop(0, '#9db9f5'); g.addColorStop(1, 'rgba(157,185,245,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x + 112, -262); c.lineTo(x + 112, -174); c.lineTo(x + 14, -160); c.lineTo(x + 14, -300); c.fill(); c.restore(); } },
  fenetres: (c, t, o) => { for (let i = 0; i < 6; i++) { const x = -700 + i * 250; rect(c, x, -640, 200, 380, 10, 'rgba(24,42,84,.55)', 'rgba(70,102,170,.35)', 3); for (let k = 0; k < 5; k++) { const h = 60 + ((i * 53 + k * 87) % 150); c.fillStyle = 'rgba(12,22,46,.9)'; c.fillRect(x + 6 + k * 38, -264 - h, 32, h); if ((i + k) % 3 === 0) { c.fillStyle = 'rgba(150,180,240,.4)'; c.fillRect(x + 16 + k * 38, -250 - h, 7, 9); } } } },
  chrono: (c, t, o) => { const u = borne((t - o.t0) / o.d), x = o.x, y = o.y, r = 74; c.globalAlpha *= borne((t - o.t0 + .5) * 2); c.lineWidth = 11; c.lineCap = 'round'; c.strokeStyle = 'rgba(80,112,185,.35)'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.strokeStyle = '#7fb2ff'; c.beginPath(); c.arc(x, y, r, -TAU / 4, -TAU / 4 + TAU * doux(u)); c.stroke(); c.fillStyle = '#f2f6ff'; c.font = "700 46px 'Baloo 2', sans-serif"; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(`${Math.round(30 * doux(u))}`, x, y - 3); c.font = "600 17px 'Nunito Sans', sans-serif"; c.fillStyle = '#a9bfea'; c.fillText('min', x, y + 29); },
  salle: (c, t, o) => { for (const x of [-560, -330, 330, 560]) { ligne(c, [[x, 0], [x, -500]], N.b, 14); } ligne(c, [[-560, -500], [-330, -500]], N.b, 14); ligne(c, [[330, -500], [560, -500]], N.b, 14); for (const x of [-445, 445]) { ligne(c, [[x - 145, -300], [x + 145, -300]], N.c, 8); for (const s of [-1, 1]) { rect(c, x + s * 118 - 11, -368, 22, 136, 10, N.b, N.d, 3); rect(c, x + s * 142 - 8, -344, 16, 88, 8, N.b, N.d, 3); } } rect(c, -210, -560, 420, 210, 16, 'rgba(20,36,74,.45)', 'rgba(70,102,170,.3)', 3); for (let i = 0; i < 9; i++) { const x = -640 + i * 160; ligne(c, [[x - 24, -18], [x + 24, -18]], N.c, 8); for (const s of [-1, 1]) rect(c, x + s * 26 - 9, -34, 18, 32, 6, N.b); } },
  terrain: (c, t, o) => { for (const x of [-620, 620]) { ligne(c, [[x, 0], [x, -620]], N.b, 14); for (let i = 0; i < 4; i++) rect(c, x - 70 + i * 36, -668, 28, 44, 6, 'rgba(120,150,220,.35)'); } ligne(c, [[-330, 0], [-330, -240], [330, -240], [330, 0]], 'rgba(90,122,195,.45)', 9); c.save(); c.globalAlpha *= .3; for (let i = 1; i < 14; i++) ligne(c, [[-330 + i * 47, 0], [-330 + i * 47, -236]], N.d, 2); for (let i = 1; i < 5; i++) ligne(c, [[-326, -i * 48], [326, -i * 48]], N.d, 2); c.restore(); },
  plots: (c, t, o) => { for (const x of o.xs) { c.fillStyle = '#5b82d8'; c.beginPath(); c.moveTo(x - 20, 14); c.lineTo(x + 20, 14); c.lineTo(x + 6, -30); c.lineTo(x - 6, -30); c.fill(); } },
  soin: (c, t, o) => { rect(c, -520, -118, 250, 26, 12, N.d); ligne(c, [[-490, -94], [-490, 0]], N.c, 8); ligne(c, [[-300, -94], [-300, 0]], N.c, 8); rect(c, -470, -470, 150, 200, 10, 'rgba(24,42,84,.6)', 'rgba(70,102,170,.4)', 3); ligne(c, [[-395, -430], [-395, -310]], 'rgba(130,160,225,.5)', 6); for (let i = 0; i < 4; i++) ligne(c, [[-425, -415 + i * 30], [-365, -415 + i * 30]], 'rgba(130,160,225,.4)', 5); for (let i = 0; i < 9; i++) { const u = doux((t - 6.2 - i * .16) / .9); if (u > 0) { c.save(); c.globalAlpha *= u * .85; rect(c, -120 + i * 74, 22, 46 * u, 7, 4, '#5f97ff'); c.restore(); } } },
  relais: (c, t, o) => { const u = doux((t - 4.6) / 1.2); if (t < 3.6) return; const x = mix(o.a, o.b, u), y = -250 - Math.sin(u * Math.PI) * 60; const al = borne((t - 3.6) * 2) * (1 - doux((t - 6.4) / .8)); if (al <= 0) return; c.save(); c.globalAlpha *= al; const g = c.createRadialGradient(x, y, 0, x, y, 60); g.addColorStop(0, '#fff'); g.addColorStop(.2, 'rgba(140,190,255,.9)'); g.addColorStop(1, 'rgba(60,130,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, 60, 0, TAU); c.fill(); c.restore(); },
  maison: (c, t, o) => { const u = doux(t / 2.6), pts = [[-400, 0], [-400, -430], [-60, -640], [280, -430], [280, 0]]; let L = 0; const s: number[] = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); s.push(d); L += d; } c.save(); c.setLineDash([L, L]); c.lineDashOffset = L * (1 - u); ligne(c, pts, '#40609f', 9); c.restore(); rect(c, -300, -400, 130, 130, 8, 'rgba(30,50,98,.6)', 'rgba(80,112,185,.5)', 4); ligne(c, [[-235, -400], [-235, -270]], 'rgba(80,112,185,.5)', 4); const p = doux((t - 3.1) / .8) - doux((t - 5.6) / .8); c.save(); c.translate(280, 0); rect(c, -6, -250, 12, 250, 4, N.d); c.globalAlpha *= p; const g = c.createLinearGradient(0, 0, -190, 0); g.addColorStop(0, 'rgba(120,175,255,.55)'); g.addColorStop(1, 'rgba(120,175,255,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(0, -250); c.lineTo(0, 0); c.lineTo(-230, 26); c.lineTo(-150, -210); c.fill(); c.restore(); },
  scene: (c, t, o) => { if (o.des) c.globalAlpha *= doux((t - o.des) / 1); rect(c, -620, 0, 1240, 46, 4, N.b); ligne(c, [[-620, 0], [620, 0]], N.d, 5); ligne(c, [[-620, -620], [620, -620]], N.c, 10); ligne(c, [[-620, -590], [620, -590]], N.c, 5); for (let i = 0; i < 12; i++) ligne(c, [[-620 + i * 103, i % 2 ? -590 : -620], [-517 + i * 103, i % 2 ? -620 : -590]], N.b, 4); const al = o.f ? val(o.f, t) : .2; for (const [i, x] of [-420, -140, 140, 420].entries()) { rect(c, x - 16, -590, 32, 40, 8, N.d); c.save(); c.globalAlpha *= al * (.5 + .12 * Math.sin(t * .9 + i)); c.translate(x, -550); c.rotate(rad(Math.sin(t * .55 + i * 1.4) * 13 - x * .035)); const g = c.createLinearGradient(0, 0, 0, 560); g.addColorStop(0, 'rgba(130,180,255,.7)'); g.addColorStop(1, 'rgba(60,120,255,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(-12, 0); c.lineTo(12, 0); c.lineTo(110, 570); c.lineTo(-110, 570); c.fill(); c.restore(); } },
  rideau: (c, t, o) => { const u = doux((t - o.t) / 1.7); for (const s of [-1, 1]) for (let i = 0; i < 7; i++) { const x = s * mix(i * 104 + 8, 520 + i * 26, u); c.fillStyle = i % 2 ? '#101d3e' : '#152650'; const w = mix(108, 32, u); c.beginPath(); c.moveTo(x - (s < 0 ? w : 0), -590); c.lineTo(x + (s > 0 ? w : 0), -590); c.lineTo(x + (s > 0 ? w : 0), 0); c.quadraticCurveTo(x, 12, x - (s < 0 ? w : 0), 0); c.fill(); } },
  foule: (c, t, o) => { if (o.des) c.globalAlpha *= doux((t - o.des) / 1.2); const l = o.leve ? val(o.leve, t) : 0; for (let r = 0; r < 2; r++) for (let i = 0; i < 15; i++) { const x = -720 + i * 102 + r * 48, d = ((i * 37 + r * 19) % 10) / 10, u = borne(l * 1.6 - d * .6), y = 150 + r * 62 - u * 58 - Math.abs(Math.sin(t * 3.6 + d * 5)) * 13 * u; c.fillStyle = r ? '#0c1836' : '#1a2d5c'; c.strokeStyle = c.fillStyle; c.lineCap = 'round'; c.beginPath(); c.arc(x, y - 62, 27, 0, TAU); c.fill(); rect(c, x - 46, y - 32, 92, 210, 40, c.fillStyle as string); if (u > .05) { c.lineWidth = 17; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x + s * 36, y - 14); c.lineTo(x + s * 50, y - 14 - 104 * u); c.stroke(); } } } },
  podium: (c, t, o) => { c.fillStyle = '#13224a'; c.beginPath(); c.moveTo(-700, 0); c.lineTo(700, 0); c.lineTo(700, 60); c.lineTo(-700, 60); c.fill(); ligne(c, [[-700, 0], [700, 0]], '#5c86dd', 5); for (let i = 0; i < 9; i++) { c.fillStyle = 'rgba(120,165,255,.35)'; c.beginPath(); c.arc(-640 + i * 160, 30, 6, 0, TAU); c.fill(); } for (let i = 0; i < 5; i++) rect(c, -620 + i * 270, -560, 160, 420, 80, 'rgba(22,38,78,.5)', 'rgba(70,102,170,.25)', 3); },
  flashs: (c, t, o) => { for (const [i, k] of (o.ts as number[]).entries()) { const u = (t - k) / .5; if (u < 0 || u > 1) continue; const x = [-300, 250, -10, 160][i % 4], y = [-330, -400, -470, -250][i % 4]; c.save(); c.globalAlpha *= Math.pow(1 - u, 2) * .8; const g = c.createRadialGradient(x, y, 0, x, y, 190); g.addColorStop(0, '#fff'); g.addColorStop(1, 'rgba(160,200,255,0)'); c.fillStyle = g; c.fillRect(x - 190, y - 190, 380, 380); c.restore(); } },
  arche: (c, t, o) => { ligne(c, [[-350, 0], [-350, -480]], N.d, 34); ligne(c, [[350, 0], [350, -480]], N.d, 34); rect(c, -390, -560, 780, 112, 26, '#1b3f96'); c.fillStyle = '#f2f6ff'; c.font = "800 60px 'Baloo 2', sans-serif"; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('DÉPART', 0, -500); c.save(); c.globalAlpha *= .5; const sh = o.v ? val(o.v, t) : 0; for (let i = -2; i < 12; i++) ligne(c, [[-800 + i * 170 - (sh % 170), 46], [-710 + i * 170 - (sh % 170), 46]], '#6f93e0', 6); c.restore(); },
  route: (c, t, o) => { const v = t * 150; c.save(); c.globalAlpha *= o.o ? val(o.o, t) : 1; for (let i = 0; i < 9; i++) { const x = ((i * 210 - v * .35) % 1890 + 1890) % 1890 - 945, h = 130 + ((i * 97) % 240); rect(c, x, -h, 150, h, 4, 'rgba(18,32,66,.95)'); for (let k = 0; k < 7; k++) if ((i * 7 + k * 5) % 3 === 0) { c.fillStyle = 'rgba(150,185,250,.45)'; c.fillRect(x + 18 + (k % 3) * 42, -h + 24 + Math.floor(k / 3) * 42, 14, 18); } } for (let i = 0; i < 10; i++) { const x = ((i * 190 - v) % 1900 + 1900) % 1900 - 950; ligne(c, [[x, 58], [x + 90, 58]], '#5f7fc4', 7); } const y = -14 + Math.sin(t * 9) * 1.5; rect(c, -380, y - 262, 640, 240, 34, '#1c3f94'); rect(c, -350, y - 226, 480, 96, 14, '#0a142b'); rect(c, 156, y - 226, 82, 128, 14, '#0a142b'); c.fillStyle = '#8fb8ff'; c.fillRect(-380, y - 92, 640, 7); for (const x of [-250, 130]) { c.fillStyle = '#0a1328'; c.beginPath(); c.arc(x, -14, 46, 0, TAU); c.fill(); c.strokeStyle = '#8aa6e2'; c.lineWidth = 7; c.beginPath(); c.arc(x, -14, 20, t * 7, t * 7 + 4.6); c.stroke(); } c.restore(); },
  telephone: (c, t, o) => { const u = elan((t - 3) / 1.1); if (t < 3) return; c.save(); c.translate(o.x, mix(260, 0, u)); c.globalAlpha *= borne(u * 1.4); rect(c, -185, -560, 370, 640, 46, '#08122a', '#7fa4f0', 9); rect(c, -164, -536, 328, 592, 28, '#12275a'); rect(c, -44, -526, 88, 18, 9, '#08122a'); if (Math.sin(t * 5) > -.3) { c.fillStyle = '#ff5a6b'; c.beginPath(); c.arc(-130, -492, 10, 0, TAU); c.fill(); } c.fillStyle = '#eaf1ff'; c.font = "700 21px 'Nunito Sans', sans-serif"; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('REC', -112, -491); c.restore(); },
  coeurs: (c, t, o) => { for (let i = 0; i < 7; i++) { const u = ((t - 7 - i * .55) / 2.2); if (u < 0 || u > 1) continue; const x = o.x + Math.sin(u * 5 + i) * 26 + (i % 3) * 16, y = -190 - u * 330; c.save(); c.translate(x, y); c.globalAlpha *= Math.sin(u * Math.PI); c.scale(1 + (i % 3) * .25, 1 + (i % 3) * .25); c.fillStyle = '#7fb2ff'; c.beginPath(); c.moveTo(0, 11); c.bezierCurveTo(-24, -5, -11, -23, 0, -9); c.bezierCurveTo(11, -23, 24, -5, 0, 11); c.fill(); c.restore(); } },
  ville: (c, t, o) => { for (let i = 0; i < 13; i++) { const h = 150 + ((i * 131) % 330), x = -820 + i * 128; rect(c, x, -h, 104, h, 3, 'rgba(16,28,58,.95)'); for (let k = 0; k < 9; k++) if ((i * 5 + k * 7) % 4 === 0) { c.fillStyle = 'rgba(150,185,250,.3)'; c.fillRect(x + 16 + (k % 3) * 28, -h + 24 + Math.floor(k / 3) * 44, 10, 14); } } c.fillStyle = 'rgba(5,11,26,.5)'; c.fillRect(-900, -700, 1800, 700); rect(c, -430, -590, 860, 500, 12, undefined, 'rgba(90,122,195,.35)', 6); ligne(c, [[0, -590], [0, -90]], 'rgba(90,122,195,.35)', 5); },
  verrou: (c, t, o) => { const u = doux((t - 11) / .7); c.save(); c.globalAlpha *= u; c.translate(o.x, -520); rect(c, -36, -10, 72, 58, 12, '#7fb2ff'); c.strokeStyle = '#7fb2ff'; c.lineWidth = 12; c.beginPath(); c.arc(0, mix(-26, -10, u), 24, Math.PI, 0); c.stroke(); c.fillStyle = '#0b1a3d'; c.beginPath(); c.arc(0, 18, 8, 0, TAU); c.fill(); c.restore(); },
  calendrier: (c, t, o) => { const x = o.x, y = o.y; rect(c, x - 110, y - 96, 220, 200, 18, '#101e42', '#4c70bf', 5); rect(c, x - 110, y - 96, 220, 44, 18, '#2f6fed'); c.fillStyle = '#fff'; c.font = "700 23px 'Baloo 2', sans-serif"; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('JANVIER', x, y - 72); for (let i = 0; i < 15; i++) { const cx = x - 78 + (i % 5) * 39, cy = y - 24 + Math.floor(i / 5) * 42, u = i % 2 ? 0 : elan((t - 6.6 - i * .22) / .5); c.fillStyle = 'rgba(120,150,215,.28)'; c.beginPath(); c.arc(cx, cy, 11, 0, TAU); c.fill(); if (u > 0) { c.fillStyle = '#7fb2ff'; c.beginPath(); c.arc(cx, cy, 14 * u, 0, TAU); c.fill(); } } },
};

export type Scene = { decor: [string, any?][]; devant?: [string, any?][]; gens: Perso[]; cam?: [number, number, number[]][]; lum?: Cle[]; ray?: Cle[]; chocs?: [number, number][] };
const poussieres = Array.from({ length: 26 }, (_, i) => ({ x: ((i * 173) % 1500) - 750, y: -((i * 97) % 620), v: 5 + (i % 5) * 3, r: 1 + (i % 3) * .7 }));
const camera = (sc: Scene, t: number) => { const K = sc.cam || [[0, 1, [0, 1]]]; let v = K[0][2] as number[]; for (let i = 1; i < K.length; i++) { const u = doux((t - (K[i][0] as number)) / (K[i][1] as number)); v = v.map((a, k) => mix(a, (K[i][2] as number[])[k], u)); } return v; };
export function rendre(c: CanvasRenderingContext2D, sc: Scene, t: number, W: number, HT: number) {
    const large = W >= 900, cm = camera(sc, t), z = cm[1], cx = cm[0], k = (large ? Math.min(HT / 740, W / 1500) : Math.min(W / 690, HT / 930)) * z, ox = W * (large ? .655 : .5), oy = HT * (large ? .83 : .86);
    c.globalAlpha = 1; const f = c.createLinearGradient(0, 0, 0, HT); f.addColorStop(0, '#060d1f'); f.addColorStop(1, '#0a1531'); c.fillStyle = f; c.fillRect(0, 0, W, HT);
    c.save(); c.translate(ox, oy); c.scale(k, k); c.translate(-cx, 0);
    const lx = val(sc.lum || [[0, 1, 0]], t), R = val(sc.ray || [[0, 1, 560]], t);
    c.fillStyle = '#081129'; c.fillRect(-3000, 0, 6000, 900); ligne(c, [[-3000, 0], [3000, 0]], 'rgba(70,102,170,.28)', 2);
    c.save(); c.translate(lx, 6); c.scale(1, .17); const g = c.createRadialGradient(0, 0, 0, 0, 0, R * .95); g.addColorStop(0, 'rgba(66,130,255,.5)'); g.addColorStop(1, 'rgba(66,130,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, R * .95, 0, TAU); c.fill(); c.restore();
    for (const [n, o] of sc.decor) { c.save(); DECOR[n](c, t, o || {}); c.restore(); }
    for (const [q, x] of sc.chocs || []) { const u = (t - q) / 1.1; if (u > 0 && u < 1) { c.save(); c.translate(x, 6); c.scale(1, .17); c.globalAlpha = Math.pow(1 - u, 2) * .85; c.strokeStyle = '#8fbcff'; c.lineWidth = 9 * (1 - u) + 1; c.beginPath(); c.arc(0, 0, 60 + 430 * (1 - Math.pow(1 - u, 3)), 0, TAU); c.stroke(); c.restore(); } }
    const mains: any[] = []; for (const p of sc.gens) perso(c, p, t, mains);
    c.fillStyle = '#a8c6ff'; for (const p of poussieres) { const y = -((((-p.y + t * p.v) % 620) + 620) % 620), d = Math.hypot(p.x - lx, y + 220) / R; if (d < 1) { c.globalAlpha = (1 - d) * .5; c.beginPath(); c.arc(p.x + Math.sin(t * .6 + p.y) * 10, y, p.r, 0, TAU); c.fill(); } } c.globalAlpha = 1;
    // l'unique lumière : tout ce qui est hors du cercle s'éteint
    const o = c.createRadialGradient(lx, -230, R * .42, lx, -230, R * 1.75); o.addColorStop(0, 'rgba(5,10,24,0)'); o.addColorStop(1, 'rgba(5,10,24,.86)'); c.fillStyle = o; c.fillRect(-3000, -2400, 6000, 3600);
    for (const [n, q] of sc.devant || []) { c.save(); DECOR[n](c, t, q || {}); c.restore(); }
    c.restore();
}

