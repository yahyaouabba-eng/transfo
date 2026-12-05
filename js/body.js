/* Mannequin anatomique (dessin SVG original), vues face et dos. Chaque muscle porte data-m="clé". */
window.TF_BODY = (function () {
  const STROKE = 'stroke="#7E848D" stroke-width=".8"';
  const FRONT = {
    trapeze: ['M96 62 Q80 70 66 80 L90 83Z'],
    epaules: ['M66 80 Q50 82 46 100 Q45 116 51 124 L61 108 Q69 93 79 84Z'],
    pecs: ['M98 84 L80 84 Q67 92 62 108 Q70 125 98 125Z'],
    biceps: ['M51 125 Q45 142 47 168 L58 168 Q62 146 61 124Z'],
    triceps: ['M47 126 Q38 146 42 168 L47 168 Q45 146 51 125Z'],
    avantbras: ['M44 171 Q34 197 36 226 L46 228 Q55 200 58 171Z'],
    obliques: ['M62 112 Q60 142 66 172 L82 180 L82 128 Q70 126 62 112Z'],
    abdos: ['M84 128 h14 v16 h-14z', 'M84 147 h14 v16 h-14z', 'M84 166 h14 v15 h-14z', 'M84 184 L98 184 L98 214 Q90 210 85 200Z'],
    quads: ['M66 178 Q56 214 62 262 Q68 287 78 293 L88 292 Q94 262 97 232 Q99 220 97 212 L84 202 Q74 192 66 178Z'],
    _tibia: ['M71 307 Q62 332 67 362 Q70 378 73 383 L84 383 Q86 350 89 330 Q90 316 88 309Z']
  };
  const BACK = {
    trapeze: ['M98 58 L86 70 L64 82 L80 98 L98 134Z'],
    epaules: ['M64 82 Q50 82 46 100 Q45 116 51 124 L61 108 Q66 94 72 88Z'],
    triceps: ['M51 125 Q43 144 46 168 L58 168 Q62 146 61 124Z'],
    avantbras: ['M44 171 Q34 197 36 226 L46 228 Q55 200 58 171Z'],
    dorsaux: ['M64 98 Q58 132 70 166 L96 174 L98 136 L80 100Z'],
    lombaires: ['M86 168 L98 168 L98 192 L88 190Z'],
    fessiers: ['M66 186 Q57 206 65 228 Q84 240 98 230 L98 194 L84 192Z'],
    ischios: ['M64 234 Q60 264 68 290 L80 294 L92 292 Q97 264 96 238 Q82 242 64 234Z'],
    mollets: ['M71 307 Q57 330 65 360 Q70 378 73 383 L84 383 Q88 352 91 330 Q92 316 88 309Z']
  };
  const LINES_F = 'M96 90 L70 98 M96 100 L66 108 M96 112 L68 118 M64 88 L54 112 M70 88 L58 118 M74 200 L70 270 M84 212 L80 282 M90 230 L88 286 M66 130 L80 140 M66 146 L80 156 M67 160 L80 170';
  const LINES_B = 'M96 110 L74 104 M96 126 L70 120 M96 146 L70 140 M72 196 L94 206 M70 212 L94 220 M70 250 L74 286 M82 246 L84 290';

  function fixed(back) {
    return '<ellipse cx="100" cy="38" rx="18" ry="23" fill="url(#mu)" ' + STROKE + '/>' +
      (back ? '' : '<path d="M92 58 L88 77 L97 81 L99 60Z" fill="url(#mu)" ' + STROKE + '/>') +
      '<ellipse cx="40" cy="241" rx="7" ry="12" fill="url(#mu)" ' + STROKE + '/>' +
      '<ellipse cx="80" cy="300" rx="9" ry="9" fill="url(#mu)" ' + STROKE + '/>' +
      '<path d="M70 383 L84 383 L86 397 Q74 401 65 397Z" fill="url(#mu)" ' + STROKE + '/>';
  }

  function half(map, lines, back, sel) {
    let out = fixed(back);
    Object.keys(map).forEach(function (k) {
      const isMuscle = k[0] !== '_';
      const fill = isMuscle && k === sel ? 'url(#rd)' : 'url(#mu)';
      map[k].forEach(function (d) {
        out += '<path d="' + d + '" fill="' + fill + '" ' + STROKE + (isMuscle ? ' data-m="' + k + '" class="mz"' : '') + '/>';
      });
    });
    out += '<path d="' + lines + '" stroke="#7E848D" stroke-width=".6" opacity=".5" fill="none" pointer-events="none"/>';
    return out;
  }

  function svg(view, sel) {
    const back = view === 'back';
    const map = back ? BACK : FRONT;
    const lines = back ? LINES_B : LINES_F;
    const h = half(map, lines, back, sel);
    return '<svg class="body-svg" viewBox="0 0 200 410" role="img" aria-label="Mannequin anatomique, vue ' + (back ? 'dos' : 'face') + '">' +
      '<defs><radialGradient id="mu" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#D3D6DB"/><stop offset="1" stop-color="#9097A1"/></radialGradient>' +
      '<radialGradient id="rd" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#FF8A7A"/><stop offset=".55" stop-color="#E8352A"/><stop offset="1" stop-color="#9E1C14"/></radialGradient>' +
      '<radialGradient id="glow" cx=".5" cy=".45" r=".5"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".10"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="100" cy="200" rx="100" ry="200" fill="url(#glow)" pointer-events="none"/><ellipse cx="100" cy="402" rx="56" ry="5" fill="#000" opacity=".7"/>' +
      '<path d="M64 80 L136 80 L140 172 L124 214 L76 214 L60 172Z" fill="#7A808A"/><path d="M88 56 L112 56 L114 84 L86 84Z" fill="#7A808A"/>' +
      '<g>' + h + '</g><g transform="translate(200 0) scale(-1 1)">' + h + '</g></svg>';
  }

  return { svg: svg, FRONT_KEYS: Object.keys(FRONT).filter(function (k) { return k[0] !== '_'; }), BACK_KEYS: Object.keys(BACK) };
})();
