// Traitement du son, sans dépendance. Tout se passe sur l'appareil.
// Les sons sont des Float32Array à 16 000 échantillons par seconde.
const Son = (() => {
  const HZ = 16000;
  const inverser = x => Float32Array.from(x).reverse();

  // Garde la partie où l'on parle. Rend null si l'enregistrement est vide.
  function rogner(x) {
    const p = 160, e = [];
    for (let i = 0; i + p <= x.length; i += p) { let s = 0; for (let j = 0; j < p; j++) s += x[i + j] ** 2; e.push(Math.sqrt(s / p)); }
    if (!e.length) return null;
    const tri = [...e].sort((a, b) => a - b), max = tri[Math.floor(tri.length * .98)], fond = tri[Math.floor(tri.length * .1)];
    const seuil = Math.max(.006, max * .09, Math.min(fond * 2.2, max * .5));
    if (max < .012) return null;
    // un bruit isolé de moins de 40 ms ne compte pas comme de la voix
    const v = e.map(q => q > seuil), ok = v.map((q, i) => q && [-3, -2, -1, 1, 2, 3].filter(d => v[i + d]).length >= 3);
    const d = ok.indexOf(true), f = ok.lastIndexOf(true);
    if (d < 0) return null;
    return x.slice(Math.max(0, (d - 6) * p), Math.min(x.length, (f + 9) * p));
  }
  function normaliser(x) {
    let m = 0; for (const v of x) m = Math.max(m, Math.abs(v));
    if (m < 1e-6) return x;
    const g = .92 / m, y = new Float32Array(x.length), b = Math.min(160, x.length >> 1);
    for (let i = 0; i < x.length; i++) y[i] = x[i] * g * Math.min(1, i / b, (x.length - 1 - i) / b);
    return y;
  }
  // Ralentit sans rendre la voix plus grave (fenêtres recollées au meilleur endroit).
  function ralentir(x, k) {
    const N = 640, H = 320, R = 160, sortie = Math.floor(x.length * k), y = new Float32Array(sortie + N), poids = new Float32Array(sortie + N);
    let prec = 0;
    for (let o = 0; o < sortie; o += H) {
      const vise = Math.floor(o / k); let best = vise, bs = -Infinity;
      if (o) for (let d = -R; d <= R; d += 4) {
        const s = vise + d; if (s < 0 || s + N > x.length) continue;
        let c = 0, n = 1e-9; for (let j = 0; j < H; j += 4) { const u = x[prec + H + j] || 0, w = x[s + j]; c += u * w; n += w * w; }
        c /= Math.sqrt(n); if (c > bs) { bs = c; best = s; }
      }
      best = Math.max(0, best);
      for (let j = 0; j < N; j++) { const w = .5 - .5 * Math.cos(2 * Math.PI * (j + .5) / N); y[o + j] += (x[best + j] || 0) * w; poids[o + j] += w; }
      prec = best;
    }
    for (let i = 0; i < y.length; i++) if (poids[i] > .01) y[i] /= poids[i];
    return y.slice(0, sortie);
  }
  function enveloppe(x, n) {
    const y = [], p = x.length / n; let m = 1e-6;
    for (let i = 0; i < n; i++) { let s = 0, a = Math.floor(i * p), b = Math.max(a + 1, Math.floor((i + 1) * p)); for (let j = a; j < b; j++) s += (x[j] || 0) ** 2; s = Math.sqrt(s / (b - a)); y.push(s); m = Math.max(m, s); }
    return y.map(v => v / m);
  }
  // Coupe aux creux de la voix, pour apprendre petit bout par petit bout.
  function morceaux(x) {
    const s = x.length / HZ, n = s < 1 ? 2 : s < 2.6 ? 3 : 4, e = enveloppe(x, 200), c = [0];
    for (let k = 1; k < n; k++) { const m = 200 * k / n; let b = Math.round(m), bs = 9; for (let i = Math.round(m - 100 / n * .7); i < m + 100 / n * .7; i++) { const v = e[i] + Math.abs(i - m) * .004; if (v < bs) { bs = v; b = i; } } c.push(b); }
    c.push(200); return c.slice(1).map((f, i) => [Math.floor(c[i] / 200 * x.length), Math.floor(f / 200 * x.length)]);
  }

  // ---- Ressemblance : on compare le timbre au fil du temps (MFCC) en laissant le rythme se décaler (DTW).
  function fft(re, im) {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
    for (let l = 2; l <= n; l <<= 1) for (let i = 0, a = -2 * Math.PI / l; i < n; i += l) for (let k = 0; k < l / 2; k++) {
      const c = Math.cos(a * k), s = Math.sin(a * k), p = i + k, q = p + l / 2, r = re[q] * c - im[q] * s, t = re[q] * s + im[q] * c;
      re[q] = re[p] - r; im[q] = im[p] - t; re[p] += r; im[p] += t;
    }
  }
  const mel = f => 2595 * Math.log10(1 + f / 700), hz = m => 700 * (10 ** (m / 2595) - 1);
  // On ne garde que la forme grossière du son (5 coefficients) : les détails fins disent
  // surtout qui parle, pas ce qui est dit, et brouillent la comparaison entre deux personnes.
  function traits(x) {
    const N = 512, H = 256, B = 20, C = 5, pts = [...Array(B + 2)].map((_, i) => hz(mel(150) + (mel(6000) - mel(150)) * i / (B + 1)) * N / HZ), T = [];
    for (let o = 0; o + N <= x.length; o += H) {
      const re = new Float64Array(N), im = new Float64Array(N), m = [];
      for (let i = 0; i < N; i++) re[i] = (x[o + i] - .95 * (x[o + i - 1] || 0)) * (.54 - .46 * Math.cos(2 * Math.PI * i / N));
      fft(re, im);
      for (let b = 1; b <= B; b++) { let s = .01; for (let k = Math.ceil(pts[b - 1]); k < pts[b + 1]; k++) s += (re[k] ** 2 + im[k] ** 2) * (k < pts[b] ? (k - pts[b - 1]) / (pts[b] - pts[b - 1]) : (pts[b + 1] - k) / (pts[b + 1] - pts[b])); m.push(Math.log(s)); }
      T.push([...Array(C)].map((_, c) => m.reduce((s, v, i) => s + v * Math.cos(Math.PI * c * (i + .5) / B), 0)));
    }
    for (let c = 0; c < C && T.length; c++) {
      const m = T.reduce((s, t) => s + t[c], 0) / T.length, e = Math.sqrt(T.reduce((s, t) => s + (t[c] - m) ** 2, 0) / T.length) + 1e-3;
      T.forEach(t => { t[c] = (t[c] - m) / e; });
    }
    return T;
  }
  // Aligne les deux sons. Rend la distance et, pour chaque instant de a, l'écart trouvé.
  function aligner(a, b) {
    const A = traits(a), B = traits(b), n = A.length, m = B.length; if (n < 4 || m < 4) return { d: 1, ecarts: [] };
    const bande = Math.max(6, Math.ceil(Math.max(n, m) * .2)), lg = v => Math.hypot(...v) + 1, la = A.map(lg), lb = B.map(lg), W = m + 1;
    const P = new Float64Array((n + 1) * W).fill(Infinity), C = new Float64Array((n + 1) * W); P[0] = 0;
    for (let i = 1; i <= n; i++) {
      const c = i * m / n;
      for (let j = Math.max(1, Math.floor(c) - bande); j <= Math.min(m, c + bande); j++) {
        let d = 0; for (let k = 0; k < A[0].length; k++) d += A[i - 1][k] * B[j - 1][k];
        d = 1 - d / la[i - 1] / lb[j - 1]; C[i * W + j] = d; P[i * W + j] = Math.min(P[(i - 1) * W + j - 1] + 2 * d, P[(i - 1) * W + j] + d, P[i * W + j - 1] + d);
      }
    }
    const s = new Float64Array(n), q = new Float64Array(n);
    for (let i = n, j = m; i > 0 && j > 0;) { s[i - 1] += C[i * W + j]; q[i - 1]++; const x = P[(i - 1) * W + j - 1], y = P[(i - 1) * W + j], z = P[i * W + j - 1]; if (x <= y && x <= z) { i--; j--; } else if (y <= z) i--; else j--; }
    return { d: P[n * W + m] / (n + m) * (1 + .4 * Math.max(0, Math.abs(Math.log(n / m)) - .3)), ecarts: [...s].map((v, i) => v / (q[i] || 1)) };
  }
  const distance = (a, b) => aligner(a, b).d;
  // Le passage le moins ressemblant, pour que le perroquet s'en moque.
  function pireBout(a, b) {
    const { ecarts } = aligner(a, b), M = morceaux(a), moy = M.map(([u, v]) => { const l = ecarts.slice(Math.floor(u / a.length * ecarts.length), Math.max(1, Math.floor(v / a.length * ecarts.length))); return l.length ? l.reduce((s, x) => s + x, 0) / l.length : 0; });
    const i = moy.indexOf(Math.max(...moy)); return { i, moy, zone: [Math.floor(M[i][0] / a.length * b.length), Math.floor(M[i][1] / a.length * b.length)] };
  }
  // La moquerie : le passage raté, trois fois, de plus en plus aigu.
  function moquer(x, [u, v]) {
    const b = x.slice(u, v), t = [1.25, 1.4, 1.6].map(k => { const y = new Float32Array(Math.floor(b.length / k)); for (let i = 0; i < y.length; i++) y[i] = b[Math.floor(i * k)]; return normaliser(y); }), n = t.reduce((s, y) => s + y.length + 1300, 0), r = new Float32Array(n);
    let o = 0; for (const y of t) { r.set(y, o); o += y.length + 1300; } return r;
  }
  // De 0 à 100. Un jeu, pas une mesure : les repères ont été réglés sur les voix d'exemple.
  const REPERES = [[0, 100], [.552, 100], [.62, 88], [.68, 74], [.73, 48], [.78, 24], [.86, 8], [1, 0]];
  function points(d) { for (let i = 1; i < REPERES.length; i++) { const [a, p] = REPERES[i - 1], [b, q] = REPERES[i]; if (d <= b) return Math.round(p + (q - p) * (d - a) / (b - a)); } return 0; }
  const ressemblance = (a, b) => points(distance(a, b));

  function wav(x, hz = HZ) {
    const d = new DataView(new ArrayBuffer(44 + x.length * 2)), t = (o, s) => [...s].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0)));
    t(0, 'RIFF'); d.setUint32(4, 36 + x.length * 2, true); t(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, hz, true); d.setUint32(28, hz * 2, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); t(36, 'data'); d.setUint32(40, x.length * 2, true);
    x.forEach((v, i) => d.setInt16(44 + i * 2, Math.max(-1, Math.min(1, v)) * 32767, true)); return d.buffer;
  }
  function deMulaw(s) { const b = atob(s), y = new Float32Array(b.length); for (let i = 0; i < b.length; i++) { const u = ~b.charCodeAt(i) & 255, e = u >> 4 & 7, m = ((u & 15) << 3) + 132 << e; y[i] = ((u & 128) ? 132 - m : m - 132) / 32768; } return y; }
  function vers16k(x, hzDepart) {
    if (hzDepart === HZ) return Float32Array.from(x);
    const r = hzDepart / HZ, y = new Float32Array(Math.floor(x.length / r));
    for (let i = 0; i < y.length; i++) { const a = Math.floor(i * r), b = Math.max(a + 1, Math.floor((i + 1) * r)); let s = 0; for (let j = a; j < b; j++) s += x[j] || 0; y[i] = s / (b - a); }
    return y;
  }
  return { HZ, inverser, rogner, normaliser, ralentir, enveloppe, morceaux, distance, pireBout, moquer, ressemblance, points, wav, deMulaw, vers16k };
})();
if (typeof module !== 'undefined') module.exports = Son;
