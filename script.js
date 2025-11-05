const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.documentElement.classList.toggle('light');
        const isLight = document.documentElement.classList.contains('light');
        themeToggle.textContent = isLight ? '☀️' : '🌙';
    });
}

const downloadCV = document.getElementById('downloadCV');
if (downloadCV) {
    downloadCV.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Replace this with your CV link (PDF) in index.html');
    });
}

// Animated particles background
(function initParticles() {
    const canvas = document.getElementById('bg-particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let dpr = Math.max(1, window.devicePixelRatio || 1);
    let width = 0;
    let height = 0;
    let points = [];
    let animationId = null;

    const config = {
        num: 80, // auto-scaled below
        speed: 0.2,
        linkDist: 120,
        pointSize: 2.0,
        color: 'rgba(174, 219, 255, 0.8)',
        linkColor: 'rgba(110, 231, 255, 0.15)'
    };

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const area = width * height;
        config.num = Math.min(140, Math.max(40, Math.floor(area / 18000)));
        if (points.length === 0) initPoints();
    }

    function rand(min, max) { return Math.random() * (max - min) + min; }

    function initPoints() {
        points = Array.from({ length: config.num }).map(() => ({
            x: rand(0, width),
            y: rand(0, height),
            vx: rand(-config.speed, config.speed),
            vy: rand(-config.speed, config.speed)
        }));
    }

    function step() {
        ctx.clearRect(0, 0, width, height);

        // move and draw points
        for (let i = 0; i < points.length; i++) {
            const p = points[i];
            p.x += p.vx; p.y += p.vy;
            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            ctx.beginPath();
            ctx.fillStyle = config.color;
            ctx.arc(p.x, p.y, config.pointSize, 0, Math.PI * 2);
            ctx.fill();
        }

        // draw links
        for (let i = 0; i < points.length; i++) {
            for (let j = i + 1; j < points.length; j++) {
                const a = points[i], b = points[j];
                const dx = a.x - b.x, dy = a.y - b.y;
                const dist = Math.hypot(dx, dy);
                if (dist < config.linkDist) {
                    const alpha = 1 - dist / config.linkDist;
                    ctx.strokeStyle = config.linkColor.replace('0.15', (0.08 + alpha * 0.15).toFixed(3));
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }
            }
        }

        animationId = requestAnimationFrame(step);
    }

    function start() {
        cancelAnimationFrame(animationId);
        step();
    }

    resize();
    window.addEventListener('resize', resize);
    start();
})();


