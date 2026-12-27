// Défi par lien : la voix compressée voyage dans l'adresse, après le #. Aucun serveur ne la reçoit.
const Lien = (() => {
  const possible = () => typeof AudioEncoder !== 'undefined' && typeof AudioDecoder !== 'undefined';
  async function ecrire(x) {
    const P = []; let err; const e = new AudioEncoder({ output: c => { const u = new Uint8Array(c.byteLength); c.copyTo(u); P.push(u); }, error: q => { err = q; } });
    e.configure({ codec: 'opus', sampleRate: 16000, numberOfChannels: 1, bitrate: 8000, opus: { frameDuration: 60000, application: 'voip' } });
    e.encode(new AudioData({ format: 'f32', sampleRate: 16000, numberOfFrames: x.length, numberOfChannels: 1, timestamp: 0, data: x })); await e.flush(); e.close(); if (err) throw err;
    const o = [1]; for (const p of P) { if (p.length > 255) throw new Error('paquet trop grand'); o.push(p.length, ...p); }
    return btoa(String.fromCharCode(...o)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
  }
  async function lire(s) {
    if (!possible()) throw new Error('navigateur trop ancien'); const b = Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)); if (b[0] !== 1) throw new Error('lien inconnu');
    const M = []; let hz = 48000, err; const d = new AudioDecoder({ output: a => { const f = new Float32Array(a.numberOfFrames); a.copyTo(f, { planeIndex: 0, format: 'f32-planar' }); hz = a.sampleRate; M.push(f); a.close(); }, error: q => { err = q; } });
    d.configure({ codec: 'opus', sampleRate: 16000, numberOfChannels: 1 });
    for (let i = 1, t = 0; i < b.length; i += b[i] + 1) d.decode(new EncodedAudioChunk({ type: 'key', timestamp: t++ * 60000, data: b.slice(i + 1, i + 1 + b[i]) }));
    await d.flush(); d.close(); if (err) throw err; const n = M.reduce((q, m) => q + m.length, 0), y = new Float32Array(n); let o = 0; for (const m of M) { y.set(m, o); o += m.length; }
    const r = Son.rogner(Son.vers16k(y, hz)); if (!r) throw new Error('lien vide'); return Son.normaliser(r);
  }
  return { possible, ecrire, lire };
})();
