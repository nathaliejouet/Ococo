// Le perroquet, dessiné en SVG. Coco.svg(options) rend le dessin,
// Coco.bec(element, 0..1) ouvre le bec, Coco.yeux(element, x, y) déplace le regard.
const Coco = (() => {
  let n = 0;
  const N = '#17101F', TR = `stroke="${N}" stroke-width="9" stroke-linejoin="round"`;
  const pic = (x, y, r, l, w, c, c2) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M${-w} 14L${-w * .7} ${-l * .55}L${w * .5} ${-l}L${w * .9} ${-l * .4}L${w} 14Z" fill="${c}" ${TR}/><path d="M${w * .2} 10L${w * .5} ${-l * .82}L${w * .78} ${-l * .35}L${w * .8} 10Z" fill="${c2}"/></g>`;
  const aile = () => `<path d="M14-6C-36 10-60 74-52 168L-34 150-26 184-6 156 6 180 18 142C38 96 42 34 14-6Z" fill="#2340FF" ${TR}/><path d="M-48 112L-52 168-34 150-26 184-6 156 6 180 18 142 26 116Z" fill="${N}"/><path d="M-30 84L24 78M-38 104L26 96" stroke="#fff" stroke-width="8"/>`;
  // paupière basse et regard en coin : p = hauteur de la paupière, i = son inclinaison
  const oeil = (k, x, y, p, i, dx) => `<path d="M${x - 50} ${y - 6}C${x - 46} ${y - 52} ${x + 44} ${y - 56} ${x + 50} ${y - 8}C${x + 56} ${y + 40} ${x + 22} ${y + 62} ${x} ${y + 60}C${x - 34} ${y + 60} ${x - 56} ${y + 34} ${x - 50} ${y - 6}Z" fill="#fff"/><path d="M${x - 26} ${y + 46}h52M${x - 16} ${y + 56}h34" stroke="${N}" stroke-width="4.5"/>
    <g class="oeil" style="transform-origin:${x}px ${y}px"><clipPath id="${k}"><circle cx="${x}" cy="${y}" r="40"/></clipPath><circle cx="${x}" cy="${y}" r="40" fill="#F5EE1B"/><g clip-path="url(#${k})"><g class="pupille"><circle cx="${x + dx}" cy="${y + 9}" r="19" fill="${N}"/><circle cx="${x + dx + 7}" cy="${y + 3}" r="5" fill="#fff"/></g><g transform="rotate(${i} ${x} ${y})"><rect x="${x - 60}" y="${y - 70}" width="120" height="${70 + p}" fill="#D10F4B"/><rect x="${x - 60}" y="${y + p - 6}" width="120" height="9" fill="${N}"/></g></g><circle cx="${x}" cy="${y}" r="40" fill="none" stroke="${N}" stroke-width="8"/></g>
    <path class="rire" d="M${x - 34} ${y + 12}L${x} ${y - 16}L${x + 34} ${y + 12}" fill="none" stroke="${N}" stroke-width="14" stroke-linejoin="miter"/>`;
  const patte = x => `<g transform="translate(${x} 0)"><path d="M0 408v22" stroke="${N}" stroke-width="24"/><path d="M0 410v18" stroke="#8C8399" stroke-width="10"/>${[-17, 0, 17].map(d => `<path d="M${d * .5} 428L${d * 1.2} 438L${d * 1.15} 462" stroke="${N}" stroke-width="19" stroke-linejoin="round" stroke-linecap="round" fill="none"/><path d="M${d * .5} 428L${d * 1.2} 438L${d * 1.15} 456" stroke="#8C8399" stroke-width="7" stroke-linejoin="round" fill="none"/>`).join('')}</g>`;
  function svg({ ouvert = 0, humeur = '', branche = true, compact = false, cls = '', teinte = null, boite = '0 -86 400 590' } = {}) {
    const k = 'c' + (++n);
    const fin = s => teinte ? ['#FF2F6D', '#D10F4B', '#FF7FA3'].reduce((t, c, i) => t.replaceAll(`"${c}"`, `"${teinte[i]}"`), s) : s;
    const corps = compact ? 'M200 44C112 44 66 98 62 176C58 262 74 366 200 366S342 262 338 176C334 98 288 44 200 44Z' : 'M200 48C124 48 86 98 82 170C80 222 62 252 64 318C68 392 130 430 200 430S332 392 336 318C338 252 320 222 318 170C314 98 276 48 200 48Z';
    const bas = compact ? 'transform="translate(0 -78)"' : '';
    return fin(`<svg class="coco ${humeur} ${cls}" data-o="${ouvert}" viewBox="${boite}" aria-hidden="true" overflow="visible">
<defs><clipPath id="${k}b"><path d="${corps}"/></clipPath><clipPath id="${k}m"><ellipse class="m-in" cx="200" cy="250" rx="50" ry="20"/></clipPath></defs>
<g class="queue" ${bas}><path d="M168 410L156 512 186 494 200 526 214 494 244 512 232 410Z" fill="#2340FF" ${TR}/></g>
${branche ? `<g class="branche" ${bas}><rect x="-10" y="438" width="420" height="13" fill="${N}"/></g>` : ''}
<g class="huppe">${pic(142, 84, -46, 82, 15, '#2340FF', '#6B7DFF')}${pic(258, 84, 44, 78, 15, '#2340FF', '#6B7DFF')}${pic(168, 66, -22, 116, 17, '#FF2F6D', '#FF7FA3')}${pic(232, 66, 26, 108, 17, '#FF2F6D', '#FF7FA3')}${pic(200, 60, 2, 140, 18, '#2340FF', '#6B7DFF')}</g>
<g clip-path="url(#${k}b)"><rect x="40" y="30" width="320" height="410" fill="#FF2F6D"/><path d="M282 30C326 190 306 330 214 440H400V30Z" fill="#D10F4B"/><path d="M60 30h92C102 80 96 130 92 176 84 236 78 262 80 320L50 320Z" fill="#FF7FA3"/>
${compact ? '' : `<path d="M150 352l12 14 12-14M188 352l12 14 12-14M226 352l12 14 12-14M169 380l12 14 12-14M207 380l12 14 12-14" stroke="${N}" stroke-width="6" fill="none"/>`}</g><path d="${corps}" fill="none" ${TR}/>
${compact ? '' : `<g class="aile g" transform="${compact ? 'translate(58 244) rotate(38) scale(.72)' : 'translate(72 254)'}"><g class="bat">${aile()}</g></g><g class="aile d" transform="${compact ? 'translate(342 244) rotate(-38) scale(-.72 .72)' : 'translate(328 254) scale(-1 1)'}"><g class="bat">${aile()}</g></g>`}
${oeil(k + 'g', 118, 164, -4, 13, -4)}${oeil(k + 'd', 282, 158, -17, -9, -4)}
${compact ? '' : `<path class="sourcil" d="M232 96L322 80" stroke="${N}" stroke-width="13"/>`}
<g class="bec"><ellipse class="m-bas" cx="200" cy="250" rx="60" ry="30" fill="${N}"/><ellipse class="m-in" cx="200" cy="250" rx="50" ry="20" fill="#8A0A2C"/><g clip-path="url(#${k}m)"><ellipse class="langue" cx="200" cy="290" rx="33" ry="30" fill="#FF9DB8"/><path class="langue-l" d="M200 270v30" stroke="#8A0A2C" stroke-width="5"/></g>
<path d="M138 212C140 166 164 138 200 138S260 166 262 212C262 248 226 256 214 316 208 334 198 334 194 316 184 258 138 248 138 212Z" fill="${N}"/><path d="M154 206C156 174 172 156 196 154 178 172 172 192 172 224 160 220 154 214 154 206Z" fill="#6E6480"/><path d="M182 170l8 8M218 170l-8 8" stroke="#6E6480" stroke-width="6"/></g>
<g ${bas}>${patte(154)}${patte(246)}</g></svg>`);
  }
  function bec(el, o) {
    if (!el) return; o = Math.max(0, Math.min(1, o));
    const cy = 248 + o * 36, ry = 18 + o * 58;
    el.querySelectorAll('.m-in').forEach(e => { e.setAttribute('cy', cy); e.setAttribute('ry', ry); });
    const b = el.querySelector('.m-bas'); b.setAttribute('cy', cy + 2 + o * 4); b.setAttribute('ry', ry + 10 + o * 3);
    el.querySelector('.langue').setAttribute('cy', cy + ry * .75); el.querySelector('.langue-l').setAttribute('transform', `translate(0 ${cy + ry * .75 - 290})`);
  }
  const yeux = (el, x, y) => el && el.querySelectorAll('.pupille').forEach(p => p.setAttribute('transform', `translate(${x} ${y})`));
  const poser = racine => (racine || document).querySelectorAll('svg.coco').forEach(e => bec(e, +e.dataset.o));
  // Un pigeon, spectateur blasé du fil d'en face.
  const pigeon = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s} ${Math.abs(s)})"><path d="M-6 0C-34-4-42-34-28-56-24-66-24-74-18-82-10-94 12-92 14-76L28-70 14-66C18-50 30-40 26-22 24-8 14 0 4 0L-10 26-22 24Z" fill="var(--pig,#17101F)"/><circle cx="3" cy="-78" r="4.5" fill="#FF2F6D"/></g>`;
  return { svg, bec, yeux, poser, pigeon };
})();
