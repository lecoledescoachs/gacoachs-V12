// Lieux du film d'accueil : le pont sur la Loire, la rue des salles, la carte des villes, l'équipe.
import { borne, mix, doux, elan, perso, rect, ligne, TAU } from './film-ga';
import { image, LOIRE } from './film-infos';
export const PAS = 2.3; // secondes par salle
export function creerLieux(c: CanvasRenderingContext2D, D: any) {
  let W = 0, HT = 0, large = true, noms: any[] = [];
  // --- 1. Orléans, le pont, la Loire ---
  
  function orleans(t: number) {
    const x = mix(-1150, 700, borne(t / 8.2) * .92 + doux(t / 8.2) * .08), k = (large ? Math.min(HT / 760, W / 1300) : Math.min(HT / 1050, W / 560)) * mix(1.12, .92, doux(t / 6)), cx = x + (large ? -260 : 40) + doux(t / 8) * 90;
    const f = c.createLinearGradient(0, 0, 0, HT); f.addColorStop(0, '#050a18'); f.addColorStop(.62, '#10224c'); f.addColorStop(1, '#070e21'); c.fillStyle = f; c.fillRect(0, 0, W, HT);
    for (let i = 0; i < 46; i++) { c.globalAlpha = .15 + .35 * Math.abs(Math.sin(t * .7 + i * 2.1)); c.fillStyle = '#cfe0ff'; c.fillRect((i * 137.5) % W, (i * 71.3) % (HT * .45), 1.6, 1.6); } c.globalAlpha = 1;
    const oy = HT * (large ? .66 : .68);
    // plan lointain : la ville et la cathédrale, plus lent que le pont
    c.save(); c.translate(W / 2, oy); c.scale(k, k); c.translate(-cx * .45, 0);
    for (let i = 0; i < 34; i++) { const bx = -1500 + i * 96, h = 90 + ((i * 67) % 95); c.fillStyle = '#0b1734'; c.fillRect(bx, -h - 60, 92, h + 60); c.beginPath(); c.moveTo(bx - 5, -h - 60); c.lineTo(bx + 46, -h - 98 - (i % 3) * 12); c.lineTo(bx + 97, -h - 60); c.fill(); for (let j = 0; j < 4; j++) if ((i * 3 + j * 5) % 4 === 0) { c.fillStyle = 'rgba(255,221,160,.55)'; c.fillRect(bx + 14 + j * 18, -h - 30 + (j % 2) * 26, 8, 13); } }
    c.translate(0, -60); c.scale(.86, .86); c.translate(0, 60); const kx = 60; c.fillStyle = '#14264f'; c.fillRect(kx - 40, -330, 330, 270); c.beginPath(); c.moveTo(kx - 40, -330); c.lineTo(kx - 10, -385); c.lineTo(kx + 290, -385); c.lineTo(kx + 290, -330); c.fill(); c.beginPath(); c.moveTo(kx + 168, -385); c.lineTo(kx + 180, -590); c.lineTo(kx + 192, -385); c.fill();
    for (const d of [-120, -30]) { c.fillStyle = '#1b3166'; c.fillRect(kx + d, -500, 74, 440); c.fillRect(kx + d + 6, -560, 62, 64); for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(kx + d + 4 + i * 18, -556); c.lineTo(kx + d + 11 + i * 18, -588); c.lineTo(kx + d + 18 + i * 18, -556); c.fill(); } c.fillStyle = 'rgba(160,195,255,.35)'; for (const y of [-480, -390]) for (const e of [16, 42]) { c.beginPath(); c.roundRect(kx + d + e, y, 16, 62, 8); c.fill(); } }
    c.fillStyle = 'rgba(160,195,255,.4)'; c.beginPath(); c.arc(kx - 38, -268, 25, 0, TAU); c.fill(); c.restore();
    // la Loire
    const eau = c.createLinearGradient(0, oy, 0, HT); eau.addColorStop(0, '#17326c'); eau.addColorStop(1, '#060d20'); c.fillStyle = eau; c.fillRect(0, oy, W, HT - oy);
    c.save(); c.translate(W / 2, oy); c.scale(k, k); c.translate(-cx, 0);
    for (let i = 0; i < 70; i++) { const y = 14 + (i % 14) * 24, ex = ((i * 223 + t * (16 + (i % 5) * 7)) % 3600) - 1800 + cx * .3; c.globalAlpha = .1 + .22 * Math.abs(Math.sin(t * 1.1 + i)); ligne(c, [[ex, y], [ex + 40 + (i % 6) * 26, y]], '#86b1ff', 2.4); } c.globalAlpha = 1;
    // le pont et ses arches
    const py = -120, pas = 230, n0 = -9; c.fillStyle = '#1a2f62'; c.beginPath(); c.moveTo(n0 * pas, py); c.lineTo(-n0 * pas, py); c.lineTo(-n0 * pas, 14); for (let i = -n0 - 1; i >= n0; i--) { const a = i * pas + 24, b = (i + 1) * pas - 24; c.lineTo(b, 14); c.lineTo(b, -10); c.bezierCurveTo(b, -104, a, -104, a, -10); c.lineTo(a, 14); } c.lineTo(n0 * pas, 14); c.fill();
    ligne(c, [[n0 * pas, py - 2], [-n0 * pas, py - 2]], '#3a5da8', 7); for (let i = n0 * 5; i < -n0 * 5; i++) ligne(c, [[i * 46, py - 4], [i * 46, py - 26]], '#2a4684', 4); ligne(c, [[n0 * pas, py - 28], [-n0 * pas, py - 28]], '#2f4f93', 5);
    for (let i = n0; i <= -n0; i++) { const lx = i * pas, a = borne((x - lx + 60) / 130); ligne(c, [[lx, py], [lx, py - 176]], '#2a4684', 6); c.fillStyle = a > 0 ? '#e9f2ff' : '#2a4684'; c.beginPath(); c.arc(lx, py - 184, 11, 0, TAU); c.fill(); if (a > 0) { const g = c.createRadialGradient(lx, py - 184, 0, lx, py - 184, 190); g.addColorStop(0, `rgba(150,195,255,${.55 * a})`); g.addColorStop(1, 'rgba(90,150,255,0)'); c.fillStyle = g; c.fillRect(lx - 190, py - 374, 380, 380); const w = c.createLinearGradient(0, 10, 0, 300); w.addColorStop(0, `rgba(150,195,255,${.4 * a})`); w.addColorStop(1, 'rgba(90,150,255,0)'); c.fillStyle = w; for (let j = 0; j < 9; j++) { const s = Math.sin(t * 2 + j * 1.3 + i) * 7; c.fillRect(lx - 17 + s + j, 24 + j * 30, 34 - j * 2, 11); } } }
    const g = c.createRadialGradient(x, py - 90, 0, x, py - 90, 230); g.addColorStop(0, 'rgba(70,140,255,.5)'); g.addColorStop(1, 'rgba(70,140,255,0)'); c.fillStyle = g; c.fillRect(x - 230, py - 320, 460, 330);
    c.save(); c.translate(0, py - 3); perso(c, { r: 'coach', x: [[0, 1, x - 10], [t - .5, 1, x + 10]] as any, k: [[0, 1, 'debout']], ech: .44, course: true }, t, []); c.restore(); c.restore();
  }

  // --- 3. les salles, l'une après l'autre dans la même rue ---
  const LG = 1500;
  function salles(t: number) {
    const u = t - 24, pasT = PAS, i0 = Math.min(3, Math.floor(u / pasT)), dansP = u - i0 * pasT; let cx = i0 * LG; if (i0 > 0) cx = mix((i0 - 1) * LG, i0 * LG, doux(dansP / 1.05));
    const f = c.createLinearGradient(0, 0, 0, HT); f.addColorStop(0, '#050a18'); f.addColorStop(1, '#0c1a3a'); c.fillStyle = f; c.fillRect(0, 0, W, HT);
    const k = large ? Math.min(HT / 780, W / 1560) : Math.min(W / 900, HT / 900), ox = W * (large ? .655 : .5), oy = HT * (large ? .88 : .87);
    c.save(); c.translate(ox, oy); c.scale(k, k);
    c.save(); c.translate(-cx * .5, 0); for (let i = -12; i < 46; i++) { const h = 150 + (((i + 20) * 83) % 250); c.fillStyle = '#0a1530'; c.fillRect(i * 118, -h, 112, h); } c.restore();
    c.translate(-cx, 0); c.fillStyle = '#081129'; c.fillRect(-3000, 0, 12000, 900); ligne(c, [[-3000, 0], [9000, 0]], '#2a4684', 4);
    D.salles.forEach((s: any, i: number) => {
      const x = i * LG, debut = 24 + i * pasT + (i ? .55 : .1), a = doux((t - debut) / .7); if (Math.abs(x - cx) > 2300) return;
      rect(c, x - 430, -620, 860, 620, 10, '#13224a'); rect(c, x - 430, -620, 860, 150, 10, '#0c1734');
      // la façade s'éclaire
      c.save(); c.globalAlpha = .12 + .88 * a; const v = c.createLinearGradient(0, -450, 0, 0); v.addColorStop(0, '#2b57b4'); v.addColorStop(1, '#183879'); rect(c, x - 400, -446, 800, 446, 6); c.fillStyle = v; c.fill(); c.restore();
      c.save(); c.globalAlpha = .3 + .4 * a; for (const e of [-300, 250]) { ligne(c, [[x + e - 70, 0], [x + e - 70, -290]], '#0f2350', 10); ligne(c, [[x + e + 70, 0], [x + e + 70, -290]], '#0f2350', 10); ligne(c, [[x + e - 120, -215], [x + e + 120, -215]], '#0f2350', 7); for (const q of [-1, 1]) rect(c, x + e + q * 104 - 9, -268, 18, 106, 8, '#0f2350'); } c.restore();
      for (let j = 1; j < 5; j++) ligne(c, [[x - 400 + j * 160, -446], [x - 400 + j * 160, 0]], 'rgba(9,20,48,.75)', 7);
      const L = image(D.basicfit), al = .25 + .75 * a; c.save(); c.globalAlpha = al; if (L.complete && L.naturalWidth) { const h = 104, w = Math.min(280, (h * L.naturalWidth) / L.naturalHeight); c.drawImage(L, x - 392, -598, w, (w * L.naturalHeight) / L.naturalWidth); }
      c.fillStyle = '#f2f6ff'; c.font = "700 62px 'Baloo 2', sans-serif"; c.textAlign = 'right'; c.textBaseline = 'middle'; c.fillText(s.court, x + 396, -540, 560); c.restore();
      const g = c.createRadialGradient(x, 10, 0, x, 10, 620); g.addColorStop(0, `rgba(70,140,255,${.5 * a})`); g.addColorStop(1, 'rgba(70,140,255,0)'); c.save(); c.scale(1, 1); c.fillStyle = g; c.fillRect(x - 620, 0, 1240, 260); c.restore();
      // ses coachs, un par un
      const n = s.coachs.length, l = n > 1 ? 232 : 290, h = l * 4 / 3, ec = l + 22;
      s.coachs.forEach((p: any, j: number) => { const e = elan((t - debut - .35 - j * .2) / .75); if (e <= 0) return; const px = x + (j - (n - 1) / 2) * ec, y = mix(150, -h + 34, e), im = image(p.photo); c.save(); c.globalAlpha = borne(e * 1.6); c.translate(px, y + h / 2); c.rotate((1 - e) * .1 * (j - (n - 1) / 2 || .6)); c.shadowColor = 'rgba(3,8,22,.7)'; c.shadowBlur = 34; c.shadowOffsetY = 16; rect(c, -l / 2, -h / 2, l, h, 22, '#0b1c46'); c.shadowColor = 'transparent'; c.beginPath(); c.roundRect(-l / 2, -h / 2, l, h, 22); c.clip(); if (im.complete && im.naturalWidth) c.drawImage(im, -l / 2, -h / 2, l, h); const o = c.createLinearGradient(0, h * .16, 0, h / 2); o.addColorStop(0, 'rgba(5,12,30,0)'); o.addColorStop(.75, 'rgba(5,12,30,.92)'); c.fillStyle = o; c.fillRect(-l / 2, 0, l, h / 2); c.fillStyle = '#fff'; c.font = "700 36px 'Baloo 2', sans-serif"; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText(p.prenom, 0, h / 2 - 22); c.restore(); });
    }); c.restore();
  }

  // --- 4. la Loire vue du ciel et les villes ---
  const lats = D.villes.map((v: any) => v.lat), lngs = D.villes.map((v: any) => v.lng), C0 = [47.9029, 1.9093], CC = [(Math.min(...lats) + Math.max(...lats)) / 2, (Math.min(...lngs) + Math.max(...lngs)) / 2], cosL = Math.cos(47.9 * Math.PI / 180);
  const eLat = Math.max(...lats) - Math.min(...lats), eLng = (Math.max(...lngs) - Math.min(...lngs)) * cosL;
  const ordre = D.villes.map((v: any) => ({ ...v, d: Math.hypot(v.lat - C0[0], (v.lng - C0[1]) * cosL) })).sort((a: any, b: any) => a.d - b.d); ordre.forEach((v: any, i: number) => (v.t = 39.2 + (i / ordre.length) * 4.1));
  function cadre(t: number) { const u = doux((t - 38.2) / 5), kf = Math.min((HT * (large ? .84 : .62)) / eLat, (W * (large ? .56 : .8)) / eLng), k = kf * Math.exp(mix(Math.log(3.6), 0, u)); return { k, la: mix(C0[0], CC[0], u), ln: mix(C0[1], CC[1], u), ox: W * (large ? .655 : .5), oy: HT * (large ? .5 : .6) }; }
  const pt = (q: any, la: number, ln: number) => [q.ox + (ln - q.ln) * cosL * q.k, q.oy - (la - q.la) * q.k];
  function placerNoms() { const q = cadre(46), pris: number[][] = D.salles.map((s: any) => { const [x, y] = pt(q, s.lat, s.lng); return [x - 13, y - 36, 26, 36]; }), T = large ? 15 : 12.5; noms = []; c.font = `700 ${T}px 'Nunito Sans', sans-serif`; const prio = ['Orléans', 'Olivet', 'Saran', 'Fleury-les-Aubrais', 'Pithiviers', 'Beaugency', 'Châteauneuf-sur-Loire', 'Lamotte-Beuvron', 'La Ferté-Saint-Aubin', 'Artenay', 'Jargeau', 'Neuville-aux-Bois', 'Saint-Jean-de-Braye']; const o = [...ordre].sort((a: any, b: any) => (prio.indexOf(a.nom) + 1 || 99) - (prio.indexOf(b.nom) + 1 || 99)); for (const v of o) { const [x, y] = pt(q, v.lat, v.lng), w = c.measureText(v.nom).width; for (const cote of v.nom === 'Orléans' ? [-1, 1] : [1, -1]) { const b = [cote > 0 ? x + 9 : x - 9 - w, y - T * .7, w, T * 1.4]; if (b[0] < (large ? W * .36 : 8) || b[0] + w > W - 10) continue; if (pris.some((r) => b[0] < r[0] + r[2] + 5 && b[0] + b[2] + 5 > r[0] && b[1] < r[1] + r[3] + 1 && b[1] + b[3] + 1 > r[1])) continue; pris.push(b); noms.push({ v, cote, T }); break; } } }
  function villes(t: number) {
    const q = cadre(t); c.fillStyle = '#071026'; c.fillRect(0, 0, W, HT); const [hx, hy] = pt(q, C0[0], C0[1]), R = Math.max(W, HT) * .62; const g = c.createRadialGradient(hx, hy, 0, hx, hy, R); g.addColorStop(0, 'rgba(38,84,178,.55)'); g.addColorStop(1, 'rgba(7,16,38,0)'); c.fillStyle = g; c.fillRect(0, 0, W, HT);
    const P = LOIRE.map((a) => pt(q, a[0], a[1])), tr = (l: number, s: string, u: number) => { c.strokeStyle = s; c.lineWidth = l; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length - 1; i++) c.quadraticCurveTo(P[i][0], P[i][1], (P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2); const n = 9000; c.setLineDash([n * u, n]); c.stroke(); c.setLineDash([]); }, uL = doux((t - 37.9) / 1.6), e = Math.pow(q.k / cadre(46).k, .5);
    tr(16 * e, 'rgba(60,130,255,.25)', uL); tr(8 * e, '#3f86ff', uL); c.save(); c.globalAlpha = .8; c.strokeStyle = '#cfe2ff'; c.lineWidth = 2; c.setLineDash([22, 60]); c.lineDashOffset = -t * 60; c.beginPath(); c.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length - 1; i++) c.quadraticCurveTo(P[i][0], P[i][1], (P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2); c.stroke(); c.restore();
    const [lx, ly] = pt(q, 47.822, 1.735); c.globalAlpha = doux((t - 41.5) / 1); c.fillStyle = '#9cc3ff'; c.font = `italic 700 ${large ? 19 : 14}px 'Nunito Sans', sans-serif`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('La Loire', lx + 6, ly + 4); c.globalAlpha = 1;
    for (const v of ordre) { const a = borne((t - v.t) / .5); if (!a) continue; const [x, y] = pt(q, v.lat, v.lng), r = (v.nom === 'Orléans' ? 6.5 : large ? 4 : 3.2) * elan(a), h = borne((t - v.t) / 1.2); if (h < 1) { c.strokeStyle = `rgba(150,195,255,${(1 - h) * .8})`; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 4 + h * 22, 0, TAU); c.stroke(); } c.fillStyle = '#eaf2ff'; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); }
    c.textBaseline = 'middle'; for (const n of noms) { const a = doux((t - Math.max(40.6, n.v.t + .1)) / .6); if (!a) continue; const [x, y] = pt(q, n.v.lat, n.v.lng), club = D.salles.some((s: any) => s.ville === n.v.nom) || n.v.nom === 'Orléans'; c.globalAlpha = a * (club ? 1 : .82); c.font = `${club ? 800 : 600} ${n.T}px 'Nunito Sans', sans-serif`; c.fillStyle = club ? '#fff' : '#c4d6fb'; c.textAlign = n.cote > 0 ? 'left' : 'right'; c.fillText(n.v.nom, x + n.cote * 9, y); } c.globalAlpha = 1;
    D.salles.forEach((s: any, i: number) => { const a = elan((t - 38.5 - i * .16) / .6); if (a <= 0) return; const [x, y] = pt(q, s.lat, s.lng), r = (large ? 13 : 10) * a; c.fillStyle = '#2f7bff'; c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.arc(x, y - r * 1.7, r, Math.PI * .8, Math.PI * 2.2); c.lineTo(x, y); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y - r * 1.75, r * .36, 0, TAU); c.fill(); });
  }

  const fond = () => { const f = c.createRadialGradient(W * (large ? .66 : .5), HT * .55, 0, W * .6, HT * .55, Math.max(W, HT) * .75); f.addColorStop(0, '#163777'); f.addColorStop(1, '#060d1f'); c.fillStyle = f; c.fillRect(0, 0, W, HT); };

  // --- 6. l'équipe ---
  function equipe(t: number) {
    fond(); const tous: any[] = []; D.salles.forEach((s: any) => s.coachs.forEach((p: any) => tous.push(p))); const z = 1 + .035 * doux((t - 53) / 7);
    c.save(); const px0 = large ? W * .67 : W / 2, py0 = HT * (large ? .5 : .6), L = large ? Math.min((HT * .84 - 18) / 2 * .75, W * .165) : Math.min((W - 56) / 3, HT * .24), H2 = L * 4 / 3, es = large ? 18 : 10; c.translate(px0, py0); c.scale(z, z);
    tous.forEach((_, i) => { const a = elan((t - 53.15 - i * .13) / .9); if (a <= 0) return; const im = image(tous[i].photo), x = ((i % 3) - 1) * (L + es), y = (i < 3 ? -1 : 1) * (H2 + es) / 2 + (1 - a) * 130, ro = 0; c.save(); c.globalAlpha = borne(a * 1.5); c.translate(x, y); c.rotate(ro); c.shadowColor = 'rgba(2,7,20,.75)'; c.shadowBlur = 36; c.shadowOffsetY = 18; rect(c, -L / 2, -H2 / 2, L, H2, 18, '#0b1c46'); c.shadowColor = 'transparent'; c.beginPath(); c.roundRect(-L / 2, -H2 / 2, L, H2, 18); c.clip(); if (im.complete && im.naturalWidth) c.drawImage(im, -L / 2, -H2 / 2, L, H2); const o = c.createLinearGradient(0, H2 * .18, 0, H2 / 2); o.addColorStop(0, 'rgba(5,12,30,0)'); o.addColorStop(.8, 'rgba(5,12,30,.9)'); c.fillStyle = o; c.fillRect(-L / 2, 0, L, H2 / 2); c.fillStyle = '#fff'; c.font = `700 ${Math.round(L * .125)}px 'Baloo 2', sans-serif`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText(tous[i].prenom, 0, H2 / 2 - L * .08); c.restore(); });
    c.restore();
  }


  return {
    taille(w: number, h: number) { W = w; HT = h; large = w >= 900; placerNoms(); },
    compte: (t: number) => ordre.filter((v: any) => 38 + t >= v.t).length,
    orleans: (t: number) => orleans(t), salles: (t: number) => salles(24 + t), villes: (t: number) => villes(38 + t), equipe: (t: number) => equipe(53 + t),
  };
}
