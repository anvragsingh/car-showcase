/**
 * ai-stylist.js — Generative AI Integration Layer
 *
 * Simulates a GenAI API call that returns 3-5 themed car configurations.
 * The configuration database is curated per theme (Sporty, Luxury, Off-Road, Classic, Futuristic).
 * In production this layer would call Gemini / OpenAI API and parse structured JSON.
 */

const AI_STYLIST = {

    // ── Configuration Database (GenAI Knowledge Base) ──────────────────────────
    // Each entry: { name, bodyColor, accentColor, rimColor, wheelStyle, model, desc, tags }
    configDB: {
        Sporty: [
            {
                name: 'Red Racer',
                bodyColor: '#cc1a1a', accentColor: '#ff4444', rimColor: '#1a1a1a',
                wheelStyle: 'sport', model: 'sports',
                desc: 'Aggressive matte red finish with gloss black turbine rims for maximum track presence.',
                tags: ['Track-Ready', 'Sport Rims', 'Aggressive']
            },
            {
                name: 'Midnight Sprint',
                bodyColor: '#0f0f1a', accentColor: '#63b3ff', rimColor: '#3182ce',
                wheelStyle: 'sport', model: 'sports',
                desc: 'Deep space black body with electric blue accent rims and blue strip lighting.',
                tags: ['Street Racer', 'Night Build', 'Neon']
            },
            {
                name: 'Carbon Strike',
                bodyColor: '#1c1c1c', accentColor: '#e53e3e', rimColor: '#e53e3e',
                wheelStyle: 'sport', model: 'sedan',
                desc: 'Near-black carbon look with red sport rims — understated menace.',
                tags: ['Stealthy', 'Red Accent', 'Carbon']
            },
            {
                name: 'Flash Orange',
                bodyColor: '#d4520a', accentColor: '#f59e0b', rimColor: '#1a1a1a',
                wheelStyle: 'sport', model: 'sports',
                desc: 'Burnt orange blaze with gloss black spoke rims. Pure adrenaline on four wheels.',
                tags: ['Bold', 'Orange', 'Five-Star']
            },
            {
                name: 'GT Yellow',
                bodyColor: '#d4b000', accentColor: '#ffe04a', rimColor: '#1a1a1a',
                wheelStyle: 'chrome', model: 'sports',
                desc: 'Racing yellow with chrome rims — inspired by classic GT endurance liveries.',
                tags: ['GT Heritage', 'Chrome', 'Classic Sport']
            },
        ],

        Luxury: [
            {
                name: 'Obsidian Prestige',
                bodyColor: '#0d0d0d', accentColor: '#d4a017', rimColor: '#d4a017',
                wheelStyle: 'chrome', model: 'sedan',
                desc: 'Piano-black body with 22" polished gold chrome rims. The pinnacle of understated wealth.',
                tags: ['Ultra-Premium', 'Gold Rims', 'Executive']
            },
            {
                name: 'Glacier Pearl',
                bodyColor: '#f0f0f2', accentColor: '#c0c0c0', rimColor: '#c0c0c0',
                wheelStyle: 'chrome', model: 'sedan',
                desc: 'Pearl white tri-coat finish with silver chrome 5-spoke wheels. Effortlessly elegant.',
                tags: ['Pearl White', 'Silver Chrome', 'Timeless']
            },
            {
                name: 'Deep Burgundy',
                bodyColor: '#5e0f1e', accentColor: '#c0c0c0', rimColor: '#c0c0c0',
                wheelStyle: 'stock', model: 'sedan',
                desc: 'Rich oxblood burgundy with brushed silver accents. Reminiscent of classic grand tourers.',
                tags: ['Classic Luxury', 'Burgundy', 'Grand Tourer']
            },
            {
                name: 'Royal Cobalt',
                bodyColor: '#1a3a6e', accentColor: '#d4a017', rimColor: '#d4a017',
                wheelStyle: 'chrome', model: 'sedan',
                desc: 'Deep royal blue with gold pinstripe details and 21" gold rims. Fit for royalty.',
                tags: ['Royal Blue', 'Gold Trim', 'Regal']
            },
            {
                name: 'Slate Velvet',
                bodyColor: '#3d3d4a', accentColor: '#c0c0c0', rimColor: '#c0c0c0',
                wheelStyle: 'sport', model: 'sedan',
                desc: 'Sophisticated dark slate matte, silver sport spokes with low-profile tyres.',
                tags: ['Matte Slate', 'Sport Luxury', 'Modern']
            },
        ],

        'Off-Road': [
            {
                name: 'Desert Storm',
                bodyColor: '#c8a45a', accentColor: '#8b6914', rimColor: '#1a1a1a',
                wheelStyle: 'offroad', model: 'suv',
                desc: 'Sand dune beige with rugged off-road all-terrain wheels. Sahara-ready.',
                tags: ['Desert', 'All-Terrain', 'Adventure']
            },
            {
                name: 'Army Ranger',
                bodyColor: '#4a5d3a', accentColor: '#2c3a22', rimColor: '#1a1a1a',
                wheelStyle: 'offroad', model: 'suv',
                desc: 'Military olive drab with blacked-out steel wheels. Mission-ready SUV.',
                tags: ['Military', 'Olive Drab', 'Tactical']
            },
            {
                name: 'Mud King',
                bodyColor: '#3d2b1a', accentColor: '#6b4226', rimColor: '#333333',
                wheelStyle: 'offroad', model: 'suv',
                desc: 'Deep earth brown mud warfare look with chunky all-terrain rims.',
                tags: ['Extreme Terrain', 'Brown', 'Mudder']
            },
            {
                name: 'Arctic Overland',
                bodyColor: '#d4d4d4', accentColor: '#4a90d9', rimColor: '#333',
                wheelStyle: 'offroad', model: 'suv',
                desc: 'Alpine white with blue accent decals and burly off-road rubber for snow terrain.',
                tags: ['Snow', 'White', 'Expedition']
            },
            {
                name: 'Lava Trail',
                bodyColor: '#8b2000', accentColor: '#ff4500', rimColor: '#1a1a1a',
                wheelStyle: 'offroad', model: 'suv',
                desc: 'Volcanic red oxide with massive meaty tyres. Unstoppable on any terrain.',
                tags: ['Red Rock', 'Aggressive', 'Trail Rated']
            },
        ],

        Classic: [
            {
                name: 'British Racing Green',
                bodyColor: '#1b5e20', accentColor: '#c0c0c0', rimColor: '#c0c0c0',
                wheelStyle: 'chrome', model: 'sedan',
                desc: 'The iconic colour of British motorsport heritage. Chrome wire-style wheels complete the look.',
                tags: ['Heritage', 'BRG', 'Motorsport Classic']
            },
            {
                name: 'Sunset Cream',
                bodyColor: '#f5e6c8', accentColor: '#8b6914', rimColor: '#c0c0c0',
                wheelStyle: 'stock', model: 'sedan',
                desc: 'Warm vanilla cream with whitewall-inspired chrome rims. Pure 1960s elegance.',
                tags: ['Retro', 'Cream', '1960s']
            },
            {
                name: 'Muscle Blue',
                bodyColor: '#1a3a8a', accentColor: '#ffffff', rimColor: '#c0c0c0',
                wheelStyle: 'stock', model: 'sedan',
                desc: 'Deep muscle car blue with white racing stripes and polished silver wheels.',
                tags: ['Muscle Car', 'American', 'Classic Blue']
            },
            {
                name: 'Copper Patina',
                bodyColor: '#7c4a18', accentColor: '#d4a017', rimColor: '#d4a017',
                wheelStyle: 'chrome', model: 'sedan',
                desc: 'Rich copper-brown reminiscent of aged European roadsters, with gold trim.',
                tags: ['Vintage', 'Copper', 'European']
            },
            {
                name: 'Candy Apple Red',
                bodyColor: '#cc1111', accentColor: '#ffffff', rimColor: '#c0c0c0',
                wheelStyle: 'chrome', model: 'sedan',
                desc: 'Deep gloss cherry red — the quintessential American classic car colour.',
                tags: ['American Classic', 'Gloss Red', 'Timeless']
            },
        ],

        Futuristic: [
            {
                name: 'Cyber Void',
                bodyColor: '#050510', accentColor: '#00ffff', rimColor: '#3182ce',
                wheelStyle: 'sport', model: 'sports',
                desc: 'Near-invisible matte black with electric cyan trim lines. Stealth meets cyberpunk.',
                tags: ['Cyberpunk', 'Stealth', 'NeonTrim']
            },
            {
                name: 'Hyperviolet',
                bodyColor: '#2d0057', accentColor: '#a855f7', rimColor: '#a855f7',
                wheelStyle: 'sport', model: 'sports',
                desc: 'Deep space violet with ultraviolet rim accents. Inspired by sci-fi hypercars.',
                tags: ['Hypercar', 'Violet', 'Sci-Fi']
            },
            {
                name: 'Holographic Silver',
                bodyColor: '#8a9bb0', accentColor: '#63b3ff', rimColor: '#63b3ff',
                wheelStyle: 'chrome', model: 'sedan',
                desc: 'Iridescent holographic silver that shifts hue in light, with electric blue rims.',
                tags: ['Iridescent', 'Silver', 'Holographic']
            },
            {
                name: 'Quantum White',
                bodyColor: '#edf6ff', accentColor: '#00ccff', rimColor: '#63b3ff',
                wheelStyle: 'sport', model: 'sports',
                desc: 'Pristine future-white with teal accents — the autonomous EV aesthetic.',
                tags: ['EV', 'White', 'Autonomous']
            },
            {
                name: 'Neon Phantom',
                bodyColor: '#0a0a14', accentColor: '#ff00aa', rimColor: '#ff00aa',
                wheelStyle: 'sport', model: 'sports',
                desc: 'Pitch-black body with vivid neon pink rim glow. Straight from 2077.',
                tags: ['Neon', 'Pink', 'Night City']
            },
        ],
    },

    thinkingMessages: [
        'Analyzing your style preferences…',
        'Querying AI configuration engine…',
        'Generating color harmonics…',
        'Matching wheel profiles…',
        'Curating top configurations…',
        'Applying aesthetic algorithms…',
    ],

    // ── Generate Suggestions ──────────────────────────────────────────────────
    async generateSuggestions(themeInput) {
        // Normalize theme key
        const key = this._resolveTheme(themeInput);
        const pool = this.configDB[key] || this.configDB['Sporty'];

        // Simulate AI latency with rotating thinking messages
        await this._simulateThinking();

        // Randomly shuffle and pick 3–5 unique suggestions
        const count = 3 + Math.floor(Math.random() * 3); // 3, 4, or 5
        const shuffled = [...pool].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, Math.min(count, pool.length));
    },

    _resolveTheme(input) {
        const lower = input.toLowerCase().trim();
        const map = {
            sport: 'Sporty', sporty: 'Sporty', race: 'Sporty', racing: 'Sporty', fast: 'Sporty', track: 'Sporty',
            luxury: 'Luxury', premium: 'Luxury', elegant: 'Luxury', executive: 'Luxury', rich: 'Luxury', vip: 'Luxury',
            offroad: 'Off-Road', 'off-road': 'Off-Road', off: 'Off-Road', mud: 'Off-Road', desert: 'Off-Road', suv: 'Off-Road', adventure: 'Off-Road', trail: 'Off-Road',
            classic: 'Classic', vintage: 'Classic', retro: 'Classic', old: 'Classic', heritage: 'Classic', muscle: 'Classic',
            futuristic: 'Futuristic', future: 'Futuristic', cyber: 'Futuristic', sci: 'Futuristic', neo: 'Futuristic', neon: 'Futuristic', electric: 'Futuristic', ev: 'Futuristic',
        };
        return map[lower] || Object.keys(this.configDB).find(k => lower.includes(k.toLowerCase())) || 'Sporty';
    },

    async _simulateThinking() {
        const msgs = [...this.thinkingMessages].sort(() => Math.random() - 0.5);
        const label = document.getElementById('thinkingLabel');
        for (let i = 0; i < 3; i++) {
            if (label) label.textContent = msgs[i];
            await wait(480);
        }
        await wait(300);
    },
};

function wait(ms) { return new Promise(r => setTimeout(r, ms)); }
