/**
 * car.js — SVG Car Renderer
 * Handles all 3 car models, color application, and wheel style switching
 */

const CAR = {
  currentModel: 'sedan',
  currentBodyColor: '#e53e3e',
  currentRimColor: '#1a1a1a',
  currentWheelStyle: 'stock',

  // ── SVG templates for each model ──────────────────────────────────────────────
  models: {

    sedan: (body, rim, wheels) => `
      <!-- Shadow -->
      <ellipse cx="400" cy="355" rx="280" ry="18" fill="rgba(0,0,0,0.35)"/>

      <!-- Body lower -->
      <path d="M 85 280 Q 80 300 95 315 L 705 315 Q 720 300 715 280 Z" fill="${darken(body,0.25)}"/>

      <!-- Body main -->
      <path d="M 100 215 L 120 175 L 200 148 L 290 130 L 510 130 L 610 148 L 680 175 L 700 215 L 715 280 L 85 280 Z"
            fill="${body}" stroke="${darken(body,0.15)}" stroke-width="2"/>

      <!-- Roof -->
      <path d="M 210 175 Q 225 140 270 128 L 530 128 Q 575 140 590 175 Z"
            fill="${darken(body,0.1)}"/>

      <!-- Windshield front -->
      <path d="M 212 173 Q 227 138 272 128 L 380 128 L 380 175 Z"
            fill="rgba(150,210,255,0.22)" stroke="rgba(200,230,255,0.3)" stroke-width="1.5"/>

      <!-- Windshield rear -->
      <path d="M 420 128 L 528 128 Q 573 138 588 173 L 420 175 Z"
            fill="rgba(150,210,255,0.18)" stroke="rgba(200,230,255,0.3)" stroke-width="1.5"/>

      <!-- Side windows -->
      <path d="M 310 175 L 380 128 L 420 128 L 490 175 Z"
            fill="rgba(150,210,255,0.15)" stroke="rgba(200,230,255,0.25)" stroke-width="1"/>

      <!-- Window pillars -->
      <line x1="380" y1="128" x2="380" y2="175" stroke="${darken(body,0.3)}" stroke-width="4"/>
      <line x1="420" y1="128" x2="420" y2="175" stroke="${darken(body,0.3)}" stroke-width="4"/>

      <!-- Door lines -->
      <path d="M 320 175 L 320 278" stroke="${darken(body,0.2)}" stroke-width="2" fill="none"/>
      <path d="M 480 175 L 480 278" stroke="${darken(body,0.2)}" stroke-width="2" fill="none"/>

      <!-- Hood -->
      <path d="M 610 148 L 680 175 L 700 215 L 620 205 Z"
            fill="${lighten(body,0.08)}"/>
      <path d="M 195 148 L 120 175 L 100 215 L 185 205 Z"
            fill="${lighten(body,0.05)}"/>

      <!-- Headlights -->
      <path d="M 685 185 Q 705 190 712 205 L 695 208 Q 688 198 680 195 Z"
            fill="rgba(255,240,180,0.9)"/>
      <ellipse cx="706" cy="200" rx="8" ry="10" fill="rgba(255,245,200,0.95)" opacity="0.9"/>

      <!-- Tail lights -->
      <path d="M 112 185 Q 95 192 90 208 L 105 210 Q 112 200 120 196 Z"
            fill="rgba(220,50,50,0.9)"/>
      <ellipse cx="93" cy="202" rx="7" ry="9" fill="rgba(255,80,80,0.95)" opacity="0.9"/>

      <!-- Grill -->
      <path d="M 680 200 Q 710 212 715 240 L 700 240 Q 695 220 680 210 Z"
            fill="${darken(body,0.5)}"/>
      <rect x="694" y="218" width="22" height="3" rx="1.5" fill="rgba(99,179,255,0.7)"/>
      <rect x="692" y="225" width="24" height="3" rx="1.5" fill="rgba(99,179,255,0.7)"/>
      <rect x="690" y="232" width="26" height="3" rx="1.5" fill="rgba(99,179,255,0.7)"/>

      <!-- Rear bumper details -->
      <rect x="84" y="220" width="20" height="3" rx="1.5" fill="${darken(body,0.4)}"/>
      <ellipse cx="93" cy="232" rx="8" ry="5" fill="rgba(180,180,180,0.5)" stroke="rgba(200,200,200,0.3)" stroke-width="1"/>

      <!-- Door handles -->
      <rect x="280" y="228" width="22" height="6" rx="3" fill="${darken(body,0.3)}"/>
      <rect x="440" y="228" width="22" height="6" rx="3" fill="${darken(body,0.3)}"/>

      <!-- Body line accent -->
      <path d="M 120 240 Q 400 232 680 238" stroke="${lighten(body,0.2)}" stroke-width="1.5" fill="none" opacity="0.5"/>

      ${renderWheels(wheels, rim, 'sedan')}

      <!-- Floor shine -->
      <ellipse cx="400" cy="316" rx="240" ry="5" fill="${lighten(body,0.1)}" opacity="0.08"/>
    `,

    suv: (body, rim, wheels) => `
      <!-- Shadow -->
      <ellipse cx="400" cy="360" rx="290" ry="20" fill="rgba(0,0,0,0.4)"/>

      <!-- Body lower/skirt -->
      <path d="M 75 285 Q 68 310 82 325 L 718 325 Q 732 310 725 285 Z" fill="${darken(body,0.3)}"/>

      <!-- Body main - taller and boxier -->
      <path d="M 90 200 L 100 155 L 180 122 L 260 108 L 540 108 L 620 122 L 700 155 L 710 200 L 725 285 L 75 285 Z"
            fill="${body}" stroke="${darken(body,0.15)}" stroke-width="2"/>

      <!-- Roof (flat) -->
      <rect x="180" y="108" width="440" height="14" rx="4" fill="${darken(body,0.08)}"/>

      <!-- Windshield front (more upright) -->
      <path d="M 200 158 L 220 112 L 380 108 L 380 162 Z"
            fill="rgba(150,210,255,0.22)" stroke="rgba(200,230,255,0.3)" stroke-width="1.5"/>

      <!-- Windshield rear -->
      <path d="M 420 108 L 580 112 L 600 158 L 420 162 Z"
            fill="rgba(150,210,255,0.18)" stroke="rgba(200,230,255,0.3)" stroke-width="1.5"/>

      <!-- Side window row 1 -->
      <path d="M 295 162 L 380 108 L 420 108 L 505 162 Z"
            fill="rgba(150,210,255,0.15)" stroke="rgba(200,230,255,0.25)" stroke-width="1"/>

      <!-- Side window row 2 (rear door) -->
      <path d="M 510 108 L 580 112 L 590 162 L 510 162 Z"
            fill="rgba(150,210,255,0.13)" stroke="rgba(200,230,255,0.25)" stroke-width="1"/>

      <!-- Pillars -->
      <line x1="295" y1="162" x2="295" y2="108" stroke="${darken(body,0.3)}" stroke-width="5"/>
      <line x1="505" y1="162" x2="505" y2="108" stroke="${darken(body,0.3)}" stroke-width="5"/>
      <line x1="592" y1="162" x2="592" y2="108" stroke="${darken(body,0.35)}" stroke-width="6"/>

      <!-- Door lines -->
      <path d="M 295 162 L 295 283" stroke="${darken(body,0.2)}" stroke-width="2" fill="none"/>
      <path d="M 505 162 L 505 283" stroke="${darken(body,0.2)}" stroke-width="2" fill="none"/>

      <!-- Hood -->
      <path d="M 620 122 L 700 155 L 710 200 L 625 192 Z" fill="${lighten(body,0.09)}"/>
      <path d="M 180 122 L 100 155 L 90 200 L 178 192 Z" fill="${lighten(body,0.06)}"/>

      <!-- Roof rack -->
      <rect x="240" y="104" width="320" height="6" rx="3" fill="${darken(body,0.2)}" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
      <rect x="270" y="100" width="8" height="8" rx="2" fill="${darken(body,0.4)}"/>
      <rect x="462" y="100" width="8" height="8" rx="2" fill="${darken(body,0.4)}"/>

      <!-- Headlights (wide) -->
      <path d="M 695 168 Q 718 175 722 200 L 706 202 Q 700 185 692 182 Z" fill="rgba(255,240,180,0.9)"/>
      <rect x="700" y="170" width="18" height="22" rx="4" fill="rgba(255,245,200,0.95)" opacity="0.85"/>

      <!-- Tail lights -->
      <rect x="82" y="168" width="18" height="22" rx="4" fill="rgba(220,50,50,0.9)" opacity="0.9"/>

      <!-- Grill -->
      <path d="M 692 208 Q 720 218 725 252 L 710 252 Q 706 228 694 220 Z" fill="${darken(body,0.5)}"/>
      <rect x="703" y="220" width="22" height="4" rx="2" fill="rgba(99,179,255,0.7)"/>
      <rect x="701" y="229" width="24" height="4" rx="2" fill="rgba(99,179,255,0.7)"/>
      <rect x="699" y="238" width="26" height="4" rx="2" fill="rgba(99,179,255,0.7)"/>

      <!-- Skid plate / underbody -->
      <rect x="80" y="298" width="640" height="12" rx="4" fill="${darken(body,0.35)}"/>

      <!-- Door handles -->
      <rect x="255" y="220" width="22" height="7" rx="3.5" fill="${darken(body,0.3)}"/>
      <rect x="415" y="220" width="22" height="7" rx="3.5" fill="${darken(body,0.3)}"/>

      <!-- Body crease -->
      <path d="M 100 230 Q 400 222 700 228" stroke="${lighten(body,0.2)}" stroke-width="2" fill="none" opacity="0.45"/>

      ${renderWheels(wheels, rim, 'suv')}
    `,

    sports: (body, rim, wheels) => `
      <!-- Shadow -->
      <ellipse cx="400" cy="345" rx="300" ry="15" fill="rgba(0,0,0,0.45)"/>

      <!-- Low slung body -->
      <path d="M 70 268 Q 65 285 78 298 L 722 298 Q 735 285 730 268 Z" fill="${darken(body,0.3)}"/>

      <!-- Main body (very low, aggressive) -->
      <path d="M 95 205 L 130 168 L 210 145 L 320 128 L 480 128 L 590 145 L 660 168 L 705 205 L 730 268 L 70 268 Z"
            fill="${body}" stroke="${darken(body,0.1)}" stroke-width="2"/>

      <!-- Low fastback roof -->
      <path d="M 225 168 Q 250 135 300 124 L 480 122 L 560 138 Q 580 152 590 168 Z"
            fill="${darken(body,0.12)}"/>

      <!-- Windshield (raked) -->
      <path d="M 228 165 Q 258 132 302 122 L 400 120 L 400 168 Z"
            fill="rgba(150,210,255,0.25)" stroke="rgba(200,230,255,0.35)" stroke-width="1.5"/>

      <!-- Rear windshield (fastback) -->
      <path d="M 400 120 L 478 120 L 558 138 L 588 165 L 400 168 Z"
            fill="rgba(130,200,255,0.2)" stroke="rgba(200,230,255,0.3)" stroke-width="1.5"/>

      <!-- Small side window -->
      <path d="M 340 168 L 400 122 L 400 168 Z" fill="rgba(150,210,255,0.12)" stroke="rgba(200,230,255,0.2)" stroke-width="1"/>

      <!-- Hood vents -->
      <rect x="560" y="178" width="55" height="6" rx="3" fill="${darken(body,0.4)}" opacity="0.8"/>
      <rect x="560" y="188" width="55" height="6" rx="3" fill="${darken(body,0.4)}" opacity="0.8"/>
      <rect x="560" y="198" width="55" height="6" rx="3" fill="${darken(body,0.4)}" opacity="0.8"/>

      <!-- Hood scoop -->
      <path d="M 580 155 Q 600 148 640 150 L 645 162 Q 610 158 590 165 Z" fill="${darken(body,0.3)}"/>

      <!-- Door line (single) -->
      <path d="M 340 168 L 560 168" stroke="${darken(body,0.2)}" stroke-width="2"/>
      <path d="M 450 168 L 450 266" stroke="${darken(body,0.2)}" stroke-width="2"/>

      <!-- Headlights (thin, aggressive) -->
      <path d="M 660 175 L 710 190 L 720 210 L 700 212 L 692 195 L 656 185 Z"
            fill="rgba(255,245,190,0.95)"/>
      <path d="M 660 180 L 705 195" stroke="rgba(255,255,255,0.7)" stroke-width="2"/>

      <!-- DRL strip -->
      <line x1="660" y1="174" x2="706" y2="188" stroke="rgba(99,179,255,0.9)" stroke-width="3" stroke-linecap="round"/>

      <!-- Tail -->
      <path d="M 102 175 L 78 192 L 72 212 L 92 214 L 100 197 L 136 185 Z"
            fill="rgba(220,50,50,0.9)"/>
      <line x1="78" y1="174" x2="134" y2="186" stroke="rgba(255,80,80,0.9)" stroke-width="3" stroke-linecap="round"/>

      <!-- Spoiler -->
      <rect x="80" y="158" width="55" height="8" rx="4" fill="${darken(body,0.15)}" stroke="${darken(body,0.3)}" stroke-width="1"/>
      <rect x="80" y="164" width="6" height="20" rx="3" fill="${darken(body,0.25)}"/>
      <rect x="129" y="164" width="6" height="20" rx="3" fill="${darken(body,0.25)}"/>

      <!-- Side skirt -->
      <path d="M 148 268 L 652 268 L 660 280 L 140 280 Z" fill="${darken(body,0.35)}"/>

      <!-- Rear diffuser area -->
      <path d="M 70 268 L 78 298 L 150 298 L 148 268 Z" fill="${darken(body,0.45)}"/>
      <!-- Exhaust pipes -->
      <ellipse cx="98" cy="298" rx="10" ry="5" fill="#333" stroke="#555" stroke-width="1"/>
      <ellipse cx="118" cy="298" rx="10" ry="5" fill="#333" stroke="#555" stroke-width="1"/>

      <!-- Grill (wide low) -->
      <path d="M 700 218 Q 728 228 732 260 L 716 260 Q 714 238 702 230 Z" fill="${darken(body,0.55)}"/>
      <rect x="706" y="225" width="25" height="3" rx="1.5" fill="rgba(99,179,255,0.8)"/>
      <rect x="704" y="232" width="27" height="3" rx="1.5" fill="rgba(99,179,255,0.8)"/>
      <rect x="702" y="239" width="29" height="3" rx="1.5" fill="rgba(99,179,255,0.8)"/>

      <!-- Door handle -->
      <rect x="410" y="218" width="22" height="5" rx="2.5" fill="${darken(body,0.4)}"/>

      <!-- Body color accent line -->
      <path d="M 140 238 Q 400 228 660 234" stroke="${lighten(body,0.3)}" stroke-width="2" fill="none" opacity="0.6"/>

      ${renderWheels(wheels, rim, 'sports')}
    `,
  },

  // ── Wheel positions per model ─────────────────────────────────────────────────
  wheelPositions: {
    sedan:  [{ cx:185, cy:312, r:52 }, { cx:615, cy:312, r:52 }],
    suv:    [{ cx:175, cy:322, r:58 }, { cx:625, cy:322, r:58 }],
    sports: [{ cx:200, cy:295, r:48 }, { cx:600, cy:295, r:48 }],
  },

  // ── Init ──────────────────────────────────────────────────────────────────────
  init() {
    this.render();
  },

  render() {
    const svg = document.getElementById('carSVG');
    const bodyFn = this.models[this.currentModel];
    svg.innerHTML = bodyFn(this.currentBodyColor, this.currentRimColor, this.currentWheelStyle);

    // Update floor reflection color
    const reflection = document.getElementById('floorReflection');
    if (reflection) reflection.style.background = this.currentBodyColor;

    // Update CSS variable
    document.documentElement.style.setProperty('--car-body', this.currentBodyColor);
    document.documentElement.style.setProperty('--car-rim', this.currentRimColor);
  },

  setBodyColor(color) {
    this.currentBodyColor = color;
    this.render();
  },

  setRimColor(color) {
    this.currentRimColor = color === 'match' ? this.currentBodyColor : color;
    this.render();
  },

  setWheelStyle(style) {
    this.currentWheelStyle = style;
    this.render();
  },

  setModel(model) {
    this.currentModel = model;
    this.render();
  },

  applyConfig(cfg) {
    if (cfg.bodyColor) this.currentBodyColor = cfg.bodyColor;
    if (cfg.rimColor)  this.currentRimColor  = cfg.rimColor;
    if (cfg.wheelStyle) this.currentWheelStyle = cfg.wheelStyle;
    if (cfg.model && this.models[cfg.model]) this.currentModel = cfg.model;
    this.render();
  }
};

// ── Wheel Renderer ─────────────────────────────────────────────────────────────
function renderWheels(style, rim, model) {
  const positions = CAR.wheelPositions[model];
  return positions.map(({ cx, cy, r }) => renderWheel(cx, cy, r, style, rim)).join('');
}

function renderWheel(cx, cy, r, style, rim) {
  const outer = r;
  const inner = Math.round(r * 0.28);
  const tire  = `<circle cx="${cx}" cy="${cy}" r="${outer}" fill="#1a1a1a" stroke="#333" stroke-width="2"/>`;

  const styles = {
    stock: () => `
      ${tire}
      <circle cx="${cx}" cy="${cy}" r="${outer - 6}" fill="${rim}" stroke="#444" stroke-width="1"/>
      <circle cx="${cx}" cy="${cy}" r="${inner}" fill="#2a2a2a"/>
      ${spoke(cx, cy, inner+2, outer-7, 0, rim)}
      ${spoke(cx, cy, inner+2, outer-7, 90, rim)}
      ${spoke(cx, cy, inner+2, outer-7, 180, rim)}
      ${spoke(cx, cy, inner+2, outer-7, 270, rim)}
      ${spoke(cx, cy, inner+2, outer-7, 45, rim, 1.5)}
      ${spoke(cx, cy, inner+2, outer-7, 135, rim, 1.5)}
      ${spoke(cx, cy, inner+2, outer-7, 225, rim, 1.5)}
      ${spoke(cx, cy, inner+2, outer-7, 315, rim, 1.5)}
      <circle cx="${cx}" cy="${cy}" r="7" fill="${rim}" stroke="#666" stroke-width="1"/>
    `,
    sport: () => `
      ${tire}
      <circle cx="${cx}" cy="${cy}" r="${outer - 5}" fill="${rim}" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
      ${[0,51.4,102.8,154.3,205.7,257.1,308.5].map(a => turbineSpoke(cx, cy, r, a, rim)).join('')}
      <circle cx="${cx}" cy="${cy}" r="${inner - 2}" fill="#161616" stroke="${rim}" stroke-width="2"/>
      <circle cx="${cx}" cy="${cy}" r="6" fill="${rim}"/>
    `,
    chrome: () => `
      ${tire}
      <circle cx="${cx}" cy="${cy}" r="${outer - 5}" fill="url(#chromeGrad)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
      <defs>
        <radialGradient id="chromeGrad" cx="40%" cy="35%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="40%" stop-color="#c8c8c8"/>
          <stop offset="100%" stop-color="#888"/>
        </radialGradient>
      </defs>
      ${[0,45,90,135,180,225,270,315].map(a => `
        <line x1="${cx + (inner+3)*Math.cos(a*Math.PI/180)}" y1="${cy + (inner+3)*Math.sin(a*Math.PI/180)}"
              x2="${cx + (outer-7)*Math.cos(a*Math.PI/180)}" y2="${cy + (outer-7)*Math.sin(a*Math.PI/180)}"
              stroke="rgba(255,255,255,0.5)" stroke-width="4" stroke-linecap="round"/>
      `).join('')}
      <circle cx="${cx}" cy="${cy}" r="${inner}" fill="#ccc"/>
      <circle cx="${cx}" cy="${cy}" r="8" fill="#888" stroke="#ddd" stroke-width="2"/>
    `,
    offroad: () => `
      <circle cx="${cx}" cy="${cy}" r="${outer + 2}" fill="#222" stroke="#1a1a1a" stroke-width="3"/>
      <circle cx="${cx}" cy="${cy}" r="${outer}" fill="#111" stroke="#333" stroke-width="1.5"/>
      ${[0,30,60,90,120,150,180,210,240,270,300,330].map(a => `
        <rect
          x="${cx - 4}" y="${cy - outer + 1}"
          width="8" height="12" rx="2"
          fill="#333"
          transform="rotate(${a} ${cx} ${cy})"/>
      `).join('')}
      <circle cx="${cx}" cy="${cy}" r="${outer - 10}" fill="${rim}" stroke="#555" stroke-width="1.5"/>
      ${[0,60,120,180,240,300].map(a => spoke(cx, cy, inner+2, outer-12, a, rim, 3)).join('')}
      <circle cx="${cx}" cy="${cy}" r="${inner}" fill="#1a1a1a" stroke="${rim}" stroke-width="2"/>
      <circle cx="${cx}" cy="${cy}" r="8" fill="${rim}" stroke="#666" stroke-width="1"/>
    `,
  };

  return (styles[style] || styles.stock)();
}

function spoke(cx, cy, r1, r2, angle, color, w = 2.5) {
  const rad = angle * Math.PI / 180;
  const x1 = cx + r1 * Math.cos(rad), y1 = cy + r1 * Math.sin(rad);
  const x2 = cx + r2 * Math.cos(rad), y2 = cy + r2 * Math.sin(rad);
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
}

function turbineSpoke(cx, cy, r, angleBase, color) {
  const inner = Math.round(r * 0.3);
  const outer = r - 6;
  const a1 = (angleBase) * Math.PI / 180;
  const a2 = (angleBase + 20) * Math.PI / 180;
  const a3 = (angleBase + 8) * Math.PI / 180;
  const x1 = cx + inner * Math.cos(a1), y1 = cy + inner * Math.sin(a1);
  const x2 = cx + outer * Math.cos(a2), y2 = cy + outer * Math.sin(a2);
  const x3 = cx + outer * Math.cos(a3), y3 = cy + outer * Math.sin(a3);
  const xc = cx + inner * Math.cos(a3), yc = cy + inner * Math.sin(a3);
  return `<path d="M${x1},${y1} Q${xc},${yc} ${x2},${y2} L${x3},${y3} Z" fill="${lighten2(color, 0.08)}" opacity="0.9"/>`;
}

// ── Color Utilities ────────────────────────────────────────────────────────────
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? [parseInt(result[1],16), parseInt(result[2],16), parseInt(result[3],16)] : [128,128,128];
}
function rgbToHex(r, g, b) {
  return '#' + [r,g,b].map(v => Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
}
function darken(hex, amt) {
  const [r,g,b] = hexToRgb(hex);
  return rgbToHex(r*(1-amt), g*(1-amt), b*(1-amt));
}
function lighten(hex, amt) {
  const [r,g,b] = hexToRgb(hex);
  return rgbToHex(r+(255-r)*amt, g+(255-g)*amt, b+(255-b)*amt);
}
function lighten2(hex, amt) { return lighten(hex, amt); }
