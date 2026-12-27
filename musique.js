// Le remix : la phrase devient un morceau. Tout est calculé ici, sans échantillon ni musique extérieure.
const Musique = (() => {
  const HZ = 32000, S = typeof Son !== 'undefined' ? Son : require('./son.js');
  // g : grosse caisse, c : caisse claire, h : charleston (16 pas par mesure) ; b : basse, m : mélodie de voix (degrés, . = rien)
  const STYLES = {
    club: { nom: 'Club', bpm: 124, g: 'x...x...x...x...', c: '....x.......x...', h: '..x...x...x...x.', b: '..0...0...0...0.', m: ['0.0.3...2.0.....', '0.0.3...4.3.2...'], sw: 0 },
    rap: { nom: 'Rap', bpm: 88, g: 'x.....xx..x.....', c: '....x.......x...', h: 'x.x.x.x.x.xxx.x.', b: '0.....0...3.....', m: ['..0...0.3.....2.', '..0...4.3...2.0.'], sw: .16 },
    dembow: { nom: 'Dembow', bpm: 98, g: 'x...x...x...x...', c: '...x..x....x..x.', h: 'x.x.x.x.x.x.x.x.', b: '0..0..0.3..3..3.', m: ['0..0..2.3..3..2.', '4..3..2.0..0....'], sw: 0 }
  };
  const PENTA = [0, 3, 5, 7, 10], LA = 110;
  function hauteur(x, hz) { // fréquence de la voix, par autocorrélation
    let best = 0, lag = 0; const n = Math.min(x.length >> 1, 1024);
    for (let l = Math.floor(hz / 380); l <= hz / 75; l++) { let c = 0, a = 1e-9, b = 1e-9; for (let i = 0; i < n; i++) { const u = x[i], v = x[i + l] || 0; c += u * v; a += u * u; b += v * v; } c /= Math.sqrt(a * b); if (c > best + .02) { best = c; lag = l; } }
    return best > .5 ? hz / lag : 0;
  }
  function lire(x, k) { const y = new Float32Array(Math.floor(x.length / k)); for (let i = 0; i < y.length; i++) { const p = i * k, j = p | 0; y[i] = x[j] + ((x[j + 1] || 0) - x[j]) * (p - j); } return y; }
  function remixer(voix, style = 'club', graine = 1) {
    const st = STYLES[style], pas = 60 / st.bpm / 4, mes = pas * 16, N = 8, long = Math.ceil((mes * N + 1.2) * HZ), D = new Float32Array(long), V = new Float32Array(long), duck = new Float32Array(long).fill(1);
    let s = graine * 7919 % 2147483647; const al = () => (s = s * 16807 % 2147483647) / 2147483647, pris = l => l[Math.floor(al() * l.length)];
    const t = (m, p) => m * mes + (p + (p % 2 ? st.sw : 0)) * pas;
    const poser = (B, x, q, g, k = 1, max = 1e9) => { const y = k === 1 ? x : lire(x, k), a = Math.floor(q * HZ), n = Math.min(y.length, Math.floor(max * HZ)), f = Math.min(200, n >> 1); for (let i = 0; i < n && a + i < long; i++) B[a + i] += y[i] * g * Math.min(1, i / 60, (n - i) / f); };
    const synth = (q, d, f) => { const a = Math.floor(q * HZ), n = Math.floor(d * HZ); for (let i = 0; i < n && a + i < long; i++) D[a + i] += f(i / HZ, i); };
    const caisse = q => { let ph = 0; synth(q, .32, u => { ph += 2 * Math.PI * (46 + 130 * Math.exp(-u * 34)) / HZ; return Math.sin(ph) * Math.exp(-u * 9) * .95; }); const a = Math.floor(q * HZ), n = Math.floor(.2 * HZ); for (let i = 0; i < n && a + i < long; i++) duck[a + i] = Math.min(duck[a + i], .45 + .55 * i / n); };
    const claire = q => { let p = 0; synth(q, .18, u => { const b = al() * 2 - 1, h = b - p; p = b; return (h * .42 + Math.sin(2 * Math.PI * 190 * u) * .35) * Math.exp(-u * 22); }); };
    const charl = (q, g) => { let p = 0; synth(q, .05, u => { const b = al() * 2 - 1, h = b - p; p = b; return h * g * Math.exp(-u * 75); }); };
    const basse = (q, d, f) => synth(q, d, u => { const w = 2 * Math.PI * f * u; return (Math.sin(w) + .35 * Math.sin(2 * w) + .16 * Math.sin(3 * w)) * .36 * Math.min(1, u * 200, (d - u) * 40); });
    // matière vocale
    const haut = x => lire(x, S.HZ / HZ), cale = (x, d) => { const k = d * S.HZ / x.length; return haut(S.ralentir(x, Math.max(.6, Math.min(2.2, k)))); };
    const env = S.inverser(voix), bouts = S.morceaux(voix).map(([a, b]) => voix.slice(a, b)), e = S.enveloppe(voix, Math.max(4, Math.floor(voix.length / 800)));
    // la syllabe la plus chantante : forte et de hauteur nette
    let vb = 0, fv = 0, best = -1; e.forEach((v, i) => { const o = i * 800, f = o + 2400 < voix.length ? hauteur(voix.slice(o, o + 2400), S.HZ) : 0, q = v * (f ? 1 : .3); if (q > best) { best = q; vb = o; fv = f; } });
    const syl = haut(voix.slice(vb, vb + 3600)), f0 = fv || 160, note = d => { let f = LA * 2 ** (PENTA[d % 5] / 12); while (f < f0 * .75) f *= 2; while (f > f0 * 1.6) f /= 2; return f / f0; };
    const avant = cale(voix, mes * .92), arr = cale(env, mes * .92), attaque = haut(bouts[0].slice(0, 2600)), fin = haut(bouts[bouts.length - 1]), mel = pris(st.m), mel2 = pris(st.m);
    for (let m = 0; m < N; m++) {
      const pause = m === 0 || (m === 7), plein = !pause;
      for (let p = 0; p < 16; p++) {
        const q = t(m, p); if (m < 7 || p < 8) charl(q, st.h[p] === 'x' ? .16 : 0);
        if (plein || (m === 7 && p < 8)) { if (st.g[p] === 'x') caisse(q); if (st.c[p] === 'x') claire(q); if (st.b[p] !== '.') basse(q, pas * 1.8, 55 * 2 ** (PENTA[+st.b[p]] / 12)); }
      }
      if (m === 0) { poser(V, arr, t(0, 0), .8); }
      if (m === 1) for (let p = 0; p < 16; p += p < 8 ? 4 : 2) poser(V, attaque, t(1, p), .72, 1, pas * 1.9);
      if (m === 2 || m === 6) poser(V, avant, t(m, 0), .95);
      if (m === 3) poser(V, arr, t(3, 0), .9);
      if (m === 4 || m === 5) { const l = m === 4 ? mel : mel2; [...l].forEach((d, p) => { if (d !== '.') poser(V, syl, t(m, p), .82, note(+d), pas * 1.9); }); poser(V, haut(pris(bouts)), t(m, 12), .5, 1, pas * 4); }
      if (m === 6) poser(V, arr, t(6, 0), .3, 1.5);
      if (m === 7) { for (let p = 0; p < 8; p++) poser(V, attaque, t(7, p), .3 + p * .07, 1 + p * .06, pas * .95); poser(V, fin, t(7, 9), 1); }
    }
    const d3 = Math.floor(pas * 3 * HZ), y = new Float32Array(long); let mx = 1e-6;
    for (let i = 0; i < long; i++) { const w = V[i] * duck[i] + (V[i - d3] || 0) * .2; y[i] = Math.tanh((w * 1.05 + D[i] * .8) * 1.1); mx = Math.max(mx, Math.abs(y[i])); }
    for (let i = 0; i < long; i++) y[i] *= .93 / mx * Math.min(1, (long - i) / 4000);
    return { son: y, hz: HZ, bpm: st.bpm, f0, ratio: note(0) };
  }
  return { HZ, STYLES, remixer, hauteur };
})();
if (typeof module !== 'undefined') module.exports = Musique;
