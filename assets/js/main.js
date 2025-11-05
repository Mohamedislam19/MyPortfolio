(function () {
    const root = document.documentElement;
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme) {
        root.setAttribute('data-theme', storedTheme);
    }
})();

// Theme toggle
(function () {
    const btn = document.querySelector('.theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
    });
})();

// Smooth scroll for nav anchors
(function () {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(a => a.addEventListener('click', e => {
        const id = a.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
})();

// Intersection observer reveal
(function () {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
        els.forEach(el => el.classList.add('is-visible'));
        return;
    }
    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    els.forEach(el => io.observe(el));
})();

// Tilt cards
(function () {
    const cards = document.querySelectorAll('.tilt');
    const maxTilt = 8; // degrees
    const dampen = 14;
    cards.forEach(card => {
        let rect;
        function onMove(e) {
            rect = rect || card.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width;
            const py = (e.clientY - rect.top) / rect.height;
            const rx = (py - 0.5) * -maxTilt;
            const ry = (px - 0.5) * maxTilt;
            card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
        }
        function onLeave() {
            rect = undefined;
            card.style.transform = 'perspective(900px) rotateX(0) rotateY(0)';
        }
        card.addEventListener('mousemove', onMove);
        card.addEventListener('mouseleave', onLeave);
    });
})();

// Full-screen moving stars background
(function () {
    const canvas = document.getElementById('stars-bg');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = canvas.clientWidth = window.innerWidth;
        const h = canvas.clientHeight = window.innerHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stars = [];
    const count = prefersReduced ? 80 : 220;
    function initStars() {
        stars.length = 0;
        for (let i = 0; i < count; i++) {
            stars.push({
                x: Math.random() * canvas.clientWidth,
                y: Math.random() * canvas.clientHeight,
                z: Math.random() * 2 + 0.5,
                r: Math.random() * 1.2 + 0.2
            });
        }
    }
    initStars();

    function draw() {
        ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
        const g = ctx.createLinearGradient(0, 0, canvas.clientWidth, canvas.clientHeight);
        g.addColorStop(0, 'rgba(12,18,36,0.9)');
        g.addColorStop(1, 'rgba(3,105,161,0.5)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);

        for (const s of stars) {
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255,255,255,0.9)';
            ctx.fill();
        }
    }

    let t = 0;
    function animate() {
        t += 1 / 60;
        for (const s of stars) {
            s.x += Math.sin(t * 0.2 + s.y * 0.01) * 0.05 * s.z;
            s.y += 0.08 * s.z;
            if (s.y > canvas.clientHeight + 2) { s.y = -2; s.x = Math.random() * canvas.clientWidth; }
        }
        draw();
        if (!prefersReduced) requestAnimationFrame(animate);
    }

    draw();
    if (!prefersReduced) requestAnimationFrame(animate);
})();


