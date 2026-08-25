/**
 * SHREYA DHINGRA - PERSONAL PORTFOLIO SCRIPT
 * Pure Vanilla JavaScript (ES6+)
 * Hand-crafted animations, smooth scrolling, ambient canvas, interactive cards, and modal handling
 */

document.addEventListener('DOMContentLoaded', () => {

    // Initialize all modules
    initCustomCursor();
    initAmbientCanvas();
    initScrollProgress();
    initNavbar();
    initScrollReveal();
    initCounterStats();
    initSkillFilters();
    initCard3DTilt();
    initProjectModal();
    initContactForm();
    initBackToTop();
    initResumeDownload();

    /* ==========================================================================
       01. CUSTOM CURSOR
       ========================================================================== */
    function initCustomCursor() {
        const cursorDot = document.getElementById('cursor-dot');
        const cursorOutline = document.getElementById('cursor-outline');

        if (!cursorDot || !cursorOutline || window.innerWidth <= 768) return;

        let mouseX = 0, mouseY = 0;
        let outlineX = 0, outlineY = 0;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Fast move for center dot
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        });

        // Smooth outline animation loop (lerp)
        function animateCursor() {
            outlineX += (mouseX - outlineX) * 0.2;
            outlineY += (mouseY - outlineY) * 0.2;

            cursorOutline.style.left = `${outlineX}px`;
            cursorOutline.style.top = `${outlineY}px`;

            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Add hover effect state to interactive items
        const hoverTargets = document.querySelectorAll('a, button, input, textarea, .skill-card, .edu-card, .timeline-card, .cert-card, .filter-btn');
        hoverTargets.forEach(target => {
            target.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
            target.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
        });
    }

    /* ==========================================================================
       02. AMBIENT BACKGROUND CANVAS PARTICLES
       ========================================================================== */
    function initAmbientCanvas() {
        const canvas = document.getElementById('ambient-canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const particles = [];
        const particleCount = Math.min(Math.floor(width / 25), 45);

        class Particle {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.radius = Math.random() * 2 + 0.5;
                this.vx = (Math.random() - 0.5) * 0.3;
                this.vy = (Math.random() - 0.5) * 0.3;
                this.alpha = Math.random() * 0.5 + 0.1;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(245, 163, 153, ${this.alpha})`;
                ctx.shadowBlur = 10;
                ctx.shadowColor = 'rgba(245, 163, 153, 0.4)';
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function render() {
            ctx.clearRect(0, 0, width, height);

            // Connect nearby particles with delicate lines
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();

                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 130) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(245, 163, 153, ${0.15 * (1 - dist / 130)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }

            requestAnimationFrame(render);
        }
        render();

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });
    }

    /* ==========================================================================
       03. SCROLL PROGRESS BAR
       ========================================================================== */
    function initScrollProgress() {
        const progressBar = document.getElementById('scroll-progress');
        if (!progressBar) return;

        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + '%';
        });
    }

    /* ==========================================================================
       04. NAVIGATION & MOBILE DRAWER
       ========================================================================== */
    function initNavbar() {
        const navbar = document.getElementById('navbar');
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('section[id]');

        // Sticky Navbar background on scroll
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            // Scrollspy active menu highlighting
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 120;
                const sectionHeight = section.clientHeight;
                if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });

        // Hamburger menu toggle
        if (hamburger && navMenu) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });

            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });
        }
    }

    /* ==========================================================================
       05. SCROLL REVEAL ANIMATION
       ========================================================================== */
    function initScrollReveal() {
        const revealItems = document.querySelectorAll('.reveal-item');

        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger sibling elements reveal
                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                    }, index * 80);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        revealItems.forEach(item => observer.observe(item));
    }

    /* ==========================================================================
       06. COUNTER ANIMATION FOR STATS
       ========================================================================== */
    function initCounterStats() {
        const statCounts = document.querySelectorAll('.stat-count');

        const observerOptions = { threshold: 0.5 };
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.getAttribute('data-target'));
                    animateCountUp(entry.target, target);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        statCounts.forEach(counter => observer.observe(counter));

        function animateCountUp(element, target) {
            let start = 0;
            const duration = 1500;
            const stepTime = Math.abs(Math.floor(duration / target));
            
            const timer = setInterval(() => {
                start += Math.ceil(target / 40);
                if (start >= target) {
                    element.textContent = target;
                    clearInterval(timer);
                } else {
                    element.textContent = start;
                }
            }, stepTime);
        }
    }

    /* ==========================================================================
       07. SKILL CATEGORY FILTERING
       ========================================================================== */
    function initSkillFilters() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const skillCards = document.querySelectorAll('.skill-card');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                skillCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    if (filterValue === 'all' || category === filterValue) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.9)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 200);
                    }
                });
            });
        });
    }

    /* ==========================================================================
       08. INTERACTIVE 3D TILT EFFECT
       ========================================================================== */
    function initCard3DTilt() {
        const cards = document.querySelectorAll('.project-editorial-card, .edu-card, .cert-card, .stat-box');

        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = (y - centerY) / 25;
                const rotateY = (centerX - x) / 25;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
            });
        });
    }

    /* ==========================================================================
       09. PROJECT ARCHITECTURE MODAL
       ========================================================================== */
    function initProjectModal() {
        const openBtn = document.getElementById('open-project-modal');
        const modal = document.getElementById('project-modal');
        const closeBtn = document.getElementById('close-modal-btn');
        const modalCloseAction = document.getElementById('modal-close-action');

        if (!openBtn || !modal) return;

        function openModal() {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeModal() {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        openBtn.addEventListener('click', openModal);
        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        if (modalCloseAction) modalCloseAction.addEventListener('click', closeModal);

        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
        });
    }

    /* ==========================================================================
       10. CONTACT FORM HANDLING WITH TOAST FEEDBACK
       ========================================================================== */
    function initContactForm() {
        const contactForm = document.getElementById('contact-form');
        const submitBtn = document.getElementById('submit-form-btn');

        if (!contactForm) return;

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !subject || !message) {
                showToast('Please fill out all form fields.', 'error');
                return;
            }

            // Simulate sending feedback state
            const originalBtnHTML = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> <span>Sending...</span>`;

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHTML;
                contactForm.reset();
                showToast(`Thank you, ${name}! Your message has been sent successfully to Shreya.`, 'success');
            }, 1200);
        });
    }

    /* Helper function for Toast Notifications */
    function showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        const icon = type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation';
        toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;

        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            toast.style.transition = '0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }

    /* ==========================================================================
       11. BACK TO TOP BUTTON
       ========================================================================== */
    function initBackToTop() {
        const backToTopBtn = document.getElementById('back-to-top-btn');
        if (!backToTopBtn) return;

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* ==========================================================================
       12. RESUME DOWNLOAD HANDLER
       ========================================================================== */
    function initResumeDownload() {
        const downloadBtn = document.getElementById('download-cv-btn');
        if (!downloadBtn) return;

        downloadBtn.addEventListener('click', () => {
            showToast('Initiating Shreya Dhingra Resume download / print preview...', 'success');
            // Trigger window print as quick resume view or open direct download
            setTimeout(() => {
                window.print();
            }, 800);
        });
    }

});
