/**
 * garage-bg.js — Environment & Visual Effects
 * Animated bokeh particles, spotlight, floor reflection animation
 */

const GARAGE_BG = {
    canvas: null,
    ctx: null,
    particles: [],
    animFrame: null,
    mouse: { x: 0.5, y: 0.5 },

    init() {
        this.canvas = document.getElementById('bgCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.resize();
        this.createParticles();
        this.bindEvents();
        this.loop();
    },

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    },

    createParticles() {
        this.particles = [];
        const count = Math.min(70, Math.floor(window.innerWidth / 18));
        for (let i = 0; i < count; i++) {
            this.particles.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                r: 1 + Math.random() * 2.5,
                alpha: 0.05 + Math.random() * 0.2,
                speed: 0.15 + Math.random() * 0.4,
                dx: (Math.random() - 0.5) * 0.3,
                dy: -(0.1 + Math.random() * 0.3),
                hue: 200 + Math.random() * 60,
            });
        }
    },

    bindEvents() {
        window.addEventListener('resize', () => {
            this.resize();
            this.createParticles();
        });

        document.addEventListener('mousemove', e => {
            this.mouse.x = e.clientX / window.innerWidth;
            this.mouse.y = e.clientY / window.innerHeight;
            this.updateSpotlights();
        });
    },

    updateSpotlights() {
        const s1 = document.getElementById('spotlight1');
        const s2 = document.getElementById('spotlight2');
        if (!s1 || !s2) return;
        const mx = this.mouse.x;
        s1.style.transform = `rotate(${-8 + mx * 6}deg) translateX(${(mx - 0.5) * -20}px)`;
        s2.style.transform = `rotate(${8 + mx * 6}deg) translateX(${(mx - 0.5) * 20}px)`;
    },

    loop() {
        this.draw();
        this.animFrame = requestAnimationFrame(() => this.loop());
    },

    draw() {
        const { canvas, ctx } = this;
        const W = canvas.width, H = canvas.height;

        // Background gradient
        const grad = ctx.createRadialGradient(W * 0.5, H * 0.4, 0, W * 0.5, H * 0.5, W * 0.75);
        grad.addColorStop(0, '#0d1829');
        grad.addColorStop(1, '#060810');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        // Subtle horizontal light bands (garage strip lights)
        for (let i = 0; i < 2; i++) {
            const y = H * (0.1 + i * 0.08);
            const lg = ctx.createLinearGradient(0, 0, W, 0);
            lg.addColorStop(0, 'transparent');
            lg.addColorStop(0.3, 'rgba(99,179,255,0.03)');
            lg.addColorStop(0.5, 'rgba(200,230,255,0.06)');
            lg.addColorStop(0.7, 'rgba(99,179,255,0.03)');
            lg.addColorStop(1, 'transparent');
            ctx.fillStyle = lg;
            ctx.fillRect(0, y, W, 2);
        }

        // Particles (dust / bokeh)
        this.particles.forEach(p => {
            p.x += p.dx;
            p.y += p.dy;
            if (p.y < -10) { p.y = H + 5; p.x = Math.random() * W; }
            if (p.x < -10) p.x = W + 5;
            if (p.x > W + 10) p.x = -5;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${p.hue}, 60%, 70%, ${p.alpha})`;
            ctx.fill();
        });

        // Ambient glow behind car
        const carGlow = ctx.createRadialGradient(W * 0.5, H * 0.52, 0, W * 0.5, H * 0.52, W * 0.3);
        carGlow.addColorStop(0, 'rgba(99,179,255,0.04)');
        carGlow.addColorStop(1, 'transparent');
        ctx.fillStyle = carGlow;
        ctx.fillRect(0, 0, W, H);
    },
};
