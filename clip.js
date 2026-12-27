// Le clip : une vidéo du perroquet qui danse sur le remix. Fabriquée sur le téléphone, le temps du morceau.
const Clip = (() => {
  const FORMAT = self.MediaRecorder && ['video/mp4;codecs=avc1.42E01F,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4'].find(t => MediaRecorder.isTypeSupported(t));
  const L = 720, H = 1280, J = '#F5EE1B', N = '#17101F', PAS = 8; let images;
  async function preparer() { // le perroquet, bec de plus en plus ouvert
    images ||= Promise.all(Array.from({ length: PAS }, async (_, i) => {
      const d = document.createElement('div'); d.innerHTML = Coco.svg({ branche: false, boite: '-100 -100 600 640' }); const s = d.firstChild; Coco.bec(s, i / (PAS - 1));
      s.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); s.setAttribute('width', 600); s.setAttribute('height', 640); s.querySelectorAll('.rire').forEach(e => e.remove());
      const im = new Image(); im.src = 'data:image/svg+xml,' + encodeURIComponent(new XMLSerializer().serializeToString(s)); await im.decode(); return im;
    })); await document.fonts.load('900 90px "Barlow Condensed"'); return images;
  }
  function lignes(x, t, max) { const l = []; for (const m of t.split(' ')) { const e = l.length ? l[l.length - 1] + ' ' + m : m; if (l.length && x.measureText(e).width <= max) l[l.length - 1] = e; else l.push(m); } return l; }
  function image(x, ims, { t, r, niveau, titre }) {
    const temps = t * r.bpm / 60, m = temps / 4, W = L;
    // tête en bas quand la voix passe à l'envers (mesures 1 et 4)
    const dans = a => Math.max(0, Math.min(1, (m - a) * 6)) - Math.max(0, Math.min(1, (m - a - .85) * 6)), k = Math.max(m < .85 ? 1 : 0, m < 1.2 ? dans(0) : dans(3)), e = k * k * (3 - 2 * k);
    x.fillStyle = J; x.fillRect(0, 0, L, H); x.fillStyle = 'rgba(23,16,31,.2)'; for (let i = 0; i < 16; i++) for (let j = 0; j < 9 - Math.abs(i - 6); j++) { x.beginPath(); x.arc(W - 14 - j * 30, 20 + i * 30, 8.5, 0, 7); x.fill(); }
    x.fillStyle = '#fff'; x.beginPath(); x.arc(W / 2, 640, 300 + 16 * niveau, 0, 7); x.fill();
    x.strokeStyle = N; x.lineWidth = 5; for (const [a, b, c] of [[560, 640, 540], [700, 770, 680]]) { x.beginPath(); x.moveTo(-10, a); x.quadraticCurveTo(W / 2, b, W + 10, c); x.stroke(); }
    x.save(); x.translate(W / 2, 640); x.rotate(Math.PI * e); x.fillStyle = N; x.fillRect(-W, 278, W * 2, 15);
    const bal = Math.sin(temps * Math.PI) * .11, saut = Math.abs(Math.sin(temps * Math.PI)); x.translate(0, 278); x.rotate(bal); x.scale(1, 1 - .05 * saut); x.drawImage(ims[Math.round(Math.min(1, niveau) * (PAS - 1))], -345, -621, 690, 736); x.restore();
    x.textAlign = 'center'; x.textBaseline = 'middle'; let c = 84; do { x.font = `900 ${c}px "Barlow Condensed"`; c -= 6; } while (c > 48 && lignes(x, titre.toUpperCase(), 600).length > 2);
    const T = lignes(x, titre.toUpperCase(), 600), h = T.length * (c + 6) * .98, l = Math.max(...T.map(q => x.measureText(q).width)) + 60; x.fillStyle = N; x.fillRect(W / 2 - l / 2 - 8, 56, l + 16, h + 46); x.fillStyle = '#fff'; x.fillRect(W / 2 - l / 2, 64, l, h + 30); x.fillStyle = N; T.forEach((q, i) => x.fillText(q, W / 2, 64 + 20 + (i + .5) * (c + 6) * .98));
    x.fillStyle = N; x.fillRect(0, 1000, W, 280); const p = Math.floor(temps); for (let i = 0; i < 32; i++) { x.fillStyle = i <= p ? J : '#3A3044'; x.fillRect(40 + (i % 16) * 40.4, 1034 + (i >> 4) * 36, 33, 28); }
    x.fillStyle = J; x.font = '900 104px "Barlow Condensed"'; x.fillText('OCOCO', W / 2, 1172); x.fillStyle = '#fff'; x.font = '700 38px "Barlow Condensed"'; x.fillText('Ta voix à l’envers, en remix', W / 2, 1240);
  }
  // Rend { fini: promesse d'un fichier ou de null, arreter() }
  function tourner(toile, ctx, r, titre, avance) {
    let arret = () => { }, annule = false; const fini = (async () => {
      const ims = await preparer(); if (annule) return null; toile.width = L; toile.height = H; const x = toile.getContext('2d'), env = Son.enveloppe(r.son, Math.round(r.son.length / r.hz * 25)), duree = r.son.length / r.hz;
      const dessin = t => image(x, ims, { t, r, niveau: Math.min(1, env[Math.min(env.length - 1, Math.floor(t * 25))] ** .7 * 1.1), titre }); dessin(0);
      const sortie = ctx.createMediaStreamDestination(), b = ctx.createBuffer(1, r.son.length, r.hz), s = ctx.createBufferSource(); b.copyToChannel(r.son, 0); s.buffer = b; s.connect(sortie); s.connect(ctx.destination);
      const flux = toile.captureStream(30); flux.addTrack(sortie.stream.getAudioTracks()[0]); const rec = new MediaRecorder(flux, { mimeType: FORMAT, videoBitsPerSecond: 2500000, audioBitsPerSecond: 128000 }), M = []; rec.ondataavailable = e => e.data.size && M.push(e.data);
      return new Promise(ok => {
        let bon = false, boucle; const t0 = ctx.currentTime + .1, clore = v => { bon = v; cancelAnimationFrame(boucle); s.onended = null; try { s.stop(); } catch { } if (rec.state !== 'inactive') rec.stop(); else ok(null); };
        rec.onstop = () => { flux.getTracks().forEach(t => t.stop()); ok(bon ? new Blob(M, { type: 'video/mp4' }) : null); }; rec.onerror = () => clore(false); s.onended = () => clore(true); arret = () => clore(false);
        const suivre = () => { const t = Math.max(0, ctx.currentTime - t0); dessin(Math.min(t, duree)); avance(Math.min(1, t / duree)); boucle = requestAnimationFrame(suivre); }; rec.start(1000); s.start(t0); suivre();
      });
    })(); return { fini, arreter() { annule = true; arret(); } };
  }
  return { FORMAT, tourner, preparer, image };
})();
