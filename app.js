/**
 * app.js — Main Application Controller
 * Wires together car.js, ai-stylist.js, garage-bg.js and all UI events
 */

// ── Color name map ────────────────────────────────────────────────────────────
const COLOR_NAMES = {
    '#e53e3e': 'Racing Red',
    '#2d3748': 'Midnight Black',
    '#f6f6f6': 'Pearl White',
    '#3182ce': 'Ocean Blue',
    '#d4a017': 'Gold Rush',
    '#38a169': 'Forest Green',
    '#805ad5': 'Ultraviolet',
    '#ed8936': 'Sunset Orange',
};

const RIM_NAMES = {
    '#1a1a1a': 'Gloss Black',
    '#c0c0c0': 'Silver',
    '#d4a017': 'Gold',
    '#b22222': 'Red Sport',
    '#3182ce': 'Blue Sport',
    'match': 'Body Match',
};

const WHEEL_LABELS = {
    stock: 'Stock',
    sport: 'Sport',
    chrome: 'Chrome',
    offroad: 'Off-Road',
};

const MODEL_LABELS = {
    sedan: 'Sedan',
    suv: 'SUV',
    sports: 'Sports',
};

// ── State ─────────────────────────────────────────────────────────────────────
let currentColorName = 'Racing Red';
let currentRimName = 'Gloss Black';
let isGenerating = false;

// ── DOM shortcuts ─────────────────────────────────────────────────────────────
const $ = id => document.getElementById(id);

// ── Init ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    runLoader();
});

function runLoader() {
    const bar = $('loaderBar');
    const textEl = $('loaderText');
    const screen = $('loadingScreen');

    const steps = [
        [15, 'Loading car models…'],
        [40, 'Initializing AI engine…'],
        [65, 'Rendering garage environment…'],
        [85, 'Calibrating visual systems…'],
        [100, 'Welcome to AutoVision AI'],
    ];

    let i = 0;
    const advance = () => {
        if (i >= steps.length) {
            setTimeout(() => {
                screen.classList.add('fade-out');
                setTimeout(() => {
                    screen.style.display = 'none';
                    bootstrap();
                }, 850);
            }, 400);
            return;
        }
        const [pct, msg] = steps[i++];
        bar.style.width = pct + '%';
        textEl.textContent = msg;
        setTimeout(advance, 420 + Math.random() * 160);
    };
    advance();
}

function bootstrap() {
    GARAGE_BG.init();
    CAR.init();
    bindControls();
}

// ── Controls ───────────────────────────────────────────────────────────────────
function bindControls() {
    // Model buttons
    document.querySelectorAll('.model-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.model-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const model = btn.dataset.model;
            CAR.setModel(model);
            updateInfo('model', MODEL_LABELS[model]);
            showToast(`Model: ${MODEL_LABELS[model]}`, '🚗');
            $('carModelLabel').textContent = MODEL_LABELS[model];
        });
    });

    // Color swatches
    document.querySelectorAll('.color-swatch').forEach(swatch => {
        swatch.addEventListener('click', () => {
            document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');
            const color = swatch.dataset.color;
            applyBodyColor(color, COLOR_NAMES[color] || 'Custom');
        });
    });

    // Custom color picker
    const customInput = $('customColor');
    const customHex = $('customColorHex');
    customInput.addEventListener('input', () => {
        const color = customInput.value;
        customHex.textContent = color;
        document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
        applyBodyColor(color, 'Custom');
    });

    // Wheel buttons
    document.querySelectorAll('.wheel-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.wheel-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const style = btn.dataset.wheel;
            CAR.setWheelStyle(style);
            updateInfo('wheels', WHEEL_LABELS[style]);
            showToast(`Wheels: ${WHEEL_LABELS[style]}`, '⚙️');
        });
    });

    // Rim buttons
    document.querySelectorAll('.rim-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.rim-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const rim = btn.dataset.rim;
            const label = RIM_NAMES[rim] || 'Rim';
            currentRimName = label;
            CAR.setRimColor(rim);
            updateInfo('rim', label);
            showToast(`Rim: ${label}`, '✨');
        });
    });

    // AI theme chips
    document.querySelectorAll('.chip').forEach(chip => {
        chip.addEventListener('click', () => {
            document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            $('themeInput').value = chip.dataset.theme;
        });
    });

    // Generate button
    $('generateBtn').addEventListener('click', handleGenerate);
    $('themeInput').addEventListener('keydown', e => {
        if (e.key === 'Enter') handleGenerate();
    });
}

function applyBodyColor(color, name) {
    currentColorName = name;
    CAR.setBodyColor(color);
    updateInfo('color', name);
    showToast(`Paint: ${name}`, '🎨');
    $('carColorLabel').textContent = name;
    // Sync rim-match button
    document.querySelector('.rim-body-match').style.background = color;
    if (CAR.currentRimColor === CAR.currentBodyColor) {
        CAR.setRimColor('match');
    }
}

// ── AI Generate ───────────────────────────────────────────────────────────────
async function handleGenerate() {
    if (isGenerating) return;

    const input = $('themeInput').value.trim();
    if (!input) {
        shakeElement($('themeInput'));
        return;
    }

    isGenerating = true;
    $('generateBtn').disabled = true;
    $('generateBtnText').textContent = 'Thinking…';

    // Show thinking, hide others
    $('aiPlaceholder').classList.add('hidden');
    $('suggestionsArea').classList.add('hidden');
    $('aiThinking').classList.remove('hidden');

    try {
        const suggestions = await AI_STYLIST.generateSuggestions(input);
        renderSuggestions(suggestions, input);
    } catch (err) {
        console.error('AI error', err);
        showToast('AI error, try again', '⚠️');
        $('aiPlaceholder').classList.remove('hidden');
    } finally {
        $('aiThinking').classList.add('hidden');
        isGenerating = false;
        $('generateBtn').disabled = false;
        $('generateBtnText').textContent = 'Generate';
    }
}

function renderSuggestions(suggestions, theme) {
    const container = $('suggestionCards');
    container.innerHTML = '';

    $('suggestionsTitle').textContent = `"${theme}" Styles`;
    $('suggestionsCount').textContent = `${suggestions.length} results`;

    suggestions.forEach((cfg, idx) => {
        const card = document.createElement('div');
        card.className = 'suggestion-card';
        card.style.animationDelay = `${idx * 0.1}s`;
        card.innerHTML = `
      <div class="card-top">
        <span class="card-name">${cfg.name}</span>
        <span class="card-badge">${MODEL_LABELS[cfg.model] || 'Sedan'}</span>
      </div>
      <div class="card-swatches">
        <div class="card-swatch" style="background:${cfg.bodyColor};" title="Body: ${cfg.bodyColor}"></div>
        <div class="card-swatch" style="background:${cfg.rimColor};" title="Rim: ${cfg.rimColor}"></div>
        <div class="card-swatch" style="background:${cfg.accentColor};" title="Accent: ${cfg.accentColor}"></div>
      </div>
      <p class="card-desc">${cfg.desc}</p>
      <div class="card-specs">
        ${cfg.tags.map(t => `<span class="card-spec">${t}</span>`).join('')}
        <span class="card-spec">⚙ ${WHEEL_LABELS[cfg.wheelStyle]}</span>
      </div>
    `;
        card.addEventListener('click', () => applyAISuggestion(cfg, card));
        container.appendChild(card);
    });

    $('suggestionsArea').classList.remove('hidden');
    showToast(`${suggestions.length} AI builds generated!`, '✦');
}

function applyAISuggestion(cfg, cardEl) {
    // Sync all UI controls
    syncModelBtns(cfg.model);
    syncColorSwatches(cfg.bodyColor);
    syncWheelBtns(cfg.wheelStyle);

    // Apply to car
    CAR.applyConfig(cfg);

    // Update all labels & info bar
    const modelName = MODEL_LABELS[cfg.model] || 'Sedan';
    const colorName = COLOR_NAMES[cfg.bodyColor] || cfg.name;
    currentColorName = colorName;
    $('carModelLabel').textContent = modelName;
    $('carColorLabel').textContent = colorName;

    updateInfo('model', modelName);
    updateInfo('color', colorName);
    updateInfo('wheels', WHEEL_LABELS[cfg.wheelStyle] || 'Sport');
    updateInfo('rim', 'Custom');

    // Mark card as applied
    document.querySelectorAll('.suggestion-card').forEach(c => c.classList.remove('applied'));
    cardEl.classList.add('applied');

    showToast(`Applied: ${cfg.name}`, '✦');
}

function syncModelBtns(model) {
    document.querySelectorAll('.model-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.model === model);
    });
}

function syncColorSwatches(color) {
    let matched = false;
    document.querySelectorAll('.color-swatch').forEach(s => {
        const match = s.dataset.color === color;
        s.classList.toggle('active', match);
        if (match) matched = true;
    });
    if (!matched) {
        // Custom color
        document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
        $('customColor').value = color;
        $('customColorHex').textContent = color;
    }
}

function syncWheelBtns(style) {
    document.querySelectorAll('.wheel-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.wheel === style);
    });
}

// ── Info Bar ───────────────────────────────────────────────────────────────────
function updateInfo(key, val) {
    const map = { model: 'infoModel', color: 'infoColor', wheels: 'infoWheels', rim: 'infoRim' };
    const el = $(map[key]);
    if (el) el.textContent = val;
}

// ── Toast ─────────────────────────────────────────────────────────────────────
let toastTimer = null;
function showToast(msg, icon = '✓') {
    const toast = $('feedbackToast');
    $('toastMsg').textContent = msg;
    $('toastIcon').textContent = icon;
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), 2200);
}

// ── Shake ──────────────────────────────────────────────────────────────────────
function shakeElement(el) {
    el.style.animation = 'none';
    el.style.borderColor = '#ef4444';
    setTimeout(() => {
        el.style.animation = '';
        el.style.borderColor = '';
    }, 600);
}
