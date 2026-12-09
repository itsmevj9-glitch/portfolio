// =====================================================
// VIJAY SINGH — NEXT-GEN PORTFOLIO INTERACTIVE ENGINE
// =====================================================

const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const isTouchDevice = () =>
    window.matchMedia('(hover: none) and (pointer: coarse)').matches;

// =====================================================
// TOAST NOTIFICATION HELPER
// =====================================================
let toastTimeout;
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 2600);
}

// =====================================================
// PRELOADER
// =====================================================
function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const dismiss = () => preloader.classList.add('hidden');
    if (document.readyState === 'complete') {
        setTimeout(dismiss, 220);
    } else {
        window.addEventListener('load', () => setTimeout(dismiss, 280));
        setTimeout(dismiss, 1400); // Safety fallback
    }
}

// =====================================================
// 3-COLOR THEME SWITCHER
// =====================================================
class ThemeManager {
    constructor(onThemeChange) {
        this.root = document.documentElement;
        this.buttons = document.querySelectorAll('[data-theme-choice]');
        this.onThemeChange = onThemeChange;
        this.themeLabels = {
            'crimson-gold': 'Crimson & Gold',
            'cyber-aurora': 'Cyber Aurora',
            'emerald-pulse': 'Emerald Pulse'
        };
        this.init();
    }

    init() {
        const saved = localStorage.getItem('portfolio-theme');
        if (saved && this.themeLabels[saved]) {
            this.applyTheme(saved, false);
        }

        this.buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const choice = btn.dataset.themeChoice;
                this.applyTheme(choice, true);
            });
        });
    }

    applyTheme(theme, notify) {
        this.root.setAttribute('data-theme', theme);
        localStorage.setItem('portfolio-theme', theme);

        this.buttons.forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.themeChoice === theme);
        });

        if (typeof this.onThemeChange === 'function') {
            this.onThemeChange();
        }

        if (notify) {
            showToast(`Theme switched: ${this.themeLabels[theme] || theme}`);
        }
    }
}

// =====================================================
// DUAL-TONE CONSTELLATION PARTICLE CANVAS
// =====================================================
class ConstellationCanvas {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouse = { x: null, y: null, radius: 135 };
        this.rafId = null;

        this.readThemeColors();
        this.resize();
        this.createParticles();
        this.bindEvents();

        if (!prefersReducedMotion()) {
            this.animate();
        } else {
            this.drawFrame();
        }
    }

    readThemeColors() {
        const styles = getComputedStyle(document.documentElement);
        this.primaryRgb =
            styles.getPropertyValue('--accent-primary-rgb').trim() || '255, 30, 60';
        this.secondaryRgb =
            styles.getPropertyValue('--accent-secondary-rgb').trim() || '255, 184, 77';
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.particleCount = window.innerWidth < 768 ? 28 : 56;
    }

    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.45,
                vy: (Math.random() - 0.5) * 0.45,
                size: Math.random() * 2.1 + 0.8,
                useSecondary: i % 3 === 0,
                alpha: Math.random() * 0.45 + 0.25
            });
        }
    }

    bindEvents() {
        window.addEventListener('resize', () => {
            this.resize();
            this.createParticles();
        });

        if (!isTouchDevice()) {
            window.addEventListener('mousemove', (e) => {
                this.mouse.x = e.clientX;
                this.mouse.y = e.clientY;
            });
            window.addEventListener('mouseleave', () => {
                this.mouse.x = null;
                this.mouse.y = null;
            });
        }
    }

    updateParticles() {
        for (const p of this.particles) {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x <= 0 || p.x >= this.canvas.width) p.vx *= -1;
            if (p.y <= 0 || p.y >= this.canvas.height) p.vy *= -1;

            if (this.mouse.x !== null && this.mouse.y !== null) {
                const dx = this.mouse.x - p.x;
                const dy = this.mouse.y - p.y;
                const dist = Math.hypot(dx, dy);
                if (dist > 0 && dist < this.mouse.radius) {
                    const force = (this.mouse.radius - dist) / this.mouse.radius;
                    p.x -= (dx / dist) * force * 0.9;
                    p.y -= (dy / dist) * force * 0.9;
                }
            }
        }
    }

    drawFrame() {
        const { ctx, canvas, particles } = this;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const maxLinkDist = 135;
        for (let i = 0; i < particles.length; i++) {
            const a = particles[i];
            const rgbA = a.useSecondary ? this.secondaryRgb : this.primaryRgb;

            ctx.fillStyle = `rgba(${rgbA}, ${a.alpha})`;
            ctx.beginPath();
            ctx.arc(a.x, a.y, a.size, 0, Math.PI * 2);
            ctx.fill();

            for (let j = i + 1; j < particles.length; j++) {
                const b = particles[j];
                const dist = Math.hypot(a.x - b.x, a.y - b.y);
                if (dist < maxLinkDist) {
                    const lineAlpha = (1 - dist / maxLinkDist) * 0.16;
                    ctx.strokeStyle = `rgba(${rgbA}, ${lineAlpha})`;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }
            }
        }
    }

    animate() {
        this.updateParticles();
        this.drawFrame();
        this.rafId = requestAnimationFrame(() => this.animate());
    }
}

// =====================================================
// CURSOR GLOW & CARD SPOTLIGHT TRACKING
// =====================================================
function initCursorEffects() {
    if (isTouchDevice() || prefersReducedMotion()) return;

    const glow = document.getElementById('cursorGlow');
    const spotlightCards = document.querySelectorAll('.spotlight-card');

    window.addEventListener('mousemove', (e) => {
        if (glow) {
            glow.style.left = `${e.clientX}px`;
            glow.style.top = `${e.clientY}px`;
            glow.classList.add('active');
        }
    });

    document.addEventListener('mouseleave', () => {
        if (glow) glow.classList.remove('active');
    });

    spotlightCards.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
}

// =====================================================
// 3D TILT CARDS & MAGNETIC BUTTONS
// =====================================================
function initTiltAndMagnetic() {
    if (isTouchDevice() || prefersReducedMotion()) return;

    document.querySelectorAll('[data-tilt]').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width - 0.5;
            const py = (e.clientY - rect.top) / rect.height - 0.5;
            const rotateX = (-py * 8).toFixed(2);
            const rotateY = (px * 8).toFixed(2);
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    document.querySelectorAll('.btn-magnetic').forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.2;
            const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.25;
            btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
}

// =====================================================
// CYCLING TYPEWRITER ANIMATION
// =====================================================
class RoleTypewriter {
    constructor(el, roles) {
        this.el = el;
        this.roles = roles;
        this.roleIdx = 0;
        this.charIdx = roles[0].length;
        this.deleting = true;

        if (!prefersReducedMotion()) {
            setTimeout(() => this.tick(), 1800);
        }
    }

    tick() {
        const current = this.roles[this.roleIdx];

        if (this.deleting) {
            this.charIdx--;
            this.el.textContent = current.slice(0, this.charIdx);
            if (this.charIdx === 0) {
                this.deleting = false;
                this.roleIdx = (this.roleIdx + 1) % this.roles.length;
                setTimeout(() => this.tick(), 350);
                return;
            }
            setTimeout(() => this.tick(), 42);
        } else {
            this.charIdx++;
            this.el.textContent = current.slice(0, this.charIdx);
            if (this.charIdx === current.length) {
                this.deleting = true;
                setTimeout(() => this.tick(), 2100);
                return;
            }
            setTimeout(() => this.tick(), 75);
        }
    }
}

// =====================================================
// NAVIGATION, SCROLL PROGRESS & TIMELINE SPINE
// =====================================================
function initScrollAndNav() {
    const navbar = document.getElementById('navbar');
    const progress = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTop');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section[id]');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const timeline = document.getElementById('educationTimeline');
    const timelineProgress = document.getElementById('timelineProgress');

    const closeMenu = () => {
        if (!hamburger || !navMenu) return;
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    };

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('active');
            hamburger.classList.toggle('active', isOpen);
            hamburger.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.forEach((link) => {
            link.addEventListener('click', closeMenu);
        });
    }

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    let ticking = false;
    const onScroll = () => {
        const y = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;

        if (progress && docHeight > 0) {
            progress.style.width = `${Math.min((y / docHeight) * 100, 100)}%`;
        }

        if (navbar) {
            navbar.classList.toggle('scrolled', y > 35);
        }

        if (backToTop) {
            backToTop.classList.toggle('show', y > 350);
        }

        // Active section highlighting
        let currentId = 'home';
        sections.forEach((sec) => {
            if (y >= sec.offsetTop - 190) {
                currentId = sec.id;
            }
        });
        navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
        });

        // Animate Education Timeline Spine
        if (timeline && timelineProgress) {
            const rect = timeline.getBoundingClientRect();
            const viewportMid = window.innerHeight * 0.72;
            const filled = Math.max(0, Math.min(rect.height, viewportMid - rect.top));
            const pct = rect.height > 0 ? (filled / rect.height) * 100 : 0;
            timelineProgress.style.height = `${pct.toFixed(1)}%`;
        }

        ticking = false;
    };

    window.addEventListener(
        'scroll',
        () => {
            if (!ticking) {
                requestAnimationFrame(onScroll);
                ticking = true;
            }
        },
        { passive: true }
    );
    onScroll();

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMenu();
        }
    });
}

// =====================================================
// INTERSECTION OBSERVER: REVEALS, COUNTERS & SKILL BARS
// =====================================================
function initObservers() {
    const revealEls = document.querySelectorAll('.scroll-reveal');
    const counters = document.querySelectorAll('.counter');
    const skillBars = document.querySelectorAll('.skill-progress');

    const animateCounter = (el) => {
        const target = parseInt(el.dataset.target, 10) || 0;
        if (prefersReducedMotion()) {
            el.textContent = target;
            return;
        }
        const duration = 1100;
        const start = performance.now();

        const step = (now) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = Math.floor(eased * target);
            if (t < 1) {
                requestAnimationFrame(step);
            } else {
                el.textContent = target;
            }
        };
        requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
        revealEls.forEach((el) => el.classList.add('is-visible'));
        counters.forEach((c) => {
            c.textContent = c.dataset.target;
        });
        skillBars.forEach((bar) => {
            bar.style.width = bar.dataset.width || '0%';
        });
        return;
    }

    const revealObserver = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 }
    );
    counters.forEach((c) => counterObserver.observe(c));

    const skillObserver = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    bar.style.width = bar.dataset.width || '0%';
                    obs.unobserve(bar);
                }
            });
        },
        { threshold: 0.25 }
    );
    skillBars.forEach((bar) => skillObserver.observe(bar));
}

// =====================================================
// SKILL CATEGORY FILTERS
// =====================================================
function initSkillFilters() {
    const pills = document.querySelectorAll('.filter-pill');
    const cards = document.querySelectorAll('.skill-category');
    if (!pills.length || !cards.length) return;

    pills.forEach((pill) => {
        pill.addEventListener('click', () => {
            const filter = pill.dataset.filter;
            pills.forEach((p) => p.classList.remove('active'));
            pill.classList.add('active');

            cards.forEach((card) => {
                const match = filter === 'all' || card.dataset.category === filter;
                card.classList.toggle('is-hidden', !match);
                if (match) {
                    card.classList.add('is-visible');
                }
            });
        });
    });
}

// =====================================================
// PROJECT ARCHITECTURE PREVIEW MODAL
// =====================================================
function initProjectModal() {
    const openBtn = document.getElementById('projectPreviewBtn');
    const modal = document.getElementById('projectModal');
    const closeBtn = document.getElementById('modalClose');
    if (!openBtn || !modal || !closeBtn) return;

    const open = () => {
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
    };

    const close = () => {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
    };

    openBtn.addEventListener('click', open);
    closeBtn.addEventListener('click', close);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) close();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) close();
    });
}

// =====================================================
// COPY CONTACT INFO & RESUME DOWNLOAD
// =====================================================
function initUtilities() {
    document.querySelectorAll('.copy-btn').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const value = btn.dataset.copy;
            if (!value) return;

            try {
                await navigator.clipboard.writeText(value);
                showToast(`Copied: ${value}`);
            } catch {
                showToast(`Contact: ${value}`);
            }
        });
    });

    const resumeBtn = document.getElementById('resumeBtn');
    if (resumeBtn) {
        resumeBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            const resumeUrl = './assets/resume.pdf';
            try {
                const res = await fetch(resumeUrl, { method: 'HEAD' });
                if (res.ok) {
                    const a = document.createElement('a');
                    a.href = resumeUrl;
                    a.download = 'Vijay_Singh_Resume.pdf';
                    document.body.appendChild(a);
                    a.click();
                    a.remove();
                    showToast('Downloading resume...');
                } else {
                    showToast('Resume PDF not uploaded yet — reach out via email!');
                }
            } catch {
                showToast('Resume PDF not uploaded yet — reach out via email!');
            }
        });
    }

    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}

// =====================================================
// CONTACT FORM HANDLING
// =====================================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    const messageEl = document.getElementById('formMessage');
    if (!form || !messageEl) return;

    const showMsg = (text, type) => {
        messageEl.textContent = text;
        messageEl.className = `form-message ${type}`;
        setTimeout(() => {
            messageEl.className = 'form-message';
            messageEl.textContent = '';
        }, 5000);
    };

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const subject = document.getElementById('contactSubject').value.trim();
        const body = document.getElementById('contactBody').value.trim();
        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!name || !email || !subject || !body || !emailValid) {
            showMsg('Please fill in all fields with a valid email address.', 'error');
            return;
        }

        const submitBtn = form.querySelector('button[type="submit"]');
        const labelSpan = submitBtn.querySelector('span');
        const original = labelSpan.textContent;
        labelSpan.textContent = 'Sending...';
        submitBtn.disabled = true;

        try {
            await new Promise((r) => setTimeout(r, 900));
            showMsg("Message received! Thank you — I'll get back to you soon.", 'success');
            showToast('Message sent successfully!');
            form.reset();
        } catch {
            showMsg('Something went wrong. Please try again.', 'error');
        } finally {
            labelSpan.textContent = original;
            submitBtn.disabled = false;
        }
    });
}

// =====================================================
// INITIALIZATION
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
    initPreloader();

    const constellation = new ConstellationCanvas('constellationCanvas');
    new ThemeManager(() => {
        if (constellation && typeof constellation.readThemeColors === 'function') {
            constellation.readThemeColors();
        }
    });

    const typingEl = document.getElementById('typingText');
    if (typingEl) {
        new RoleTypewriter(typingEl, [
            'Full Stack Developer',
            'React & FastAPI Builder',
            'AI Web App Creator',
            'MCA Scholar'
        ]);
    }

    initCursorEffects();
    initTiltAndMagnetic();
    initScrollAndNav();
    initObservers();
    initSkillFilters();
    initProjectModal();
    initUtilities();
    initContactForm();
});
