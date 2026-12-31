// Grid-based glyph engine. Pure JS, no dependencies. Works in browser and Node.
(function (root) {
  const GLYPHS = {
    A: 'v2b v3a v3b h2:1-4 dU/ sLL/ sRL\\',
    B: 'v0b v3a v3b h1:0-2 h2:0-5 h3:3-4 dU/ dL\\+ sRL/',
    C: 'v0b h0:3-5 h1:0-2 h3:1-2 dU/ dL/ sLL\\',
    D: 'v0b v5b h0:3-4 h1:0-2 h3:1-4 dU/ sLL\\ sRU\\ sRL/',
    E: 'v0b h0:3-5 h1:0-2 h2:0-3 h3:1-2 dU/ dL/< sLL\\',
    F: 'v2b v2c h0:3-5 h3:0-2 dU/ dL/',
    G: 'v0b h0:3-5 h1:0-2 h2:2-5 h3:1-2 dU/ dL/ sLL\\',
    H: 'v2b v3a v3b h2:1-4 sLL/ sRL\\',
    I: 'v2b v2c h0:3-5 h3:0-5 dU/',
    J: 'v5b h0:0-2 h1:3-5 h3:3-4 dU\\+ dL\\+ sLU\\ sRL/',
    K: 'v2b h2:1-2 h3:3-5 dU/ dL\\+ sLL/',
    L: 'v0a v0b h2:3-5 h3:1-2 dL/ sLL\\',
    M: 'v0b v3b v3c v4b h0:1-2 h1:3-4 dU\\+ sLU/ sLL\\ sRL\\',
    N: 'v0b v4b h0:1-2 h1:3-4 dU\\+ sLU/ sLL\\ sRL\\',
    O: 'v0b v5b h0:3-4 h1:0-2 h2:3-5 h3:1-2 dU/ dL/ sLL\\ sRU\\',
    P: 'v0c v2b v5b h0:3-4 h2:0-2 h3:3-4 dU/ dL\\+ sRU\\ sRL/',
    Q: 'v0b v5b h0:1-4 h2:3-5 h3:1-2 dL/ dL\\+ sLU/ sLL\\ sRU\\',
    R: 'v2a v2b v3b h2:1-2 h3:3-5 dU\\+ dL/+> dL\\+ sLL/',
    S: 'v0b h0:3-5 h1:0-2 h2:0-3 h3:0-2 dU/ dL/',
    T: 'v2b v2c h0:0-5 dU/',
    U: 'v0b v5b h1:0-2 h3:1-4 dU/ sLL\\ sRU\\ sRL/',
    V: 'v0b v4b h0:3-5 h2:3-4 h3:1-2 dU/ dL/ sLU/ sLL\\ sRU/',
    W: 'v0b v3a v3b v5b h2:3-5 h3:1-2 dL/ sLU/ sLL\\ sRU\\',
    X: 'v2b v3a v3b h3:0-2 h3:3-5 dL/+ dL\\',
    Y: 'v4b h0:3-5 h1:1-2 h2:3-4 dU/ dL/ sLU\\ sRU/',
    Z: 'v5b h0:0-2 h1:3-5 h2:0-5 h3:3-5 dU\\+ dL\\+',
    '0': 'v0b v5b h0:1-2 h1:3-5 h2:0-2 h3:3-4 dU\\+ dL\\+ sLU/ sRL/',
    '1': 'v3a v3b v3c h1:1-2 h3:1-4 dU/',
    '2': 'v5b h0:0-2 h1:3-5 h2:3-5 h3:0-5 dU\\+ dL/',
    '3': 'v5b h0:3-4 h3:1-4 dU/ dL\\+ sLL\\ sRU\\ sRL/',
    '4': 'v0b v5b h2:3-5 h3:1-2 dL/ sLU/ sLL\\ sRL/',
    '5': 'v0b h0:3-5 h1:0-2 h2:0-5 h3:0-2 dU/ dL/',
    '6': 'v0b h0:3-5 h1:0-2 h2:0-4 h3:3-5 dU/ dL\\+ sRL\\',
    '7': 'v5b h0:0-4 dU\\+ sRU\\ sRL/',
    '8': 'v0b v5b h0:3-4 h1:0-2 h2:0-5 h3:1-2 dU/ dL/ sLL\\ sRU\\',
    '9': 'v1b v5b h0:0-2 h1:3-5 h2:1-5 h3:0-2 dU\\+ dL/ sLU\\',
    '.': 'v0c prop',
    ',': 'sLL/ prop',
    ':': 'v0a v0c prop',
    ';': 'v0a sLL/ prop',
    "'": 'sLU/ prop',
    '"': 'sLU/=r prop',
    '‘': 'sLU\\ prop',
    '’': 'sLU/ prop',
    '“': 'sLU\\=r prop',
    '”': 'sLU/=r prop',
    '(': 'v0b sLU/ sLL\\ prop',
    ')': 'v1b sLU\\ sLL/ prop',
    '<': 'v2b h0:3-4 h3:3-4 dU/ dL\\+ prop',
    '>': 'v3b h0:1-2 h3:1-2 dU\\+ dL/ prop',
    '-': 'h2:0-3 prop',
    '–': 'h2:0-4 prop',
    '—': 'h2:0-5 prop',
    '_': 'h3:0-5 prop',
    '/': 'dL/ prop',
    '\\': 'dL\\+ prop',
    ' ': 'space',
    '!': 'v0a v0b h3:0-0 prop',
    '?': 'h0:1-4 sLU/ sRU\\ h1:2-5 v2b h3:2-2 prop',
    '¡': 'h0:0-0 v0b v0c prop',
    '¿': 'h0:3-3 v3b h2:0-3 sLL\\ h3:1-4 sRL/ prop',
    '&': 'v2a v0b sLU/ h0:1-2 h1:0-2 dL\\+ h2:0-2 sLL\\ h3:1-2 dL/ h2:3-5',
    '@': 'v0b v5b v2b v3b h0:1-4 h1:2-3 h2:2-5 h3:1-4 sLU/ sLL\\ sRU\\',
    '#': 'v1a v1b v1c v4a v4b v4c h1:0-5 h2:0-5',
    '%': 'v0a v1a h0:0-1 h1:0-1 dL/ v4c v5c h2:4-5 h3:4-5',
    '*': 'dU/+ dU\\ prop',
    '+': 'v1a v1b v1c h2:0-2 prop',
    '=': 'h1:0-3 h2:0-3 prop',
    '$': 'v0b h0:3-5 h1:0-2 h2:0-3 h3:0-2 dU/ dL/ v2a v3c',
    '€': 'v0b h0:3-5 h1:0-3 h2:0-3 h3:1-2 dU/ dL/ sLL\\',
    '£': 'v1b h0:3-5 dU/ h1:1-2 h2:0-3 sLL/ h3:0-5',
    '[': 'v0a v0b v0c h0:0-1 h3:0-1 prop',
    ']': 'v5a v5b v5c h0:4-5 h3:4-5 prop',
    '{': 'v1a v1c v0b h0:1-2 h3:1-2 h1:0-1 h2:0-1 prop',
    '}': 'v4a v4c v5b h0:3-4 h3:3-4 h1:4-5 h2:4-5 prop',
    '|': 'v0a v0b v0c prop',
    '…': 'v0c=rr prop', // the full stop on a triple grid
    '·': 'v0b prop',
    '•': 'v0b v1b h1:0-1 h2:0-1 prop',
    '«': 'v0b=r sLU/=r sLL\\=r prop',
    '»': 'v1b=r sLU\\=r sLL/=r prop',
    '^': 'sLU/ h0:1-4 sRU\\ prop',
    '~': 'h1:0-2 dU/ h0:3-5 prop',
    '°': 'v0a v1a h0:0-1 h1:0-1 prop',
    '×': 'dL/+ dL\\ prop',
    // accents: marks drawn on the grid pushed up (or down) one zone plus the gap, and letters built as letter + mark
    '´': 'dU/ above prop', '`': 'dU\\+ above prop', 'ˆ': 'sLU/ h0:1-4 sRU\\ above prop', '˜': 'h1:0-2 dU/ h0:3-5 above prop',
    '¨': 'h0:2-2 h0:3-3 above prop', '˚': 'h0:2-3 above prop', '¸': 'h3:1-2 dL/ below prop',
    // accented letters: the letter plus a mark, each mark one editable glyph on the grid nudged up by a doubled line's
    // step, so changing a mark changes every letter that uses it
    'À': '@A @`', 'Á': '@A @´', 'Â': '@A @ˆ', 'Ã': '@A @˜', 'Ä': '@A @¨', 'Å': '@A @˚', 'Ç': '@C @¸', 'Ć': '@C @´',
    'È': '@E @`', 'É': '@E @´', 'Ê': '@E @ˆ', 'Ë': '@E @¨', 'Ì': '@I @`', 'Í': '@I @´', 'Î': '@I @ˆ', 'Ï': '@I @¨',
    'Ð': '@D h2:0-2', 'Ñ': '@N @˜', 'Ò': '@O @`', 'Ó': '@O @´', 'Ô': '@O @ˆ', 'Õ': '@O @˜', 'Ö': '@O @¨', 'Ø': '@O dU/+ dL/+',
    'Ù': '@U @`', 'Ú': '@U @´', 'Û': '@U @ˆ', 'Ü': '@U @¨', 'Ý': '@Y @´', 'Ÿ': '@Y @¨'
  };
  // what an accented letter is built from: the letter (for spacing and kerning) and the mark
  const MARKS = ['´', '`', 'ˆ', '˜', '¨', '˚', '¸'];
  const baseLetter = k => { const s = GLYPHS[k]; const m = typeof s === 'string' && s.match(/^@(\S+)/); return m && !MARKS.includes(m[1]) ? m[1] : null; };
  const NAMES = { '0': 'zero', '1': 'one', '2': 'two', '3': 'three', '4': 'four', '5': 'five', '6': 'six', '7': 'seven', '8': 'eight', '9': 'nine',
    '.': 'period', ',': 'comma', ':': 'colon', ';': 'semicolon', "'": 'quotesingle', '"': 'quotedbl', '‘': 'quoteleft', '’': 'quoteright',
    '“': 'quotedblleft', '”': 'quotedblright', '(': 'parenleft', ')': 'parenright', '<': 'less', '>': 'greater', '-': 'hyphen',
    '–': 'endash', '—': 'emdash', '_': 'underscore', '/': 'slash', '\\': 'backslash',
    ' ': 'space', '!': 'exclam', '?': 'question', '¡': 'exclamdown', '¿': 'questiondown', '&': 'ampersand', '@': 'at', '#': 'numbersign',
    '%': 'percent', '*': 'asterisk', '+': 'plus', '=': 'equal', '$': 'dollar', '€': 'euro', '£': 'sterling', '[': 'bracketleft',
    ']': 'bracketright', '{': 'braceleft', '}': 'braceright', '|': 'bar', '…': 'ellipsis', '·': 'periodcentered', '•': 'bullet',
    '«': 'guillemotleft', '»': 'guillemotright', '^': 'asciicircum', '~': 'asciitilde', '°': 'degree', '×': 'multiply',
    '´': 'acute', '`': 'grave', 'ˆ': 'circumflex', '˜': 'tilde', '¨': 'dieresis', '˚': 'ring', '¸': 'cedilla',
    'À': 'Agrave', 'Á': 'Aacute', 'Â': 'Acircumflex', 'Ã': 'Atilde', 'Ä': 'Adieresis', 'Å': 'Aring', 'Ç': 'Ccedilla',
    'È': 'Egrave', 'É': 'Eacute', 'Ê': 'Ecircumflex', 'Ë': 'Edieresis', 'Ì': 'Igrave', 'Í': 'Iacute', 'Î': 'Icircumflex', 'Ï': 'Idieresis',
    'Ð': 'Eth', 'Ñ': 'Ntilde', 'Ò': 'Ograve', 'Ó': 'Oacute', 'Ô': 'Ocircumflex', 'Õ': 'Otilde', 'Ö': 'Odieresis', 'Ø': 'Oslash',
    'Ù': 'Ugrave', 'Ú': 'Uacute', 'Û': 'Ucircumflex', 'Ü': 'Udieresis', 'Ý': 'Yacute', 'Ÿ': 'Ydieresis', 'Ć': 'Cacute' };
  const glyphName = k => NAMES[k] || k;
  // display order (object keys put digits first, so keep an explicit list)
  const ORDER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'.split('').concat(['.', ',', ':', ';', "'", '"', '\u2018', '\u2019', '\u201C', '\u201D', '(', ')', '<', '>', '-', '\u2013', '\u2014', '_', '/', '\\', ' ', '!', '?', '¡', '¿', '&', '@', '#', '%', '*', '+', '=', '$', '€', '£', '[', ']', '{', '}', '|', '…', '·', '•', '«', '»', '^', '~', '°', '×',
    'À', 'Á', 'Â', 'Ã', 'Ä', 'Å', 'Ç', 'È', 'É', 'Ê', 'Ë', 'Ì', 'Í', 'Î', 'Ï', 'Ð', 'Ñ', 'Ò', 'Ó', 'Ô', 'Õ', 'Ö', 'Ø', 'Ù', 'Ú', 'Û', 'Ü', 'Ý', 'Ÿ', 'Ć',
    '´', '`', 'ˆ', '˜', '¨', '˚', '¸']);

  const DEFAULTS = {
    cols: [0, 76, 221, 622, 767, 843],
    zoneU: [0, 197], zoneL: [262, 459],
    V: 9, H: 4, F: 9
  };

  function parseSpec(spec) {
    const el = { stems: {}, stemDbl: {}, bands: [], diags: [], slants: [], prop: false, dup: false, rep: 0, space: false };
    for (let tok of spec.trim().split(/\s+/)) {
      if (!tok) continue;
      // '=r', '=u', '=ru' after a piece: a second line beside it, on the grid moved right, up, or both (double lines);
      // '=rr' (or '=rru') adds a third, on the grid moved right twice (a triple grid, for the ellipsis)
      let dbl = ''; const dm = tok.match(/^(.+)=(rr?u?|u|a|b)$/); if (dm) { tok = dm[1]; dbl = dm[2]; }
      // '=a' (or '=b'): the piece only on the grid nudged up (down) by a horizontal plus the gap, the same small step as
      // a doubled line, so an accent can run as a second line along the letter's top (the acute in Ć doubles C's top stroke)
      if (tok === 'prop') { el.prop = true; continue; }
      if (tok === 'above' || tok === 'below') { el[tok] = true; continue; } // a mark: the whole glyph sits on the grid pushed up (or down)
      if (tok[0] === '@') { (el.includes = el.includes || []).push(tok.slice(1)); continue; } // built from another glyph
      if (tok === 'dup') { el.dup = true; continue; }
      if (tok === 'space') { el.space = true; continue; }
      let m;
      if ((m = tok.match(/^rep(\d)$/))) { el.rep = +m[1]; continue; }
      if ((m = tok.match(/^v(\d)([abc])$/))) { const set = (el.stems[+m[1]] = el.stems[+m[1]] || new Set()), key = m[1] + m[2], had = set.has(m[2]) ? (el.stemDbl[key] || '') : null; set.add(m[2]);
        // the same stem on both grids is the stem doubled up
        if (had !== null && ((had === '' && dbl === 'a') || (had === 'a' && dbl === ''))) el.stemDbl[key] = 'u'; else if (dbl) el.stemDbl[key] = dbl; }
      else if ((m = tok.match(/^h(\d):(\d(?:\.5)?)-(\d(?:\.5)?)(\+?)$/))) el.bands.push({ r: +m[1], a: +m[2], b: +m[3], full: m[4] === '+', dbl }); // '+': an arm free to run to the far right edge // .5 = the gap after a column
      else if ((m = tok.match(/^d([UL])([\/\\])(\+?)([<>]?)$/))) el.diags.push({ z: m[1], dir: m[2], shift: m[3] === '+' /* '+' puts the diagonal on the right-edge set (the second cross) */, part: m[4] === '<' ? 'lo' : m[4] === '>' ? 'hi' : 'full', dbl });
      else if ((m = tok.match(/^s([LR])([UL])([\/\\])$/))) el.slants.push({ side: m[1], z: m[2], dir: m[3], dbl });
      else throw new Error('Bad token ' + tok);
    }
    return el;
  }
  function specToString(el) {
    const t = [];
    const db = x => x ? '=' + x : '';
    for (const c of Object.keys(el.stems).sort()) for (const s of ['a', 'b', 'c']) if (el.stems[c].has(s)) t.push('v' + c + s + db((el.stemDbl || {})[c + s]));
    for (const b of el.bands) t.push(`h${b.r}:${b.a}-${b.b}${b.full ? '+' : ''}${db(b.dbl)}`);
    for (const d of el.diags) t.push('d' + d.z + d.dir + (d.shift ? '+' : '') + (d.part === 'lo' ? '<' : d.part === 'hi' ? '>' : '') + db(d.dbl));
    for (const s of el.slants) t.push('s' + s.side + s.z + s.dir + db(s.dbl));
    if (el.above) t.push('above'); if (el.below) t.push('below');
    for (const k of el.includes || []) t.push('@' + k);
    if (el.dup) t.push('dup');
    if (el.rep) t.push('rep' + el.rep);
    if (el.space) t.push('space');
    if (el.prop) t.push('prop');
    return t.join(' ');
  }

  // ---------- geometry helpers ----------
  const norm = v => { const L = Math.hypot(v[0], v[1]) || 1; return [v[0] / L, v[1] / L]; };
  const lineY = (P, Q, x) => P[1] + (Q[1] - P[1]) * (x - P[0]) / (Q[0] - P[0]);
  function intersect(P, d, Q, e) { // P + t d = Q + u e
    const cr = d[0] * e[1] - d[1] * e[0];
    const t = ((Q[0] - P[0]) * e[1] - (Q[1] - P[1]) * e[0]) / cr;
    return [P[0] + t * d[0], P[1] + t * d[1]];
  }

  // Column footprints. Every column grows to the right. Once a stem would leave less than a band's width (H) of
  // gap before the next column, the two flat gaps (columns 2-3 and 4-5) open up by the same amount instead,
  // so the glyph gets wider, counters keep their gap and the diagonals keep their angle.
  // Column layout for a weight. Every column grows to the right. Past the point where stems would leave less than a
  // band's width (H) of gap, the left flat gap opens up so stems never merge. The right flat gap opens only in glyphs
  // that have stems on both sides of it (M, A and the like), so letters like E, C and S don't grow long arms; at heavy
  // weights letters therefore differ in width. Once the stems either side of the middle (the A's counter) would meet,
  // the middle zone widens too, so the A's counter stays a 4-unit slit and the diagonals start to flatten.
  // how far a doubled line or an accent sits up, beyond the horizontal's own thickness: the plain gap, plus however much
  // taller a heavier diagonal stands, so the pair stays just apart
  function lift(p) { const F = Math.min(p.F, p.V); if (F <= 9) return F; const c = colEdges(p).cols, z = p.zoneU, s = (z[1] - z[0] - p.H) / (c[3] - c[2]); return 9 + (F - 9) * s; }
  // Diagonal weight D, 0 to 100: from the plain diagonal (9 across) to max times the vertical weight, both measured straight
  // across, as the verticals are. Never thinner than the plain one. The horizontals have no say in it
  function diagRun(p, D, max) { const f0 = Math.min(9, p.V); return D ? Math.round(f0 + (Math.max(f0, max * p.V) - f0) * D / 100) : 9; } // whole units: outlines merge cleanly on them
  const VMAX = 800;
  function weightMax(p) { const c0 = p.cols; return VMAX + Math.max(0, (c0[3] - c0[2]) - (DEFAULTS.cols[3] - DEFAULTS.cols[2])); }
  // every glyph now opens the right-hand gap as well as the left, so each letter sits on the same symmetrical grid the
  // editor shows (it used to open only for letters with stems on both sides of it)
  function needsRightGap(el) { return true; }
  function colEdges(p, opts) {
    // G: the narrowest gap two stems may close to (the A's slit). It stays at 4 however thick the horizontals get.
    const { V } = p, H = p.G ?? 4, c0 = p.cols, right = !opts || opts.right !== false;
    const d1 = Math.max(0, V - ((c0[2] - c0[1]) - H));
    const d3 = right ? Math.max(0, V - ((c0[4] - c0[3]) - H)) : 0;
    const dd = Math.max(0, V - ((c0[3] - c0[2]) - H));
    let cols = [c0[0], c0[1], c0[2] + d1, c0[3] + d1 + dd, c0[4] + d1 + d3 + dd, c0[5] + d1 + d3 + dd];
    // p.ext (the variable font's width axis): extra space added on top of the weight's own spacing, so width and weight stay independent
    if (p.ext) cols = cols.map((c, i) => c + p.ext[i]);
    const vr = cols.map(() => V), vl = cols.map(() => 0);
    const T = Math.min((c0[2] - c0[1]) - H, (c0[4] - c0[3]) - H);
    return { cols, L: cols.slice(), R: cols.map(c => c + V), vr, vl, grow: d1 + d3 + dd, d1, d3, dd, T };
  }


  function build(spec, params) {
    const p = Object.assign({}, DEFAULTS, params || {});
    // a diagonal's footprint at a stem is never wider than the stem itself, so below weight 9 it narrows with the stem
    // instead of poking out past it (the diagonals get a touch thinner at those weights, all by the same amount)
    const { V, H } = p, F = Math.min(p.F, V), F0 = Math.min(9, F); // F0: the plain diagonal. Gaps and free ends use it, so they stay put when the diagonals get heavier
    const el0 = typeof spec === 'string' ? parseSpec(spec) : spec;
    const ce = colEdges(p, { right: p.right !== undefined ? p.right : needsRightGap(el0) }), cols = ce.cols, colL = c => ce.L[c], colR = c => ce.R[c];
    const zone = { U: p.zoneU, L: p.zoneL };
    const rowY = r => r === 0 ? [zone.U[0], zone.U[0] + H] : r === 1 ? [zone.U[1] - H, zone.U[1]] : r === 2 ? [zone.L[0], zone.L[0] + H] : [zone.L[1] - H, zone.L[1]];
    const zr = z => z === 'U' ? [0, 1] : [2, 3];
    const el = typeof spec === 'string' ? parseSpec(spec) : spec;
    const shiftAmt = Math.max(0, ce.vr[3] - F);
    const polys = [], caps = [], dbls = []; // dbls[i]: how polygon i is doubled ('', 'r', 'u', 'ru'); caps[i][j]: edge j of polygon i is the end of a stroke: 0 = no, 'T' = always, {c, r} = the grid node it ends at
    const nodesOf = []; // grid nodes each polygon touches

    // ---- diagonals ----
    const diagGeo = el.diags.map(d => {
      const [z0, z1] = zone[d.z]; const s = d.shift ? shiftAmt : 0;
      const xl = cols[2] + s, xr = cols[3] + s;
      let A, B, cl, cr, cut, Lpts, Rpts; // A: upper line [P,Q], B: lower line
      if (d.dir === '/') {
        A = [[xl, z1 - H], [xr, z0]]; B = [[xl + F, z1], [xr + F, z0 + H]];
        cl = [xl + F / 2, z1 - H / 2]; cr = [xr + F / 2, z0 + H / 2]; cut = [F, H];
        Lpts = [[xl, z1 - H], [xl + F, z1]]; Rpts = [[xr, z0], [xr + F, z0 + H]];
      } else {
        A = [[xl + F, z0], [xr + F, z1 - H]]; B = [[xl, z0 + H], [xr, z1]];
        cl = [xl + F / 2, z0 + H / 2]; cr = [xr + F / 2, z1 - H / 2]; cut = [F, -H];
        Lpts = [[xl + F, z0], [xl, z0 + H]]; Rpts = [[xr + F, z1 - H], [xr, z1]];
      }
      const rows = zr(d.z);
      const jl = { c: 2, r: d.dir === '/' ? rows[1] : rows[0] }, jr = { c: 3, r: d.dir === '/' ? rows[0] : rows[1] };
      return { d, A, B, cl, cr, cut, Lpts, Rpts, jl, jr };
    });
    const junctions = [];
    diagGeo.forEach(g => {
      if (g.d.part !== 'hi') junctions.push({ ...g.jl, g });
      if (g.d.part !== 'lo') junctions.push({ ...g.jr, g });
    });
    const diagAt = (c, r) => junctions.find(j => j.c === c && j.r === r);
    const makeDiagPolys = () => diagGeo.forEach(g => {
      const { d, A, B, cl, cr } = g; let { Lpts, Rpts } = g;
      const [z0, z1] = zone[d.z];
      const nl = { c: g.jl.c, r: g.jl.r }, nr = { c: g.jr.c, r: g.jr.r };
      // a free end (nothing else meets it) is cut level, as if it ran into a band
      const xOn = (ln, y) => ln[0][0] + (y - ln[0][1]) * (ln[1][0] - ln[0][0]) / (ln[1][1] - ln[0][1]);
      const level = y => [[xOn(A, y), y], [xOn(B, y), y]];
      const busy = n => nodesOf.some(ns => ns.some(m => m.c === n.c && m.r === n.r)) || junctions.some(j => j.g !== g && j.c === n.c && j.r === n.r);
      if (!p.rawDiag && d.part !== 'hi' && !busy(nl)) Lpts = level(d.dir === '/' ? z1 : z0);
      if (!p.rawDiag && d.part !== 'lo' && !busy(nr)) Rpts = level(d.dir === '/' ? z0 : z1);
      const dl = norm([cr[0] - cl[0], cr[1] - cl[1]]), dr = [-dl[0], -dl[1]];
      dbls.push(d.dbl || '');
      if (d.part === 'full') { polys.push([Lpts[0], Rpts[0], Rpts[1], Lpts[1]]); caps.push([0, nr, 0, nl]); nodesOf.push([{ ...nl, end: 1, dir: dl }, { ...nr, end: 1, dir: dr }]); return; }
      // partial: meet a crossing diagonal in the same zone if there is one, else stop at the midpoint with a level cut
      let t = 0.5, cdir = null;
      const other = diagGeo.find(o => o !== g && o.d.z === d.z && o.d.dir !== d.dir);
      const dvec = [cr[0] - cl[0], cr[1] - cl[1]];
      if (other) {
        const ov = [other.cr[0] - other.cl[0], other.cr[1] - other.cl[1]];
        const X = intersect(cl, dvec, other.cl, ov);
        t = (X[0] - cl[0]) / dvec[0]; cdir = ov;
      }
      const M = [cl[0] + dvec[0] * t, cl[1] + dvec[1] * t];
      let Ac, Bc;
      if (cdir) {
        const aDir = [A[1][0] - A[0][0], A[1][1] - A[0][1]], bDir = [B[1][0] - B[0][0], B[1][1] - B[0][1]];
        Ac = intersect(A[0], aDir, M, cdir); Bc = intersect(B[0], bDir, M, cdir);
      } else [Ac, Bc] = level(Math.round(M[1]));
      // Lpts/Rpts are ordered [onA, onB]
      if (d.part === 'lo') polys.push([Lpts[0], Ac, Bc, Lpts[1]]);
      else polys.push([Ac, Rpts[0], Rpts[1], Bc]);
      if (d.part === 'lo') { caps.push([0, 'T', 0, nl]); nodesOf.push([{ ...nl, end: 1, dir: dl }]); } else { caps.push([0, nr, 0, 'T']); nodesOf.push([{ ...nr, end: 1, dir: dr }]); }
    });

    // ---- slants ----
    const slantNodes = [];
    for (const s of el.slants) {
      const [z0, z1] = zone[s.z]; const rows = zr(s.z);
      const [cA, cB] = s.side === 'L' ? [0, 1] : [4, 5];
      const ct = s.dir === '/' ? cB : cA, cb = s.dir === '/' ? cA : cB;
      const xt = colL(ct), xb = colL(cb);
      const nt = { c: ct, r: rows[0] }, nb = { c: cb, r: rows[1] };
      polys.push([[xt, z0], [xt + V, z0], [xb + V, z1], [xb, z1]]); dbls.push(s.dbl || ''); caps.push([nt, 0, nb, 0]); const sdir = norm([xb - xt, z1 - z0]); nodesOf.push([{ ...nt, end: 1, dir: sdir }, { ...nb, end: 1, dir: [-sdir[0], -sdir[1]] }]);
      const sl = { L: [[xt, z0], [xb, z1]], R: [[xt + V, z0], [xb + V, z1]] };
      slantNodes.push({ c: ct, r: rows[0], sl }, { c: cb, r: rows[1], sl });
    }

    const nSlant = polys.length;
    // ---- stems ----
    const spanY = { a: [zone.U[0], zone.U[1]], b: [zone.U[1] - H, zone.L[0] + H], c: [zone.L[0], zone.L[1]] };
    const spanRows = { a: [0, 1], b: [1, 2], c: [2, 3] };
    const stemNodes = [], trimmed = []; // trimmed: stem ends cut along a diagonal
    for (const key of Object.keys(el.stems)) {
      const c = +key, set = el.stems[key]; const x = colL(c);
      const order = ['a', 'b', 'c'].filter(s => set.has(s));
      // group contiguous spans into runs
      const runs = []; let cur = null; const sd = s => (el.stemDbl || {})[c + s] || '';
      for (const s of ['a', 'b', 'c']) {
        if (set.has(s)) { if (!cur || sd(s) !== sd(cur[0])) { cur = [s]; runs.push(cur); } else cur.push(s); }
        else cur = null;
      }
      for (const run of runs) {
        let ys = spanY[run[0]][0], ye = spanY[run[run.length - 1]][1];
        // where a slant carries on from this stem, stop exactly where the slant starts so nothing pokes out
        if (run[0] === 'b' && slantNodes.some(n => n.c === c && n.r === 1)) ys = zone.U[1];
        if (run[run.length - 1] === 'b' && slantNodes.some(n => n.c === c && n.r === 2)) ye = zone.L[0];
        const runNodes = []; run.forEach(s => spanRows[s].forEach(r => { stemNodes.push({ c, r }); runNodes.push({ c, r }); }));
        const nTop = { c, r: spanRows[run[0]][0] }, nBot = { c, r: spanRows[run[run.length - 1]][1] };
        // Where a diagonal ends on this stem: a stem outside the diagonal's zone reaches up (or down) to meet it; a stem
        // that runs inside the zone grows up the diagonal rather than over it, trimmed along the diagonal's outer edge.
        let topLine = null, botLine = null, topFn = Math.min, botFn = Math.max;
        const first = run[0], last = run[run.length - 1];
        const jt = diagAt(c, spanRows[first][0]), jbm = diagAt(c, spanRows[last][1]);
        if (jt) { topLine = jt.g.A; topFn = first === 'b' ? Math.min : Math.max; if (first !== 'b') trimmed.push({ c, r: spanRows[first][0] }); }
        if (jbm) { botLine = jbm.g.B; botFn = last === 'b' ? Math.max : Math.min; if (last !== 'b') trimmed.push({ c, r: spanRows[last][1] }); }
        const pts = [];
        const edge = (yFlat, line, fn, xa, xb) => { // returns points along x from xa to xb
          if (!line) return [[xa, yFlat], [xb, yFlat]];
          const ya = fn(yFlat, lineY(line[0], line[1], xa)), yb = fn(yFlat, lineY(line[0], line[1], xb));
          const out = [[xa, ya]];
          const la = lineY(line[0], line[1], xa) - yFlat, lb = lineY(line[0], line[1], xb) - yFlat;
          if (la * lb < 0) { const xc = xa + (xb - xa) * la / (la - lb); out.push([xc, yFlat]); }
          out.push([xb, yb]); return out;
        };
        const top = edge(ys, topLine, topFn, x, x + V), bot = edge(ye, botLine, botFn, x + V, x);
        pts.push(...top, ...bot);
        const fl = [];
        for (let i = 0; i < top.length - 1; i++) fl.push(topLine ? 0 : nTop);
        fl.push(0);
        for (let i = 0; i < bot.length - 1; i++) fl.push(botLine ? 0 : nBot);
        fl.push(0);
        const uniq = [...new Set(runNodes.map(n => n.r))].map(r => ({ c, r, end: (r === nTop.r || r === nBot.r) ? 1 : 0, dir: r === nTop.r ? [0, 1] : r === nBot.r ? [0, -1] : null }));
        // A stem never runs across a diagonal it doesn't join: like the F growing up its diagonal, the weight stops at
        // the diagonal's near edge and stays on its own side (the side holding the middle of the stem).
        let P = pts, Fl = fl;
        const ax = x + V / 2, ay = (ys + ye) / 2;
        for (const g of diagGeo) {
          if (g.d.part !== 'full' || (jt && jt.g === g) || (jbm && jbm.g === g)) continue;
          const [z0, z1] = zone[g.d.z]; if (ye <= z0 || ys >= z1) continue;
          const x0 = Math.min(g.A[0][0], g.B[0][0]), x1 = Math.max(g.A[1][0], g.B[1][0]);
          if (x < x0 - 0.5 || x + V > x1 + 0.5) continue; // only where the diagonal runs right across the stem
          // a stem standing at the diagonal's end column only touches its tip: it isn't crossed, so it keeps its length
          if (!g.d.shift && (c === 2 || c === 3)) continue;
          const aA = ay - lineY(g.A[0], g.A[1], ax), aB = ay - lineY(g.B[0], g.B[1], ax);
          let ln, s;
          if (aA < 0) { ln = g.A; s = -1; } else if (aB > 0) { ln = g.B; s = 1; } else continue;
          const val = q => s * (q[1] - lineY(ln[0], ln[1], q[0]));
          if (P.every(q => val(q) >= -1e-9)) continue;
          const out = [], ofl = [];
          for (let i = 0; i < P.length; i++) {
            const p = P[i], q = P[(i + 1) % P.length], f = Fl[i], vp = val(p), vq = val(q);
            const inP = vp >= -1e-9, inQ = vq >= -1e-9;
            if (inP) { out.push(p); ofl.push(f); }
            if (inP !== inQ) {
              const t = vp / (vp - vq), I = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
              out.push(I); ofl.push(inP ? 0 : f);
            }
          }
          P = out; Fl = ofl;
        }
        if (P.length < 3) continue;
        polys.push(P); dbls.push(sd(run[0])); caps.push(Fl); nodesOf.push(uniq);
      }
    }

    const nStem = polys.length;
    // ---- bands ----
    const has = (list, c, r) => list.some(n => n.c === c && n.r === r);
    for (const b of el.bands) {
      const [y0, y1] = rowY(b.r);
      // a band in sections (from the editor): whole numbers are columns, .5 the gap after one; it covers exactly the
      // sections it names, edge to edge, and its ends are plain stops
      if (!(Number.isInteger(b.a) && Number.isInteger(b.b) && b.a < b.b)) {
        const xa = Number.isInteger(b.a) ? colL(b.a) : colR(Math.floor(b.a)), xb = Number.isInteger(b.b) ? colR(b.b) : colL(Math.ceil(b.b));
        if (xb - xa < 0.5) continue;
        const ca = Math.ceil(b.a), cb = Math.floor(b.b), bn = [];
        for (let k = ca; k <= cb; k++) bn.push({ c: k, r: b.r, end: 0, dir: null });
        const endA = Number.isInteger(b.a) && ca < cb, endB = Number.isInteger(b.b) && ca < cb;
        if (endA) Object.assign(bn[0], { end: 1, dir: [1, 0] });
        if (endB) Object.assign(bn[bn.length - 1], { end: 1, dir: [-1, 0] });
        polys.push([[xa, y0], [xb, y0], [xb, y1], [xa, y1]]); dbls.push(b.dbl || '');
        caps.push([0, endB ? { c: cb, r: b.r } : 'T', 0, endA ? { c: ca, r: b.r } : 'T']); nodesOf.push(bn);
        continue;
      }
      // a stem end trimmed along a diagonal doesn't hold the band; the band stops at the diagonal as if no stem were there
      const solid = c => (has(stemNodes, c, b.r) && !has(trimmed, c, b.r)) || has(slantNodes, c, b.r);
      let xa, xb;
      const ja = diagAt(b.a, b.r), jb = diagAt(b.b, b.r);
      if (solid(b.a)) xa = colL(b.a);
      else if (ja) xa = cols[b.a] + (ja.g.d.shift ? shiftAmt : 0);
      else xa = cols[b.a];
      if (solid(b.b)) xb = colR(b.b);
      else if (jb) xb = cols[b.b] + (jb.g.d.shift ? shiftAmt + F : F);
      // an arm that ends at the right edge with nothing there grows with the weight only up to the point where glyphs
      // start to widen (T); past that it keeps its length instead of stretching out
      // ...but never stops short of the right-hand middle column's outer edge, so at heavy weights it still reaches the
      // end of the third block (as far as the A's right stem)
      // ...unless the band starts at the far left edge: a line run right across the glyph ends at the far right edge
      else xb = b.b === 5 ? colR(5) : cols[b.b] + F0; // an arm ending at the right edge runs right to it, at every weight
      // where a band runs into a slant, its end follows the slant's outer edge instead of poking past it
      const xAt = (ln, y) => ln[0][0] + (ln[1][0] - ln[0][0]) * (y - ln[0][1]) / (ln[1][1] - ln[0][1]);
      const sa = slantNodes.find(n => n.c === b.a && n.r === b.r), sb = slantNodes.find(n => n.c === b.b && n.r === b.r);
      const xa0 = sa ? Math.max(xa, xAt(sa.sl.L, y0)) : xa, xa1 = sa ? Math.max(xa, xAt(sa.sl.L, y1)) : xa;
      const xb0 = sb ? Math.min(xb, xAt(sb.sl.R, y0)) : xb, xb1 = sb ? Math.min(xb, xAt(sb.sl.R, y1)) : xb;
      const bn = []; for (let k = b.a; k <= b.b; k++) bn.push({ c: k, r: b.r, end: (k === b.a || k === b.b) ? 1 : 0, dir: k === b.a ? [1, 0] : k === b.b ? [-1, 0] : null });
      polys.push([[xa0, y0], [xb0, y0], [xb1, y1], [xa1, y1]]); dbls.push(b.dbl || ''); caps.push([0, { c: b.b, r: b.r }, 0, { c: b.a, r: b.r }]); nodesOf.push(bn);
    }

    // a space is as wide as the left-hand block of the grid (its first three columns) at this weight
    const width = el.space ? cols[2] + V : Math.max(cols[5] + Math.max(F0, Math.min(V, ce.T)), cols[3] + V);
    const nBand = polys.length;
    makeDiagPolys();
    const nOne = polys.length;
    const kindOf = i => i < nSlant ? 'slant' : i < nStem ? 'stem' : i < nBand ? 'band' : 'diag';
    const baseKinds = polys.map((_, i) => kindOf(i));
    // double lines: a doubled piece gets a copy on the same grid moved right by one stroke plus the gap, and/or up by
    // one horizontal plus the gap, so the pair stays just apart at every weight. Copies meet only other copies.
    const dx = V + F0, dy = H + lift(p);
    for (let i = 0; i < nOne; i++) {
      const d = dbls[i]; if (!d) continue;
      if (d === 'a' || d === 'b') { const sy = d === 'a' ? -dy : dy, sr = d === 'a' ? 100 : 200; // moved, not copied; meets only other moved pieces
        polys[i] = polys[i].map(q => [q[0], q[1] + sy]); caps[i] = caps[i].map(c => (c && c !== 'T') ? { c: c.c, r: c.r + sr } : c); nodesOf[i] = nodesOf[i].map(m => ({ ...m, r: m.r + sr })); continue; }
      const nr = (d.match(/r/g) || []).length, nu = d.includes('u') ? 1 : 0, moves = [];
      for (let my = 0; my <= nu; my++) for (let mx = 0; mx <= nr; mx++) if (mx || my) moves.push([mx, my]);
      for (const [mx, my] of moves) {
        const sc = 100 * mx, sr = 100 * my;
        polys.push(polys[i].map(q => [q[0] + mx * dx, q[1] - my * dy]));
        caps.push(caps[i].map(c => (c && c !== 'T') ? { c: c.c + sc, r: c.r + sr } : c));
        nodesOf.push(nodesOf[i].map(m => ({ ...m, c: m.c + sc, r: m.r + sr })));
        baseKinds.push(baseKinds[i]);
      }
    }
    const nBase = polys.length;
    // 'dup': a second copy of everything, one stroke width plus a 9-unit gap to the right (double quotes)
    if (el.dup) {
      const off = V + F0, n = polys.length;
      for (let i = 0; i < n; i++) {
        polys.push(polys[i].map(q => [q[0] + off, q[1]]));
        caps.push(caps[i].map(c => (c && c !== 'T') ? { c: c.c + 10, r: c.r } : c));
        nodesOf.push(nodesOf[i].map(m => ({ ...m, c: m.c + 10 })));
      }
    }
    // 'repN': N more copies in a row, each one stroke width plus the c0-to-c1 gap further right (the ellipsis)
    if (el.rep) {
      const step = V + (cols[1] - cols[0] - F0), n = polys.length;
      for (let k = 1; k <= el.rep; k++) for (let i = 0; i < n; i++) {
        polys.push(polys[i].map(q => [q[0] + step * k, q[1]]));
        caps.push(caps[i].map(c => (c && c !== 'T') ? { c: c.c + 10 * (k + 1), r: c.r } : c));
        nodesOf.push(nodesOf[i].map(m => ({ ...m, c: m.c + 10 * (k + 1) })));
      }
    }
    // a stroke end only counts as a terminal if no other stroke meets it at that grid node
    const capFlags = caps.map((list, i) => list.map(n => {
      if (!n) return 0; if (n === 'T') return 1;
      return nodesOf.some((ns, j) => j !== i && ns.some(m => m.c === n.c && m.r === n.r)) ? 0 : 1;
    }));
    // what each polygon is (for the block-built variable font): stems and slants carry the weight
    const kinds = polys.map((_, i) => baseKinds[i % nBase]);
    return { polys, caps: capFlags, nodes: nodesOf, width, height: zone.L[1], el, kinds };
  }

  // ---------- polygon union (arrangement method) ----------
  const EPS = 1e-7;
  function inPoly(poly, x, y) {
    let w = 0;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      if (a[1] <= y) { if (b[1] > y && (b[0] - a[0]) * (y - a[1]) - (x - a[0]) * (b[1] - a[1]) > 0) w++; }
      else { if (b[1] <= y && (b[0] - a[0]) * (y - a[1]) - (x - a[0]) * (b[1] - a[1]) < 0) w--; }
    }
    return w !== 0;
  }
  function union(polys, caps) {
    const segs = [];
    polys.forEach((P, pi) => { for (let i = 0; i < P.length; i++) {
      const a = P[i], b = P[(i + 1) % P.length];
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 1e-9) segs.push({ a, b, ts: [0, 1], pi, cap: !!(caps && caps[pi] && caps[pi][i]) });
    } });
    // split points
    for (let i = 0; i < segs.length; i++) for (let j = i + 1; j < segs.length; j++) {
      const s = segs[i], t = segs[j];
      const d = [s.b[0] - s.a[0], s.b[1] - s.a[1]], e = [t.b[0] - t.a[0], t.b[1] - t.a[1]];
      const cr = d[0] * e[1] - d[1] * e[0];
      const ld = Math.hypot(...d), le = Math.hypot(...e);
      if (Math.abs(cr) < 1e-9 * ld * le) {
        // parallel: check collinear
        const off = ((t.a[0] - s.a[0]) * d[1] - (t.a[1] - s.a[1]) * d[0]) / ld;
        if (Math.abs(off) > 1e-6) continue;
        const proj = (P, S, D, L2) => ((P[0] - S[0]) * D[0] + (P[1] - S[1]) * D[1]) / L2;
        for (const P of [t.a, t.b]) { const u = proj(P, s.a, d, ld * ld); if (u > EPS && u < 1 - EPS) s.ts.push(u); }
        for (const P of [s.a, s.b]) { const u = proj(P, t.a, e, le * le); if (u > EPS && u < 1 - EPS) t.ts.push(u); }
        continue;
      }
      const u = ((t.a[0] - s.a[0]) * e[1] - (t.a[1] - s.a[1]) * e[0]) / cr;
      const v = ((t.a[0] - s.a[0]) * d[1] - (t.a[1] - s.a[1]) * d[0]) / cr;
      if (u > -EPS && u < 1 + EPS && v > -EPS && v < 1 + EPS) {
        if (u > EPS && u < 1 - EPS) s.ts.push(u);
        if (v > EPS && v < 1 - EPS) t.ts.push(v);
      }
    }
    const key = P => Math.round(P[0] * 1e5) + ',' + Math.round(P[1] * 1e5);
    const canon = new Map();
    const snap = P => { const k = key(P); if (!canon.has(k)) canon.set(k, P); return canon.get(k); };
    const pieces = new Map();
    for (const s of segs) {
      const ts = [...new Set(s.ts)].sort((x, y) => x - y);
      for (let i = 0; i < ts.length - 1; i++) {
        const P = snap([s.a[0] + (s.b[0] - s.a[0]) * ts[i], s.a[1] + (s.b[1] - s.a[1]) * ts[i]]);
        const Q = snap([s.a[0] + (s.b[0] - s.a[0]) * ts[i + 1], s.a[1] + (s.b[1] - s.a[1]) * ts[i + 1]]);
        if (P === Q) continue;
        const k = [key(P), key(Q)].sort().join('|');
        if (!pieces.has(k)) pieces.set(k, [P, Q, { cap: false, side: false, src: new Set() }]);
        pieces.get(k)[2][s.cap ? 'cap' : 'side'] = true; pieces.get(k)[2].src.add(s.pi);
      }
    }
    const inside = (x, y) => polys.some(P => inPoly(P, x, y));
    const edges = [];
    for (const [P, Q, fl] of pieces.values()) {
      const dx = Q[0] - P[0], dy = Q[1] - P[1], L = Math.hypot(dx, dy);
      const nx = -dy / L, ny = dx / L, mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2, dl = 1e-3;
      const left = inside(mx + nx * dl, my + ny * dl), right = inside(mx - nx * dl, my - ny * dl);
      if (left === right) continue;
      // orient so the filled side is on the right (clockwise on screen, y down)
      const ed = right ? [P, Q] : [Q, P]; ed.cap = fl.cap && !fl.side; ed.src = [...fl.src]; edges.push(ed);
    }
    const out = new Map();
    for (const e of edges) { const k = key(e[0]); if (!out.has(k)) out.set(k, []); out.get(k).push(e); }
    const used = new Set(); const loops = [];
    for (const e0 of edges) {
      if (used.has(e0)) continue;
      const loop = [], lcap = [], lsrc = []; let e = e0; let guard = 0;
      while (e && !used.has(e) && guard++ < 10000) {
        used.add(e); loop.push(e[0]); lcap.push(e.cap); lsrc.push(e.src);
        const cand = (out.get(key(e[1])) || []).filter(f => !used.has(f));
        if (cand.length <= 1) e = cand[0];
        else { // choose the sharpest right turn
          const d0 = Math.atan2(e[1][1] - e[0][1], e[1][0] - e[0][0]);
          let best = null, bestA = Infinity;
          for (const f of cand) { let a = Math.atan2(f[1][1] - f[0][1], f[1][0] - f[0][0]) - d0; while (a <= -Math.PI) a += 2 * Math.PI; while (a > Math.PI) a -= 2 * Math.PI; if (-a < bestA) { bestA = -a; best = f; } }
          e = best;
        }
      }
      loops.push(simplify(loop.map((P, i) => [P[0], P[1], (lcap[i] || lcap[(i - 1 + lcap.length) % lcap.length]) ? 1 : 0, lsrc[(i - 1 + lsrc.length) % lsrc.length], lsrc[i]])));
    }
    return loops.filter(l => l.length >= 3);
  }
  function simplify(loop) {
    let pts = loop.slice(); let changed = true;
    while (changed && pts.length > 3) {
      changed = false;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[(i - 1 + pts.length) % pts.length], b = pts[i], c = pts[(i + 1) % pts.length];
        const cr = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]);
        const L = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1;
        if (Math.abs(cr) / L < 1e-6 && (b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1]) > 0) { pts.splice(i, 1); changed = true; break; }
      }
    }
    return pts;
  }
  const fmt = v => { const r = Math.round(v * 1000) / 1000; return (Object.is(r, -0) ? 0 : r).toString(); };
  function toPath(loops, dx = 0, dy = 0) {
    return loops.map(l => 'M' + l.map(P => fmt(P[0] + dx) + ' ' + fmt(P[1] + dy)).join(' L') + ' Z').join(' ');
  }

  // Rounded outline: rOut for outer (convex) corners, rIn for inner (concave) corners.
  // Each corner's radius shrinks if needed so it never uses more than half of either neighbouring edge.
  // Bends are the shallow turns (opening wider than 135 degrees) where a slant or diagonal runs on into a straight
  // stroke. A radius there makes only a short curve, so bends get their own, larger radii, in two kinds: slant bends,
  // where a slant meets an upright (the middle of a bracket), and diagonal bends, where a diagonal meets a band.
  // bend = { s: { o, i }, d: { o, i } } (outer and inner side of each), or { o, i } / one number for every bend.
  // Slant bends are radii; diagonal bends are depths (see below).
  // Every other corner uses rOut / rIn: a number (every angle alike) or { vs, ac, sq, ob } by the angle the corner
  // opens to: very sharp (under 45 degrees), sharp (45 to 80), square (80 to 100) and open (100 to 135).
  const BEND = 135 * Math.PI / 180, DEG = Math.PI / 180;
  const cornerClass = a => a < 45 * DEG ? 'vs' : a < 80 * DEG ? 'ac' : a <= 100 * DEG ? 'sq' : 'ob';
  const radiusOf = (r, cls) => typeof r === 'number' ? r : (r && r[cls]) || 0;
  const anyR = r => typeof r === 'number' ? r > 0 : !!r && ['vs', 'ac', 'sq', 'ob'].some(k => r[k] > 0);
  const bendRadii = b => { const one = x => typeof x === 'number' ? { o: x, i: x } : { o: (x && x.o) || 0, i: (x && x.i) || 0 };
    return b && typeof b === 'object' && ('s' in b || 'd' in b) ? { s: one(b.s), d: one(b.d), grow: b.grow || 1 } : { s: one(b), d: one(b), grow: 1 }; };
  // How far each corner's curve runs along its two edges (t), worked out the same way for drawing and for fonts.
  // bend.grow (1 or more) makes every corner that many times rounder, except the bends (a diagonal running into a
  // band, a slant into an upright) and the very sharp points: they keep their size, and the corners beside them only grow
  // into the room they leave. Where a diagonal meets an upright (the side of the A, the point of the R) does grow.
  function planLoop(l, rOut, rIn, BR) {
    if (!(BR.grow > 1)) return planLoop0(l, rOut, rIn, BR, 1);
    const n = l.length, was = planLoop0(l, rOut, rIn, BR, 1), cs = planLoop0(l, rOut, rIn, BR, BR.grow);
    cs.forEach((c, i) => { if (c.fixed) { c.T = was[i].T; return; }
      const a = (i - 1 + n) % n, b = (i + 1) % n;
      if (cs[a].fixed) c.T = Math.min(c.T, c.la - was[a].T); if (cs[b].fixed) c.T = Math.min(c.T, c.lb - was[b].T);
      c.T = Math.max(0, c.T); });
    return cs;
  }
  function planLoop0(l, rOut, rIn, BR, grow) {
    const n = l.length, cs = [];
    for (let i = 0; i < n; i++) {
      const a = l[(i - 1 + n) % n], p = l[i], b = l[(i + 1) % n];
      const ux = a[0] - p[0], uy = a[1] - p[1], la = Math.hypot(ux, uy);
      const vx = b[0] - p[0], vy = b[1] - p[1], lb = Math.hypot(vx, vy);
      const cross = (p[0] - a[0]) * (b[1] - p[1]) - (p[1] - a[1]) * (b[0] - p[0]);
      const cosA = Math.max(-1, Math.min(1, (ux * vx + uy * vy) / (la * lb)));
      const alpha = Math.acos(cosA); // the angle the corner opens to
      const isBend = alpha > BEND;
      // a slant bend has an upright edge, a diagonal bend a level one
      const kind = isBend && (Math.abs(ux) < 1e-6 * la || Math.abs(vx) < 1e-6 * lb) ? BR.s : BR.d;
      const cls = cornerClass(alpha);
      let r = p[2] ? 0 : isBend ? (cross < 0 ? kind.o : kind.i) : radiusOf(cross < 0 ? rOut : rIn, cls); // stroke ends stay sharp
      // diagonal bends are set by depth (how far the curve cuts in from the sharp corner) rather than radius, so they
      // look equally soft however flat the bend gets as letters widen and thicken: flatter bends get bigger radii
      if (r && isBend && kind === BR.d) { const k = 1 / Math.sin(alpha / 2) - 1; r = k > 1e-9 ? r / k : 0; }
      const fixed = isBend || cls === 'vs'; if (!fixed) r *= grow;
      let t = (!r || alpha < 1e-6 || Math.PI - alpha < 1e-6) ? 0 : r / Math.tan(alpha / 2);
      // sharp corners need long tangents, so like bends they may use more of an edge; the rest stay within half of each
      const long = isBend || cls === 'vs' || cls === 'ac';
      if (!long) t = Math.min(t, la / 2, lb / 2);
      cs.push({ p, ux, uy, la, vx, vy, lb, alpha, t, isBend: long, convex: cross < 0, fixed });
    }
    // a bend may run along as much of each edge as the corner at the other end leaves free
    for (let i = 0; i < n; i++) {
      const c = cs[i], d = cs[(i + 1) % n];
      if (c.t + d.t > c.lb && (c.isBend || d.isBend)) {
        if (c.isBend && d.isBend) { const k = c.lb / (c.t + d.t); c.tb = c.t * k; d.ta = d.t * k; }
        else if (c.isBend) c.tb = c.lb - d.t; else d.ta = c.lb - c.t;
      }
    }
    for (const c of cs) c.T = Math.max(0, Math.min(c.t, c.ta ?? c.t, c.tb ?? c.t));
    return cs;
  }
  function cornerPlan(loops, rOut = 0, rIn = 0, bend = 0) { const BR = bendRadii(bend); return loops.map(l => planLoop(l, rOut, rIn, BR)); }
  function toPathRounded(loops, dx = 0, dy = 0, rOut = 0, rIn = 0, bend = 0) {
    const BR = bendRadii(bend);
    if (!anyR(rOut) && !anyR(rIn) && !BR.s.o && !BR.s.i && !BR.d.o && !BR.d.i) return toPath(loops, dx, dy);
    const P = (x, y) => fmt(x + dx) + ' ' + fmt(y + dy);
    return loops.map(l => {
      const cs = planLoop(l, rOut, rIn, BR);
      let d = '';
      cs.forEach((c, i) => {
        const t = c.T;
        if (!t) { d += (i === 0 ? 'M' : ' L') + P(c.p[0], c.p[1]); return; }
        const { p, ux, uy, la, vx, vy, lb, alpha } = c, rr = t * Math.tan(alpha / 2);
        const A = [p[0] + ux / la * t, p[1] + uy / la * t], B = [p[0] + vx / lb * t, p[1] + vy / lb * t];
        const h = 4 / 3 * Math.tan((Math.PI - alpha) / 4) * rr;
        const C1 = [A[0] - ux / la * h, A[1] - uy / la * h], C2 = [B[0] - vx / lb * h, B[1] - vy / lb * h];
        d += (i === 0 ? 'M' : ' L') + P(A[0], A[1]) + ' C' + P(C1[0], C1[1]) + ' ' + P(C2[0], C2[1]) + ' ' + P(B[0], B[1]);
      });
      return d + ' Z';
    }).join(' ');
  }
  // Which corner slider governs each corner: O/I (outer/inner) + vs/ac/sq/ob, or So/Si/Do/Di for bends.
  // Stroke ends (always sharp) are left out.
  function cornerKeys(loops) {
    const out = [];
    for (const l of loops) { const n = l.length;
      for (let i = 0; i < n; i++) {
        const a = l[(i - 1 + n) % n], p = l[i], b = l[(i + 1) % n]; if (p[2]) continue;
        const ux = a[0] - p[0], uy = a[1] - p[1], la = Math.hypot(ux, uy), vx = b[0] - p[0], vy = b[1] - p[1], lb = Math.hypot(vx, vy);
        if (la < 1e-6 || lb < 1e-6) continue;
        const cross = (p[0] - a[0]) * (b[1] - p[1]) - (p[1] - a[1]) * (b[0] - p[0]);
        const alpha = Math.acos(Math.max(-1, Math.min(1, (ux * vx + uy * vy) / (la * lb))));
        if (Math.PI - alpha < 1e-3) continue;
        const side = cross < 0 ? 'o' : 'i';
        let key;
        if (alpha > BEND) key = ((Math.abs(ux) < 1e-6 * la || Math.abs(vx) < 1e-6 * lb) ? 'S' : 'D') + side;
        else key = side.toUpperCase() + cornerClass(alpha);
        out.push({ x: p[0], y: p[1], key });
      } }
    return out;
  }
  // ---------- accents ----------
  // A mark (a glyph with 'above' or 'below') is drawn on a third grid: the whole grid pushed up, or down, by one zone
  // plus the gap. Its lower zone then lies on the letter's upper zone and its upper zone sits clear above the cap,
  // the same at every weight. An accented letter is the letter plus the mark ('@A @´'), so editing A or the acute
  // changes every letter built from it.
  let LOOKUP = k => GLYPHS[k];
  function setLookup(fn) { LOOKUP = fn || (k => GLYPHS[k]); }
  // nudged by the same small step as a doubled line: a horizontal plus the gap
  const markShift = p => { const q = Object.assign({}, DEFAULTS, p || {}); return q.H + lift(q); };
  function glyphPath(spec, params, dx = 0, dy = 0) {
    const toks = String(spec || '').trim().split(/\s+/).filter(Boolean);
    const above = toks.includes('above'), below = toks.includes('below');
    if (!above && !below && !toks.some(t => t[0] === '@')) return glyphPath0(spec, params, dx, dy);
    const own = [], marks = [];
    const expand = (ts, depth) => { for (const t of ts) {
      if (t === 'above' || t === 'below') continue;
      if (t[0] !== '@') { own.push(t); continue; }
      const s = LOOKUP(t.slice(1)); if (!s || depth > 4) continue; const st = String(s).trim().split(/\s+/);
      if (st.includes('above') || st.includes('below')) marks.push(st.filter(x => x !== 'prop').join(' ')); else expand(st.filter(x => x !== 'prop'), depth + 1); } };
    expand(toks, 0);
    const g = glyphPath0(own.join(' ') || 'space', params, 0, 0), sy = above ? -markShift(params) : below ? markShift(params) : 0;
    let loops = sy ? g.loops.map(l => l.map(q => [q[0], q[1] + sy, q[2]])) : g.loops.slice();
    for (const m of marks) { const mg = glyphPath(m, Object.assign({}, params || {}, { hook: null }), 0, 0); loops = loops.concat(mg.loops); }
    return Object.assign({}, g, { loops, d: params && params.raw ? '' : toPath(loops, dx, dy), mark: above ? 'above' : below ? 'below' : '' });
  }
  function glyphPath0(spec, params, dx = 0, dy = 0) {
    const g = build(spec, params); if (params && params.hook) params.hook(g);
    // params.raw: hand back the strokes as they are, not merged (each one its own outline)
    if (params && params.raw) { const loops = g.polys.map(P => P.map(q => [q[0], q[1], 0])); let width = g.width, lo = 0;
      for (const l of loops) for (const P of l) width = Math.max(width, P[0]);
      if (g.el.prop && (loops.length || g.inkLo !== undefined)) { lo = Infinity; let hi = -Infinity; for (const l of loops) for (const P of l) { lo = Math.min(lo, P[0]); hi = Math.max(hi, P[0]); } if (g.inkLo !== undefined) lo = g.inkLo; width = hi - lo; for (const l of loops) for (const P of l) P[0] -= lo; }
      return { d: '', loops, width, height: g.height, shift: lo }; }
    const loops = union(g.polys, g.caps);
    // Corner rules: a stroke end with nothing joining it stays sharp. Where two strokes meet at a grid point,
    // the corner rounds if both strokes end there (one flows into the other) and stays sharp if one of them
    // carries on through that point (the other runs into its side), or if they cross away from a grid point.
    // Where three or more strokes end at one point, the two that line up best carry on as one stroke,
    // and any other stroke there lands on its side, so that stroke's corners stay sharp.
    const landers = new Set(), byNode = new Map();
    g.nodes.forEach((ns, p) => ns.forEach(n => { if (!n.end || !n.dir) return; const k = n.c + ',' + n.r; if (!byNode.has(k)) byNode.set(k, []); byNode.get(k).push({ p, dir: n.dir }); }));
    for (const [k, list] of byNode) {
      if (list.length < 3) continue;
      let best = null, bestDot = -0.3;
      for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
        const dot = list[i].dir[0] * list[j].dir[0] + list[i].dir[1] * list[j].dir[1];
        if (dot < bestDot) { bestDot = dot; best = [i, j]; }
      }
      if (best) list.forEach((it, i) => { if (!best.includes(i)) landers.add(it.p + '@' + k); });
    }
    const flows = (p, q) => {
      for (const a of g.nodes[p]) for (const b of g.nodes[q]) if (a.c === b.c && a.r === b.r && a.end && b.end && !landers.has(p + '@' + a.c + ',' + a.r) && !landers.has(q + '@' + b.c + ',' + b.r)) return true;
      return false;
    };
    for (const l of loops) for (const P of l) {
      const si = P[3] || [], so = P[4] || [];
      let sharp = !!P[2];
      if (!sharp && !si.some(i => so.includes(i))) sharp = !si.some(p => so.some(q => flows(p, q)));
      P[2] = sharp ? 1 : 0; P.length = 3;
    }
    // proportional glyphs (punctuation) are as wide as their ink, starting at 0
    let width = g.width, shift = 0;
    // a glyph is at least as wide as its ink (stems on the right edge keep growing with the weight)
    for (const l of loops) for (const P of l) width = Math.max(width, P[0]);
    if (g.el.prop && loops.length) {
      let lo = Infinity, hi = -Infinity;
      for (const l of loops) for (const P of l) { lo = Math.min(lo, P[0]); hi = Math.max(hi, P[0]); }
      shift = lo; width = hi - lo;
      for (const l of loops) for (const P of l) P[0] -= lo;
    }
    return { d: toPath(loops, dx, dy), loops, width, height: g.height, shift };
  }

  function insideLoops(loops, x, y) { let w = 0; for (const P of loops) for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; if (a[1] <= y) { if (b[1] > y && (b[0] - a[0]) * (y - a[1]) - (x - a[0]) * (b[1] - a[1]) > 0) w++; } else { if (b[1] <= y && (b[0] - a[0]) * (y - a[1]) - (x - a[0]) * (b[1] - a[1]) < 0) w--; } } return w !== 0; }
  const api = { diagRun, lift, setLookup, MARKS, baseLetter, cornerPlan, cornerKeys, weightMax, needsRightGap, colEdges, ORDER, glyphName, NAMES, toPathRounded, insideLoops, GLYPHS, DEFAULTS, parseSpec, specToString, build, union, toPath, glyphPath };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.TypeEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
