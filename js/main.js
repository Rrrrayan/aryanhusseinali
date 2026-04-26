/* ════════════════════════════════════════════
   main.js — Aryan Hussein Ali Portfolio
═══════════════════════════════════════════ */

// ─── THEME TOGGLE ─────────────────────────────────────────
var html = document.documentElement;
var togBtn = document.getElementById('theme-toggle');
var saved = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', saved);

togBtn.addEventListener('click', function() {
    var current = html.getAttribute('data-theme');
    var next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    buildLogos(); // rebuild canvas logos for new theme
});

// ─── CURSOR ───────────────────────────────────────────────
var cursor = document.querySelector('.cursor');
var cring = document.querySelector('.cursor-ring');
var cmx = 0,
    cmy = 0,
    crx = 0,
    cry = 0;

document.addEventListener('mousemove', function(e) {
    cmx = e.clientX;
    cmy = e.clientY;
    cursor.style.transform = 'translate(' + (cmx - 5) + 'px,' + (cmy - 5) + 'px)';
});
(function ringLoop() {
    crx += (cmx - crx) * 0.12;
    cry += (cmy - cry) * 0.12;
    cring.style.transform = 'translate(' + (crx - 18) + 'px,' + (cry - 18) + 'px)';
    requestAnimationFrame(ringLoop);
})();

document.querySelectorAll('a, button, .sk-card, .soc').forEach(function(el) {
    el.addEventListener('mouseenter', function() {
        cursor.classList.add('big');
        cring.classList.add('big');
    });
    el.addEventListener('mouseleave', function() {
        cursor.classList.remove('big');
        cring.classList.remove('big');
    });
});

// ─── NAV SCROLL ───────────────────────────────────────────
var nav = document.querySelector('nav');
window.addEventListener('scroll', function() {
    nav.classList.toggle('scrolled', window.scrollY > 60);
});

// ════════════════════════════════════════════
//   ANIMATED SOFTWARE LOGOS CANVAS
// ════════════════════════════════════════════
var canvas = document.getElementById('bg-canvas');
var ctx = canvas.getContext('2d');
var CW = 0,
    CH = 0;
var logos = [];
var dots = [];

function resizeCanvas() {
    CW = canvas.width = window.innerWidth;
    CH = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', function() { resizeCanvas();
    buildLogos();
    buildDots(); });

/* ── Software logo definitions ── */
var softwareLogos = [
    { name: 'Ae', color: '#00A0FF', bg: '#00005C' }, // After Effects
    { name: 'Pr', color: '#E77AFF', bg: '#1A003B' }, // Premiere Pro
    { name: 'Ps', color: '#31A8FF', bg: '#001035' }, // Photoshop
    { name: 'Ai', color: '#FF9A00', bg: '#2C1500' }, // Illustrator
    { name: 'C4D', color: '#88CCFF', bg: '#001333' }, // Cinema 4D
    { name: 'Blndr', color: '#E87D0D', bg: '#1A0900' }, // Blender
    { name: 'Me', color: '#E8D44D', bg: '#1A1400' }, // Media Encoder
    { name: 'Au', color: '#9999FF', bg: '#1A0033' }, // Audition
];

function LogoParticle(logoData) {
    this.logo = logoData;
    this.x = Math.random() * CW;
    this.y = Math.random() * CH;
    this.size = 26 + Math.random() * 22;
    this.vx = (Math.random() - 0.5) * 0.35;
    this.vy = (Math.random() - 0.5) * 0.35;
    this.rot = Math.random() * Math.PI * 2;
    this.vrot = (Math.random() - 0.5) * 0.004;
    this.alpha = 0.06 + Math.random() * 0.10;
    this.pulse = Math.random() * Math.PI * 2;
    this.radius = 6 + Math.random() * 4;
}

LogoParticle.prototype.update = function() {
    this.x += this.vx;
    this.y += this.vy;
    this.rot += this.vrot;
    this.pulse += 0.015;
    var pAlpha = this.alpha + Math.sin(this.pulse) * 0.025;

    // wrap
    if (this.x < -80) this.x = CW + 80;
    if (this.x > CW + 80) this.x = -80;
    if (this.y < -80) this.y = CH + 80;
    if (this.y > CH + 80) this.y = -80;

    ctx.save();
    ctx.globalAlpha = pAlpha;
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rot);

    var s = this.size;
    var r = this.radius;

    // rounded-rect background
    ctx.beginPath();
    ctx.moveTo(-s / 2 + r, -s / 2);
    ctx.lineTo(s / 2 - r, -s / 2);
    ctx.quadraticCurveTo(s / 2, -s / 2, s / 2, -s / 2 + r);
    ctx.lineTo(s / 2, s / 2 - r);
    ctx.quadraticCurveTo(s / 2, s / 2, s / 2 - r, s / 2);
    ctx.lineTo(-s / 2 + r, s / 2);
    ctx.quadraticCurveTo(-s / 2, s / 2, -s / 2, s / 2 - r);
    ctx.lineTo(-s / 2, -s / 2 + r);
    ctx.quadraticCurveTo(-s / 2, -s / 2, -s / 2 + r, -s / 2);
    ctx.closePath();
    ctx.fillStyle = this.logo.bg;
    ctx.fill();
    ctx.strokeStyle = this.logo.color;
    ctx.lineWidth = 0.6;
    ctx.globalAlpha = pAlpha * 0.8;
    ctx.stroke();

    // text label
    ctx.globalAlpha = pAlpha * 1.2;
    ctx.fillStyle = this.logo.color;
    var fontSize = this.logo.name.length > 2 ? s * 0.28 : s * 0.34;
    ctx.font = 'bold ' + fontSize + 'px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.logo.name, 0, 0);

    ctx.restore();
};

/* ── Background dots ── */
function Dot() {
    this.x = Math.random() * CW;
    this.y = Math.random() * CH;
    this.vx = (Math.random() - 0.5) * 0.25;
    this.vy = (Math.random() - 0.5) * 0.25;
    this.r = 1 + Math.random() * 1.4;
    this.alpha = 0.04 + Math.random() * 0.08;
}
Dot.prototype.update = function() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > CW) this.vx *= -1;
    if (this.y < 0 || this.y > CH) this.vy *= -1;
    var isDark = html.getAttribute('data-theme') === 'dark';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = isDark ?
        'rgba(212,168,67,' + this.alpha + ')' :
        'rgba(10,15,40,' + this.alpha + ')';
    ctx.fill();
};

function buildLogos() {
    logos = [];
    var count = Math.min(30, Math.floor((CW * CH) / 42000));
    for (var i = 0; i < count; i++) {
        var logo = softwareLogos[i % softwareLogos.length];
        logos.push(new LogoParticle(logo));
    }
    // scatter so they're not all in same spot
    logos.forEach(function(l, idx) {
        l.x = ((idx * 137.5) % 1) * CW + Math.random() * 80 - 40;
        l.y = ((idx * 83.7) % 1) * CH + Math.random() * 80 - 40;
    });
}

function buildDots() {
    dots = [];
    var count = Math.floor((CW * CH) / 9000);
    for (var i = 0; i < count; i++) dots.push(new Dot());
}
buildLogos();
buildDots();

/* ── Render loop ── */
function renderBg() {
    var isDark = html.getAttribute('data-theme') === 'dark';

    ctx.clearRect(0, 0, CW, CH);

    // subtle gradient overlay
    var grd = ctx.createRadialGradient(CW * .35, CH * .3, 0, CW * .35, CH * .3, CW * .6);
    if (isDark) {
        grd.addColorStop(0, 'rgba(26,33,85,0.18)');
        grd.addColorStop(1, 'rgba(0,0,0,0)');
    } else {
        grd.addColorStop(0, 'rgba(212,168,67,0.04)');
        grd.addColorStop(1, 'rgba(0,0,0,0)');
    }
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, CW, CH);

    // dots
    dots.forEach(function(d) { d.update(); });

    // connecting lines between close dots
    for (var i = 0; i < dots.length; i++) {
        for (var j = i + 1; j < dots.length; j++) {
            var ddx = dots[i].x - dots[j].x;
            var ddy = dots[i].y - dots[j].y;
            var dd = Math.sqrt(ddx * ddx + ddy * ddy);
            if (dd < 90) {
                ctx.beginPath();
                ctx.moveTo(dots[i].x, dots[i].y);
                ctx.lineTo(dots[j].x, dots[j].y);
                ctx.strokeStyle = isDark ?
                    'rgba(212,168,67,' + ((1 - dd / 90) * 0.055) + ')' :
                    'rgba(10,15,40,' + ((1 - dd / 90) * 0.04) + ')';
                ctx.lineWidth = 0.7;
                ctx.stroke();
            }
        }
    }

    // software logos
    logos.forEach(function(l) { l.update(); });

    requestAnimationFrame(renderBg);
}
renderBg();

// ─── TYPED ANIMATION ──────────────────────────────────────
var typedEl = document.querySelector('.typed-text');
var roles = ['Motion Graphics Designer', '3D Artist', 'Visual Storyteller', 'Creative Director', 'Animation Expert'];
var ri = 0,
    ci = 0,
    deleting = false;

function typeStep() {
    var word = roles[ri];
    if (!deleting) {
        typedEl.textContent = word.slice(0, ci + 1);
        ci++;
        if (ci === word.length) { deleting = true;
            setTimeout(typeStep, 2000); return; }
    } else {
        typedEl.textContent = word.slice(0, ci - 1);
        ci--;
        if (ci === 0) { deleting = false;
            ri = (ri + 1) % roles.length; }
    }
    setTimeout(typeStep, deleting ? 35 : 65);
}
window.addEventListener('load', function() { setTimeout(typeStep, 1000); });

// ─── SCROLL REVEAL ────────────────────────────────────────
var revObs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
        if (e.isIntersecting) {
            e.target.classList.add('vis');
            // animate skill dots
            e.target.querySelectorAll('.sk-dot').forEach(function(d, i) {
                setTimeout(function() { d.classList.add('on'); }, i * 110 + 200);
            });
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.exp-block, .sk-card, .reveal').forEach(function(el) {
    revObs.observe(el);
});

// ─── 3D MOUSE TILT on skill cards ─────────────────────────
document.querySelectorAll('.sk-card').forEach(function(card, i) {
    card.style.transitionDelay = (i * 0.07) + 's';
    var inner = card.querySelector('.sk-inner');

    card.addEventListener('mousemove', function(e) {
        var r = card.getBoundingClientRect();
        var cx2 = r.left + r.width / 2;
        var cy2 = r.top + r.height / 2;
        var rx2 = ((e.clientY - cy2) / (r.height / 2)) * 9;
        var ry2 = ((e.clientX - cx2) / (r.width / 2)) * -9;
        inner.style.transform = 'rotateX(' + rx2 + 'deg) rotateY(' + ry2 + 'deg) translateZ(18px)';
    });
    card.addEventListener('mouseleave', function() {
        inner.style.transform = '';
    });
});

// ─── NAV ACTIVE ───────────────────────────────────────────
var sections = document.querySelectorAll('section[id]');
var navAs = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', function() {
    var curr = '';
    sections.forEach(function(s) {
        if (window.scrollY >= s.offsetTop - 230) curr = s.id;
    });
    navAs.forEach(function(a) {
        a.style.color = (a.getAttribute('href') === '#' + curr) ? 'var(--gold)' : '';
    });
});

// ─── CV DOWNLOAD ──────────────────────────────────────────
// (handled by native <a download> now — no JS needed)

// ─── HAMBURGER MENU ───────────────────────────────────────
var hamBtn = document.getElementById('nav-ham');
var mobileMenu = document.getElementById('mobile-menu');

function closeMobileMenu() {
    if (hamBtn) hamBtn.classList.remove('open');
    if (mobileMenu) mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
}

if (hamBtn && mobileMenu) {
    hamBtn.addEventListener('click', function() {
        var isOpen = mobileMenu.classList.toggle('open');
        hamBtn.classList.toggle('open', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });
    // close on outside tap
    mobileMenu.addEventListener('click', function(e) {
        if (e.target === mobileMenu) closeMobileMenu();
    });
}

// expose to inline onclick
window.closeMobileMenu = closeMobileMenu;