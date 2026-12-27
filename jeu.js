// Le jeu. Un seul état (E), une fonction par écran, aucune dépendance.
function demarrerJeu(racine) {
  const N = window.Natif, SITE = 'https://nathaliejouet.github.io/Ococo/', calme = matchMedia('(prefers-reduced-motion:reduce)');
  const IC = {
    micro: '<svg viewBox="0 0 24 24"><rect x="8" y="2" width="8" height="13" rx="4"/><path d="M4.5 11a1.3 1.3 0 0 1 2.6 0 4.9 4.9 0 0 0 9.8 0 1.3 1.3 0 0 1 2.6 0 7.5 7.5 0 0 1-6.2 7.4V20H16a1.2 1.2 0 0 1 0 2.4H8A1.2 1.2 0 0 1 8 20h2.7v-1.6A7.5 7.5 0 0 1 4.5 11Z"/></svg>',
    stop: '<svg viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="3.5"/></svg>',
    jouer: '<svg viewBox="0 0 24 24"><path d="M7 4.2v15.6c0 1 1.1 1.6 2 1.1l12-7.8a1.3 1.3 0 0 0 0-2.2L9 3.1c-.9-.5-2 .1-2 1.1Z"/></svg>',
    envers: '<svg viewBox="0 0 24 24"><path d="M12 4a8 8 0 1 1-7.7 10.2 1.3 1.3 0 0 1 2.5-.7A5.4 5.4 0 1 0 12 6.6H9.8l1.3 1.3a1.3 1.3 0 0 1-1.9 1.9L5.7 6.2a1.3 1.3 0 0 1 0-1.9L9.2.8a1.3 1.3 0 0 1 1.9 1.9L9.8 4H12Z"/></svg>',
    lent: '<svg viewBox="0 0 24 24"><path d="M2 16c0-5 3.6-9 8-9 3.7 0 6.5 2.6 7.4 6h.6c.8-2 1.6-3 3-3 1.2 0 2 1 2 2.2 0 2-1.7 3.8-4 4.5V19a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-1H8v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-1.2c-1.2-.2-2-.9-2-1.8Z"/></svg>',
    groupe: '<svg viewBox="0 0 24 24"><circle cx="8" cy="8" r="4"/><circle cx="17" cy="9" r="3.2"/><path d="M1 20c0-4 3-6.5 7-6.5s7 2.5 7 6.5a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1Zm16 1h5a1 1 0 0 0 1-1c0-3.2-2.4-5.5-6-5.5-.8 0-1.5.1-2.1.3 1.4 1.4 2.1 3.2 2.1 6.2Z"/></svg>',
    partage: '<svg viewBox="0 0 24 24"><path d="M13.5 3.4v4C6.3 8.3 2.7 13 2 19.3c-.1.9 1 1.3 1.6.6 2.4-3 5.5-4.5 9.9-4.6v4c0 .9 1 1.3 1.7.7l7.3-7.5a1.5 1.5 0 0 0 0-2.2l-7.3-7.6c-.6-.6-1.7-.2-1.7.7Z"/></svg>',
    de: '<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm2 3.3a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4Zm8 8a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4Zm-4-4a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4Z"/></svg>',
    cle: '<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M8 6a6 6 0 1 0 5.7 7.8h2.3l1.5 1.7 1.8-1.7 1.7 1.7L23.5 12 21 9.2h-7.3A6 6 0 0 0 8 6Zm-1.5 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z"/></svg>',
    note: '<svg viewBox="0 0 24 24"><path d="M9 3.5 21 1v15.5a3.8 3.8 0 1 1-2.8-3.7V7L11.8 8.4v10.1A3.8 3.8 0 1 1 9 14.8Z"/></svg>',
    aide: '<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm0 3.6a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4Zm-1.6 5a1 1 0 0 0-1 1v.6a1 1 0 0 0 1 1h.2v4.2a1 1 0 0 0 1 1h1.2a1 1 0 0 0 1-1v-5.800a1 1 0 0 0-1-1Z"/></svg>',
    fermer: '<svg viewBox="0 0 24 24"><path d="M6.7 4.6 12 9.9l5.3-5.3a1.5 1.5 0 0 1 2.1 2.1L14.1 12l5.3 5.3a1.5 1.5 0 0 1-2.1 2.1L12 14.1l-5.3 5.3a1.5 1.5 0 0 1-2.1-2.1L9.9 12 4.6 6.7a1.5 1.5 0 0 1 2.1-2.1Z"/></svg>'
  };
  const COUL = ['#FF2F6D', '#6B7DFF', '#F5EE1B', '#FFFFFF', '#00C2A8', '#FF8A1F'];
  racine.innerHTML = `<div class="scene"><div class="rond"></div><div class="perche">${Coco.svg({})}</div></div>
<div class="haut"><b>Ococo</b><button data-a="groupe"></button></div><div class="bulle" role="status" aria-live="polite"></div><div class="vide"></div><div class="pan"></div>`;
  const $ = s => racine.querySelector(s), pan = $('.pan'), bulle = $('.bulle'), scene = $('.scene'), coco = $('.perche .coco'), coin = $('.haut button'), vide = $('.vide'), perche = $('.perche');
  coco.querySelector('.branche').innerHTML = '<path d="M-1500 150Q200 262 1900 130M-1500 236Q200 330 1900 214" fill="none" stroke="var(--fil)" stroke-width="5"/>' + Coco.pigeon(-62, 226, .8) + Coco.pigeon(452, 226, -.8) + Coco.pigeon(-190, 218, .8) + '<rect x="-1500" y="438" width="3400" height="13" fill="var(--fil)"/>';
  Coco.poser(racine);
  const E = window.JEU = { ecran: 'accueil', orig: null, imit: null, texte: null, lent: false, note: 0, groupe: null, idee: Math.floor(Math.random() * PHRASES.length) };
  const hasard = n => Math.floor(Math.random() * n), html = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---- Ce qu'on garde d'une fois sur l'autre : les prénoms et le numéro du message codé. Jamais la voix.
  const garde = (() => { try { return JSON.parse(localStorage.ococo) || {}; } catch { return {}; } })(), garder = () => { try { localStorage.ococo = JSON.stringify({ noms: E.noms, nCode: E.nCode }); } catch { } };
  if (Array.isArray(garde.noms) && garde.noms.length > 1) E.noms = garde.noms.slice(0, 6).map(n => String(n).slice(0, 10)); if (garde.nCode >= 0) E.nCode = garde.nCode | 0;
  // ---- Marges du téléphone : barre du haut, barre du bas, clavier
  function marges() { if (!N) return; const [h, b, k] = N.marges().split(',').map(Number); racine.style.setProperty('--mh', h + 'px'); racine.style.setProperty('--mb', (k > 60 ? 0 : b) + 'px'); racine.style.height = k > 60 ? `calc(100% - ${k}px)` : ''; }
  window.onMarges = marges; marges();

  // ---- Place le perroquet dans l'espace libre entre la bulle et le panneau, à l'endroit comme à l'envers.
  function placer() {
    const H = racine.clientHeight, W = racine.clientWidth, a = vide.offsetTop, h = Math.max(90, vide.offsetHeight), env = racine.classList.contains('envers');
    const haut = Math.min(h - 4, W * 1.25, 560), larg = haut * 400 / 590, top = a + (h - haut) / 2;
    perche.style.cssText = `width:${larg}px;height:${haut}px;top:${env ? H - top - haut : top}px`;
    const r = $('.rond'); r.style.width = haut * 1.02 + 'px'; r.style.top = (env ? H - top - haut / 2 : top + haut / 2) + 'px';
  }
  new ResizeObserver(placer).observe(racine); const obs = new ResizeObserver(placer); obs.observe(pan); obs.observe(bulle);

  // ---- Son
  let ctx, source, boucle, finSon;
  const audio = () => { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); return ctx; };
  function taire() { if (source) { source.onended = null; try { source.stop(); } catch { } source = null; } cancelAnimationFrame(boucle); Coco.bec(coco, 0); const f = finSon; finSon = null; f && f(false); }
  function jouer(x, avance, hz = Son.HZ) {
    taire(); const c = audio(), b = c.createBuffer(1, x.length, hz); b.copyToChannel(x, 0);
    const s = source = c.createBufferSource(); s.buffer = b; s.connect(c.destination);
    const env = Son.enveloppe(x, Math.max(8, Math.round(x.length / hz * 25))), t0 = c.currentTime, d = b.duration;
    const suivre = () => { if (source !== s) return; const p = Math.min(1, (c.currentTime - t0) / d); Coco.bec(coco, Math.min(1, env[Math.min(env.length - 1, Math.floor(p * env.length))] ** .7 * 1.15)); avance && avance(p); boucle = requestAnimationFrame(suivre); };
    return new Promise(ok => { finSon = ok; s.onended = () => { source = null; cancelAnimationFrame(boucle); Coco.bec(coco, 0); avance && avance(1); finSon = null; ok(true); }; s.start(); suivre(); });
  }
  function bruitage(type) {
    try {
      const c = audio(), t = c.currentTime, note = (f, a, d, g = .12, f2) => { const o = c.createOscillator(), v = c.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(f, t + a); f2 && o.frequency.exponentialRampToValueAtTime(f2, t + a + d); v.gain.setValueAtTime(g, t + a); v.gain.exponentialRampToValueAtTime(.001, t + a + d); o.connect(v).connect(c.destination); o.start(t + a); o.stop(t + a + d); };
      if (type === 'tour') note(180, 0, .8, .14, 1100); if (type === 'hop') note(700, 0, .3, .1, 240); if (type === 'bravo') [523, 659, 784, 1047].forEach((f, i) => note(f, i * .09, .28)); if (type === 'bof') [330, 262].forEach((f, i) => note(f, i * .18, .3));
    } catch { }
  }

  // ---- Micro
  const MAX = 6; let prise = null;
  async function capter(surNiveau) {
    if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error('indisponible'), { name: 'Absent' });
    const flux = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true } });
    const c = audio(), src = c.createMediaStreamSource(flux), sp = c.createScriptProcessor(2048, 1, 1), bouts = []; let n = 0, parle = 0, silence = 0, fond = 1, crete = 0;
    return new Promise(ok => {
      const finir = () => { if (!prise) return; prise = null; sp.onaudioprocess = null; src.disconnect(); sp.disconnect(); flux.getTracks().forEach(t => t.stop()); const x = new Float32Array(n); let o = 0; for (const b of bouts) { x.set(b, o); o += b.length; } ok(Son.vers16k(x, c.sampleRate)); };
      prise = { finir };
      sp.onaudioprocess = e => {
        const b = e.inputBuffer.getChannelData(0); bouts.push(new Float32Array(b)); n += b.length;
        let s = 0; for (const v of b) s += v * v; s = Math.sqrt(s / b.length); const dt = b.length / c.sampleRate;
        if (s > 1e-4) fond = Math.min(fond, s); crete = Math.max(crete, s);
        if (s > Math.max(.008, fond * 2.5, crete * .12)) { parle += dt; silence = 0; } else silence += dt;
        surNiveau(Math.min(1, s * 7), n / c.sampleRate / MAX);
        if (n / c.sampleRate >= MAX || (parle > .25 && silence > 1.3)) finir();
      };
      src.connect(sp); sp.connect(c.destination);
    });
  }

  // ---- Outils d'écran
  const dire = (t, s) => { bulle.innerHTML = t + (s ? `<small>${s}</small>` : ''); };
  const sens = envers => { racine.classList.toggle('envers', envers); N?.barres(envers); placer(); };
  const humeur = h => coco.setAttribute('class', 'coco ' + h);
  const panneau = h => { pan.innerHTML = h; pan.scrollTop = 0; placer(); };
  const btn = (a, ic, t, c = '', plus = '') => `<button class="b ${c}" data-a="${a}" ${plus}>${ic ? IC[ic] : ''}<span>${t}</span></button>`;
  const gros = (a, ic, t, c = '') => `<button class="gros ${c}" data-a="${a}">${c === 'rec' ? '<svg class="anneau" viewBox="0 0 122 122"><circle cx="61" cy="61" r="58" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>' : ''}${IC[ic]}<span>${t}</span></button>`;
  const attendre = ms => new Promise(r => setTimeout(r, calme.matches ? Math.min(ms, 250) : ms));
  function toast(t) { racine.querySelector('.toast')?.remove(); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; racine.append(d); setTimeout(() => d.remove(), 4200); }
  function plumes() {
    if (calme.matches) return; const y = vide.offsetTop + vide.offsetHeight / 2, x = racine.clientWidth / 2;
    for (let i = 0; i < 26; i++) { const p = document.createElement('i'); p.className = 'plume'; const a = Math.random() * 6.28, d = 120 + Math.random() * 190; p.style.cssText = `left:${x}px;top:${y}px;background:${COUL[i % 4]};--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d + 60}px;--r:${Math.random() * 900 - 450}deg`; racine.append(p); setTimeout(() => p.remove(), 1850); }
  }
  let clip = null, jeton = 0; // un écran quitté n'agit plus
  const entrer = nom => { clip?.arreter(); clip = null; E.ecran = nom; humeur(''); racine.querySelector('.toast')?.remove(); coin.className = 'rond-b'; coin.dataset.a = 'accueil'; coin.setAttribute('aria-label', 'Retour au début'); coin.innerHTML = IC.fermer; return ++jeton; };

  // ---- Écrans
  function accueil() {
    taire(); prise?.finir(); E.groupe = null; E.code = null; E.ami = false; E.but = null; E.orig = E.imit = E.texte = null; entrer('accueil'); sens(false);
    coin.className = ''; coin.dataset.a = 'groupe'; coin.removeAttribute('aria-label'); coin.textContent = 'À plusieurs';
    dire('Balance une phrase. Je la massacre.', `À court d’idées ? « ${PHRASES[E.idee]} »`);
    panneau(`${gros('parler', 'micro', 'Parler')}${btn('code', 'cle', 'Message codé', 'fort')}<div class="rang">${btn('idee', 'de', 'Autre idée')}${btn('infos', 'aide', 'Infos')}</div><p>Gratuit, sans pub. Ta voix reste sur ton téléphone.</p>`);
  }
  // quoi : 'orig' (la phrase) ou 'imit' (l'imitation)
  async function enregistrer(quoi) {
    taire(); const j = entrer('rec-' + quoi); humeur('ecoute');
    dire(quoi === 'orig' ? 'Vas-y, je t’écoute.' : 'À toi. Fais-moi rire.', 'Je m’arrête tout seul quand tu te tais.');
    panneau(gros('stop', 'stop', 'Fini', 'rec') + (quoi === 'imit' ? '<p>Répète les sons, même si ça ne veut rien dire.</p>' : '<p>6 secondes au maximum.</p>'));
    let x; const g = pan.querySelector('.gros'), cercle = g.querySelector('circle');
    try { x = await capter((n, p) => { g.style.setProperty('--niv', n); cercle.setAttribute('stroke-dashoffset', 1 - p); Coco.yeux(coco, 0, -n * 7); }); }
    catch (e) { if (j === jeton) refus(quoi, e); return; }
    Coco.yeux(coco, 0, 0); if (j !== jeton) return;
    const v = Son.rogner(x);
    if (!v || v.length < Son.HZ * .55) return rate(quoi, !v);
    recu(quoi, Son.normaliser(v));
  }
  function recu(quoi, x) { if (quoi === 'orig') { E.orig = x; E.imit = null; basculer(); } else { E.imit = x; reveler(); } }
  function rate(quoi, vide) {
    entrer('rate'); bruitage('bof'); dire(vide ? 'Rien. Le vide.' : 'C’est tout ?', vide ? 'Rapproche-toi du téléphone et parle un peu plus fort.' : 'Dis au moins deux ou trois mots.');
    panneau(gros(quoi === 'orig' ? 'parler' : 'imiter', 'micro', 'Encore') + (E.groupe && quoi === 'orig' ? `<div class="secret">${html(E.texte)}</div>` : ''));
  }
  function refus(quoi, e) {
    entrer('refus'); E.dernierRefus = quoi; const absent = e.name === 'Absent' || e.name === 'NotFoundError';
    dire(absent ? 'Je ne trouve pas de micro.' : 'Le micro est fermé.', 'Sans lui, je n’ai rien à massacrer.');
    panneau(`${btn('reessayer', 'micro', 'Réessayer', 'fort')}${N && !absent ? btn('reglages', '', 'Ouvrir les réglages') : ''}<p>${N ? 'Dans les réglages : Autorisations, puis Micro, puis Autoriser.' : 'Autorise le micro pour ce site dans ton navigateur, puis réessaie.'} Ta voix n’est pas gardée.</p>`);
  }
  function infos() {
    entrer('infos'); sens(false); dire('Ta voix reste chez toi.');
    panneau(`<div class="texte"><p>Le micro s’ouvre quand tu touches « Parler », « Lire » ou « Imiter ». Il se coupe dès que tu te tais.</p><p>Tout se passe sur ton téléphone. Ta voix est oubliée dès que tu changes de phrase. Elle ne sort que si tu envoies un clip ou un défi.</p><p>Un défi contient ta voix : qui a le lien peut l’entendre.</p><p>Pas de compte, pas de pub${N ? ', pas d’accès à Internet' : ''}. Détails : nathaliejouet.github.io/Ococo/confidentialite.html</p></div>${btn('accueil', '', 'Compris', 'fort')}`);
  }

  async function basculer() { // la phrase passe à l'envers
    const j = entrer('bascule'); dire('Voilà ce que je retiens.'); panneau('<p>Tête en bas…</p>'); bruitage('hop'); sens(true); await attendre(950); if (j !== jeton) return;
    E.env = Son.inverser(E.orig); E.envLent = null; E.lent = false;
    if (E.groupe && !E.groupe.solo) return passer(E.groupe.imit, 'C’est à toi d’imiter.', ecouter);
    ecouter();
  }
  function ondes(x) {
    const m = Son.morceaux(x), e = Son.enveloppe(x, 60); E.mor = m; let k = 0;
    return `<div class="onde">${m.map(([a, b], i) => { const n = Math.max(4, Math.round((b - a) / x.length * 40)), l = Son.enveloppe(x.slice(a, b), n), mx = Math.max(...e.slice(Math.floor(a / x.length * 60), Math.ceil(b / x.length * 60))); return `<button data-a="bout" data-i="${i}" style="flex-grow:${((b - a) / x.length).toFixed(3)}" aria-label="Écouter le morceau ${i + 1}"><i>${l.map(v => `<s style="height:${Math.round(8 + v * mx * 90)}%"></s>`).join('')}</i>Bout ${i + 1}</button>`; }).join('')}</div>`;
  }
  function ecouter() {
    entrer('ecoute'); sens(true); const g = E.groupe;
    dire(g ? `${html(g.noms[g.imit])}, ouvre tes oreilles.` : E.ami ? E.but ? `Fais mieux que ${E.but} %. Imite.` : 'On te défie. Imite ça.' : 'Ça, c’est toi à l’envers. Imite.', 'Touche un bout pour l’apprendre tout seul.');
    panneau(`${ondes(E.env)}<div class="rang">${btn('reecouter', 'envers', 'Réécouter')}${btn('lent', 'lent', 'Lentement', '', `aria-pressed="${E.lent}"`)}</div>${gros('imiter', 'micro', 'Imiter')}`);
    lire(0, E.env.length);
  }
  function lire(a, b) {
    const S = [...pan.querySelectorAll('.onde s')], L = E.env.length, k = 1.7; if (E.lent) E.envLent ||= Son.ralentir(E.env, k);
    const x = E.lent ? E.envLent.slice(a * k, b * k) : E.env.slice(a, b);
    // chaque barre connaît sa place dans la phrase
    const pos = E.mor.flatMap(([u, v], i) => { const n = pan.querySelectorAll('.onde button')[i].querySelectorAll('s').length; return [...Array(n)].map((_, q) => u + (v - u) * (q + .5) / n); });
    return jouer(x, p => { const c = a + (b - a) * p; S.forEach((s, i) => s.classList.toggle('lu', p < 1 && pos[i] >= a && pos[i] <= c)); });
  }

  async function reveler() {
    const j = entrer('suspense'), g = E.groupe; dire('Je remets à l’endroit…'); panneau('<p>Accroche-toi.</p>'); E.fin = Son.inverser(E.imit);
    if (E.code) { const M = Son.morceaux(E.fin), i = hasard(M.length); E.note = null; E.pire = { i, zone: M[i] }; } else { E.note = Son.ressemblance(E.orig, E.fin); E.pire = Son.pireBout(E.orig, E.fin); } E.remix = null; bruitage('tour');
    if (!calme.matches) { scene.classList.add('tour'); scene.style.transform = 'rotate(1080deg)'; racine.classList.remove('envers'); placer(); await attendre(1520); scene.style.transition = 'none'; scene.classList.remove('tour'); scene.style.transform = ''; scene.offsetTop; scene.style.transition = ''; } else sens(false);
    if (j !== jeton) return; sens(false); dire('Écoute ce que tu viens de dire :'); await jouer(E.fin); if (j !== jeton) return;
    if (g) return deviner(); resultat(true);
  }
  const TITRES = [[88, 'Vexant. C’est mieux que moi.'], [70, 'Pas mal, pour un humain.'], [50, 'On devine l’intention.'], [28, 'Il y avait un micro, pourtant.'], [0, 'Même le pigeon a honte.']];
  function resultat(neuf) {
    const j = entrer('resultat'), t = E.code ? '' : TITRES.find(([m]) => E.note >= m)[1]; humeur('rigole'); dire(E.code ? 'Alors, on comprend ?' : E.but ? E.note > E.but ? `Battu ! Il fallait ${E.but} %.` : `Raté. Il fallait plus de ${E.but} %.` : 'Voilà. C’est toi qui as dit ça.');
    panneau(`${E.code ? `<div class="secret">${html(E.texte)}</div>` : `<div class="note"><strong><span class="n">${neuf ? 0 : E.note}</span><small> %</small></strong><div>${t}<small>Score pour rire. Ton pire passage : le bout ${E.pire.i + 1}.</small></div></div>`}
<div class="rang">${btn('jFin', '', 'Moi')}${E.code ? '' : btn('jOrig', '', 'L’original')}${btn('moque', '', 'Moque-toi')}</div><div class="rang duo">${btn('remix', 'note', 'Remix', 'fort')}${btn('partager', 'partage', 'Défier', 'fort')}</div><div class="rang">${btn('retenter', 'envers', 'Retenter')}${btn(E.code ? 'code' : 'accueil', E.code ? 'cle' : 'micro', E.code ? 'Un autre' : 'Autre phrase')}</div>`);
    if (!neuf) return; plumes(); bruitage(E.code || E.note >= 50 ? 'bravo' : 'bof'); const n = pan.querySelector('.n');
    if (!n) ; else if (calme.matches) n.textContent = E.note; else { const t0 = performance.now(), f = () => { if (j !== jeton) return; const p = Math.min(1, (performance.now() - t0) / 900); n.textContent = Math.round(E.note * (1 - (1 - p) ** 3)); p < 1 && requestAnimationFrame(f); }; f(); }
    setTimeout(() => { if (j !== jeton) return; humeur(''); if (E.note < 92 && !source) moque(); }, 1900);
  }
  // Le perroquet répète le passage le plus raté, de plus en plus aigu.
  async function moque() { const j = jeton; dire('Et ce passage, là…', 'Bout ' + (E.pire.i + 1) + ', en boucle, pour toujours.'); humeur('rigole'); await jouer(Son.moquer(E.fin, E.pire.zone)); if (j === jeton) humeur(''); }

  // ---- Message codé : on lit du charabia, le perroquet le remet à l'endroit
  function code(meme) {
    taire(); if (!meme) { E.nCode = ((E.nCode ?? -1) + 1) % CODES.length; garder(); } const [t, c] = CODES[E.nCode]; E.groupe = E.but = null; E.ami = false; E.code = true; E.texte = t; E.orig = null; entrer('code'); sens(true);
    dire('Lis ça à voix haute', 'Comme c’est écrit. Ça veut dire quelque chose.'); panneau(`<div class="secret">${html(c)}</div>${gros('imiter', 'micro', 'Lire')}${btn('autreCode', 'de', 'Un autre')}`);
  }

  // ---- Remix
  function remix() {
    taire(); E.style ||= 'club'; E.graine ||= 1; entrer('remix'); humeur('danse'); dire('Ta phrase est un tube.', 'Enfin… un tube.');
    panneau(`<div class="mesures" aria-hidden="true">${'<s></s>'.repeat(32)}</div><div class="rang">${Object.entries(Musique.STYLES).map(([k, s]) => `<button class="b" data-a="style" data-k="${k}" aria-pressed="${k === E.style}"><span>${s.nom}</span></button>`).join('')}</div>${btn('melanger', 'de', 'Remélanger', 'fort')}<div class="rang">${btn('stopRemix', 'stop', 'Stop')}${btn('film', 'partage', 'Clip')}${btn('retourRes', 'envers', 'Retour')}</div>`); lancerRemix();
  }
  async function lancerRemix() {
    taire(); const j = jeton, r = E.remix = Musique.remixer(E.fin, E.style, E.graine), B = [...pan.querySelectorAll('.mesures s')], tot = 60 / r.bpm * 32; humeur('danse'); coco.style.setProperty('--temps', 60 / r.bpm + 's'); pan.querySelector('[data-a=stopRemix] span').textContent = 'Stop';
    const fini = await jouer(r.son, p => { const n = p >= 1 ? -1 : Math.floor(p * r.son.length / r.hz / tot * 32); B.forEach((s, i) => s.classList.toggle('lu', i <= n)); }, r.hz); if (j === jeton && !source) { humeur(''); const l = pan.querySelector('[data-a=stopRemix] span'); if (l) l.textContent = 'Rejouer'; }
  }

  // ---- Le clip à envoyer
  async function film() {
    taire(); const r = E.remix, j = entrer('film'); E.clip = null;
    if (!Clip.FORMAT) { E.clip = new Blob([Son.wav(r.son, r.hz)], { type: 'audio/wav' }); dire('Ton remix est prêt.', 'Ce téléphone ne sait pas faire la vidéo : voici le son.'); panneau(btn('envoyerClip', 'partage', 'Envoyer le son', 'fort') + btn('remix', 'envers', 'Retour')); return; }
    dire('Silence, on tourne.', 'Garde l’app ouverte jusqu’à la fin du morceau.'); panneau(`<canvas class="toile" width="720" height="1280" role="img" aria-label="Aperçu du clip"></canvas><div class="avance"><i></i></div>${btn('remix', 'fermer', 'Annuler')}`);
    const c = pan.querySelector('.toile'), b = pan.querySelector('.avance i'); clip = Clip.tourner(c, audio(), r, E.code || E.groupe ? E.texte : 'Ma voix en remix', p => { b.style.width = p * 100 + '%'; });
    const f = await clip.fini.catch(() => null); if (j !== jeton) return; clip = null;
    if (!f) { dire('Le clip est raté.', 'Ça arrive aux meilleurs.'); pan.querySelector('.avance').remove(); pan.querySelector('.b').outerHTML = btn('film', 'envers', 'Recommencer', 'fort') + btn('remix', '', 'Retour'); return; }
    E.clip = f; dire('Ton clip est prêt.'); pan.querySelector('.avance').remove(); pan.querySelector('.b').outerHTML = btn('envoyerClip', 'partage', 'Envoyer le clip', 'fort') + btn('remix', 'envers', 'Retour');
  }
  async function envoyerClip() {
    const f = E.clip, nom = f.type === 'video/mp4' ? 'ococo.mp4' : 'ococo.wav';
    if (N) { const s = await new Promise(r => { const l = new FileReader(); l.onload = () => r(l.result.split(',')[1]); l.readAsDataURL(f); }); let ok = true; for (let i = 0; i < s.length && ok; i += 400000) ok = N.morceau(nom, s.slice(i, i + 400000), i === 0); if (ok) N.partagerFichier(nom); else toast('Plus assez de place sur le téléphone.'); return; }
    const F = new File([f], nom, { type: f.type }); if (navigator.canShare?.({ files: [F] })) { navigator.share({ files: [F] }).catch(() => { }); return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = nom; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000);
  }

  // ---- Ce que reçoit un ami : la voix est dans le lien, avec le score à battre
  async function ami(d, but) {
    const j = entrer('ouverture'); dire('On te défie.'); panneau('<p>J’ouvre la voix…</p>');
    try { const x = await Lien.lire(d); if (j !== jeton) return; E.groupe = E.code = null; E.ami = true; E.but = but; E.orig = x; } catch { if (j !== jeton) return; dire('Ce défi est illisible.', Lien.possible() ? 'Le lien a été coupé. Dans la conversation, affiche tout le message, puis touche le lien.' : 'Ouvre le lien avec Chrome, à jour.'); panneau(btn('accueil', '', 'Jouer sans défi', 'fort')); return; }
    if (audio().state === 'running') return defi(); dire('On te défie.', but ? `Score à battre : ${but} %.` : 'Imite cette voix à l’envers.'); panneau(btn('defi', 'jouer', 'Écouter', 'fort') + '<p>Monte le son. Ta voix reste sur ton téléphone.</p>');
  }
  function defi() { E.env = Son.inverser(E.orig); E.envLent = null; E.lent = false; sens(true); ecouter(); }

  function partager() {
    taire(); const j = entrer('partage'); dire('Défie quelqu’un', 'Il joue depuis le lien, sans rien installer.');
    panneau(`<div class="carte"><h3>Devine ma phrase</h3>${Coco.svg({ ouvert: .7 })}<footer>${E.code ? 'À ton tour' : `Fais mieux que ${E.note}&nbsp;%`}</footer></div><p class="poids">Je glisse ta voix dans le lien…</p>${btn('envoyer', 'partage', 'Envoyer le défi', 'fort', 'disabled')}${btn('retourRes', 'envers', 'Retour')}`); Coco.poser(pan);
    const p = pan.querySelector('.poids'); if (!Lien.possible()) { p.textContent = 'Ce téléphone ne sait pas glisser la voix dans un lien. Mets à jour « Android System WebView ».'; return; }
    Lien.ecrire(E.code ? E.fin : E.orig).then(l => { if (j !== jeton) return; E.lien = SITE + '#d=' + l + (E.code ? '' : '.' + E.note); p.textContent = 'Ta voix est dans le lien. Qui a le lien peut l’entendre.'; pan.querySelector('[data-a=envoyer]').disabled = false; }).catch(() => { p.textContent = 'La voix n’a pas pu entrer dans le lien.'; });
  }
  function envoyer() {
    const t = (E.code ? 'Je te défie sur Ococo. Imite ma voix à l’envers :' : `J’ai fait ${E.note} % sur Ococo. Imite ma voix à l’envers et fais mieux :`);
    if (N) N.partagerTexte(t + '\n' + E.lien); else if (navigator.share) navigator.share({ text: t, url: E.lien }).catch(() => { }); else navigator.clipboard.writeText(t + '\n' + E.lien).then(() => toast('Lien copié. Colle-le dans un message.'), () => toast('Impossible de copier le lien.'));
  }

  // ---- À plusieurs : devine la phrase
  function groupe() {
    taire(); entrer('groupe'); sens(false); E.noms ||= ['Joueur 1', 'Joueur 2', 'Joueur 3']; dire('Qui a dit ça ?', 'L’un parle, l’autre imite, le suivant devine.');
    panneau(`<div class="joueurs">${E.noms.map((n, i) => `<label><i class="pt" style="background:${COUL[i]}"></i><span class="vh">Nom du joueur ${i + 1}</span><input id="nom${i}" data-n="${i}" maxlength="10" value="${html(n)}" autocomplete="off"></label>`).join('')}</div><div class="rang">${btn('moins', '', 'Un de moins', '', E.noms.length < 3 ? 'disabled style="opacity:.55"' : '')}${btn('plus', '', 'Un de plus', '', E.noms.length > 5 ? 'disabled style="opacity:.55"' : '')}</div>${btn('commencer', 'groupe', 'Commencer', 'fort')}`);
  }
  function commencer() { garder(); E.groupe = { noms: E.noms.map((n, i) => n.trim() || 'Joueur ' + (i + 1)), pts: E.noms.map(() => 0), tour: 0, vus: [] }; tour(); }
  function tour() {
    const g = E.groupe, n = g.noms.length; g.parle = g.tour % n; g.imit = (g.tour + 1) % n; g.devine = n === 2 ? g.imit : (g.tour + 2) % n;
    tirer(); passer(g.parle, 'Une phrase secrète t’attend. Personne d’autre ne regarde.', secret);
  }
  function tirer() { const g = E.groupe, L = PHRASES.filter(p => !g.vus.includes(p)); if (!L.length) { g.vus = []; return tirer(); } E.texte = L[hasard(L.length)]; g.vus.push(E.texte); }
  function passer(qui, quoi, suite) { const g = E.groupe; entrer('passer'); g.suite = suite; dire(`Passe le téléphone à ${html(g.noms[qui])}`); panneau(`<h2>${html(g.noms[qui])}, à toi !</h2><p>${quoi}</p>${btn('suite', '', 'C’est moi', 'fort')}`); }
  function secret() { entrer('secret'); sens(false); dire('Dis cette phrase à voix haute', 'Les autres se bouchent les oreilles !'); panneau(`<div class="secret">${html(E.texte)}</div>${gros('parler', 'micro', 'Parler')}${btn('autreSecret', 'de', 'Une autre phrase')}`); }
  function deviner() {
    const g = E.groupe; entrer('deviner'); const l = E.texte.length, autres = PHRASES.filter(p => p !== E.texte).sort((a, b) => Math.abs(a.length - l) - Math.abs(b.length - l)).slice(0, 9).sort(() => Math.random() - .5).slice(0, 3);
    g.choix = [E.texte, ...autres].sort(() => Math.random() - .5); dire(`${html(g.noms[g.devine])}, c’était quoi ?`);
    panneau(`<div class="choix">${g.choix.map((c, i) => `<button class="b" data-a="choix" data-i="${i}">${html(c)}</button>`).join('')}</div>${btn('jFin', 'jouer', 'Réécouter l’imitation')}`);
  }
  function verdict(i) {
    taire(); const g = E.groupe, bon = g.choix[i] === E.texte, gain = E.note >= 50 ? 1 : 0; if (bon) g.pts[g.devine] += 2; g.pts[g.imit] += gain; g.tour++;
    entrer('verdict'); if (bon) { humeur('rigole'); plumes(); } bruitage(bon ? 'bravo' : 'bof'); dire(bon ? 'Bien vu.' : 'Perdu.', `C’était « ${html(E.texte)} »`);
    const fini = g.tour >= g.noms.length; tableau(`<p>${bon ? `${html(g.noms[g.devine])} devine : 2 points.` : 'Personne ne devine.'} ${gain ? `${html(g.noms[g.imit])} imite bien (${E.note}&nbsp;%) : 1 point.` : `Imitation à ${E.note}&nbsp;% : il fallait 50 pour le point.`}</p>`, `<div class="rang">${btn('jOrig', 'jouer', 'La vraie phrase')}${btn('jFin', 'jouer', 'L’imitation')}</div>${btn(fini ? 'podium' : 'suivant', '', fini ? 'Voir le podium' : 'Tour suivant', 'fort')}`);
  }
  function tableau(avant, apres) { const g = E.groupe, o = g.noms.map((n, i) => i).sort((a, b) => g.pts[b] - g.pts[a]); panneau(`${avant}<div class="score">${o.map(i => `<div><i class="pt" style="background:${COUL[i]}"></i>${html(g.noms[i])}<b>${g.pts[i]} pt${g.pts[i] > 1 ? 's' : ''}</b></div>`).join('')}</div>${apres}`); }
  function podium() { const g = E.groupe, m = Math.max(...g.pts), v = g.noms.filter((_, i) => g.pts[i] === m); taire(); entrer('podium'); humeur('rigole'); plumes(); bruitage('bravo'); dire(m === 0 ? 'Zéro partout. Magnifique.' : v.length > 1 ? 'Égalité. Personne ne s’en vante.' : `${html(v[0])} gagne. Incroyable.`); tableau('', btn('encore', 'envers', 'Encore une partie', 'fort') + btn('accueil', '', 'Retour au début')); }

  const A = {
    accueil, groupe, partager, envoyer, film, envoyerClip, defi, infos, podium, reglages: () => N.reglages(), idee() { E.idee = (E.idee + 1 + hasard(PHRASES.length - 1)) % PHRASES.length; dire('Balance une phrase. Je la massacre.', `À court d’idées ? « ${PHRASES[E.idee]} »`); },
    parler() { if (!E.groupe) { E.texte = null; E.ami = false; E.code = E.but = null; } enregistrer('orig'); }, imiter: () => enregistrer('imit'), stop: () => prise?.finir(), reecouter: () => lire(0, E.env.length),
    lent(b) { E.lent = !E.lent; b.setAttribute('aria-pressed', E.lent); lire(0, E.env.length); }, bout: b => lire(...E.mor[+b.dataset.i]),
    jFin: () => jouer(E.fin), jOrig: () => jouer(E.orig), code: () => code(), autreCode: () => code(), moque, remix, style(b) { E.style = b.dataset.k; pan.querySelectorAll('[data-a=style]').forEach(x => x.setAttribute('aria-pressed', x === b)); lancerRemix(); }, melanger() { E.graine++; lancerRemix(); }, stopRemix(b) { if (source) { taire(); humeur(''); b.querySelector('span').textContent = 'Rejouer'; } else lancerRemix(); },
    retenter() { taire(); if (E.code) return code(true); E.env ||= Son.inverser(E.orig); ecouter(); }, retourRes() { taire(); resultat(false); },
    reessayer: () => enregistrer(E.dernierRefus),
    moins() { E.noms.pop(); groupe(); }, plus() { E.noms.push('Joueur ' + (E.noms.length + 1)); groupe(); }, commencer, suite: () => E.groupe.suite(), autreSecret() { tirer(); secret(); }, choix: b => verdict(+b.dataset.i), suivant: () => { taire(); tour(); }, encore: () => { E.groupe = { ...E.groupe, pts: E.noms.map(() => 0), tour: 0 }; tour(); }
  };
  racine.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) { audio(); A[b.dataset.a](b); } });
  racine.addEventListener('input', e => { if (e.target.dataset.n) E.noms[+e.target.dataset.n] = e.target.value; });
  // L'app n'est plus à l'écran : tout se tait, le micro se coupe.
  const pause = () => { taire(); prise?.finir(); clip?.arreter(); }; window.onPause = pause; document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  // Bouton retour du téléphone : rend false quand il faut quitter l'app
  window.onRetour = () => { const e = E.ecran; if (e === 'accueil') return false; if (e === 'film') A.remix(); else if (e === 'remix' || e === 'partage') A.retourRes(); else accueil(); return true; };
  E.recu = recu; // pour les essais automatiques
  const ouvrir = () => { const r = /^#d=([\w-]+)(?:\.(\d{1,3}))?$/.exec(location.hash); accueil(); if (r) ami(r[1], r[2] ? Math.min(100, +r[2]) : null); else if (location.hash.startsWith('#d=')) ami('', null); };
  addEventListener('hashchange', ouvrir); ouvrir();
}
