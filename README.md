# 🚗 AutoVision AI — Interactive Car Showcase

> **Metadome Solutions Engineer Evaluation | Automotive Theme**

---

## Features Implemented

### 🎮 Game Mechanics
- **Car Model Selection** — Switch between 3 vehicle types: Sedan, SUV, Sports Car
- **Real-Time Paint** — 8 preset colors + custom color picker; car body updates instantly
- **Wheel Styles** — 4 styles: Stock, Sport (turbine), Chrome, Off-Road — each rendered uniquely in SVG
- **Rim Finish** — 5 rim color options + "match body" option for a cohesive look
- **Real-Time Feedback** — Toast notifications on every action; animated info bar at the bottom

### 🎨 Graphics & Environment
- **Full SVG Car Rendering** — All cars drawn in pure SVG with windows, headlights, door lines, body creases, and dynamic color shading
- **Animated Garage Environment** — Canvas-based bokeh particle field, animated spotlights that react to mouse movement, neon floor grid
- **Floor Reflection** — Glowing ellipse beneath the car that dynamically matches body color
- **Loading Screen** — Animated progress bar with AI initialization sequence

### 🤖 Generative AI Integration
- **AI Stylist Panel** — 5 one-click theme chips + free-text input
- **Smart Theme Resolver** — Maps 30+ keyword variants ("race", "muscle", "cyber", etc.) to the correct theme
- **AI Configuration Database** — 5 themes × 5 curated builds = 25 unique configurations
- **Animated Thinking State** — Rotating AI processing messages simulate real API latency
- **3–5 Suggestion Cards** — Randomly sampled per run, with color swatches, tags, and one-click apply

---

## AI Component Explanation

The **AI Stylist** simulates a Generative AI pipeline:

1. **Input**: User provides a theme (e.g., "Luxury", "Futuristic", or free text like "sporty race car")
2. **Resolution**: A keyword resolver maps the input to one of 5 theme categories
3. **Generation**: The system queries a curated configuration database (analogous to an LLM's trained knowledge) and randomly samples 3–5 unique car builds per run
4. **Output**: Styled suggestion cards with full configuration details (body color, rim color, wheel style, model) that apply with a single click

**In production**, this layer would call the **Gemini API** or OpenAI, sending a structured prompt like:
```
"Generate 5 car customization configurations for the theme: Luxury.
 Return JSON with: bodyColor (hex), rimColor (hex), wheelStyle, model, name, description, tags"
```
The architecture is designed to make swapping the local database for a real API call a one-function change in `ai-stylist.js`.

---

## How to Run

1. Open the project folder:
   ```
   C:\Users\ANURAG SINGH\projects\car-showcase\
   ```
2. Double-click `index.html` — it opens directly in any modern browser (Chrome / Edge / Firefox)
3. **No server, no install, no API key required**

---

## How to Interact

| Action | How |
|---|---|
| Change car model | Click Sedan / SUV / Sports in the left panel |
| Change paint color | Click any color swatch or use the custom color picker |
| Change wheel style | Click Stock / Sport / Chrome / Off-Road |
| Change rim finish | Click any rim circle button |
| AI Suggestion | Click a theme chip (e.g. 🏎️ Sporty) → click **Generate** |
| Apply AI build | Click any suggestion card |
| Reset / try again | Click **Generate** again for a different random selection |

---

## File Structure

```
car-showcase/
├── index.html       — App shell, layout, all HTML structure
├── style.css        — Full dark garage design system
├── car.js           — SVG car renderer (3 models × 4 wheel styles)
├── ai-stylist.js    — AI Stylist: theme DB, keyword resolver, suggestion engine
├── garage-bg.js     — Canvas background: particles, spotlights, floor glow
├── app.js           — Main controller: event wiring, state, toast system
└── README.md        — This file
```

---

## Evaluation Notes

- **Game Mechanics**: All controls are functional and provide instant visual feedback
- **Graphics**: SVG-based cars with realistic proportions, shading, and detail — no external assets needed
- **Generative AI**: Demonstrates the full UX flow of GenAI integration; production-ready architecture
- **Creativity**: Dark garage aesthetic with neon accents, mouse-reactive spotlights, and dynamic floor reflections
