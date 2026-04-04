/* ========================================
   ANSU MARIA BENNY — PORTFOLIO SCRIPTS
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ====== NAVBAR SCROLL EFFECT ======
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    function handleNavScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    // Active nav link on scroll
    function updateActiveNav() {
        const scrollPos = window.scrollY + 100;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', () => {
        handleNavScroll();
        updateActiveNav();
        handleBackToTop();
    });

    // ====== HAMBURGER MENU ======
    const hamburger = document.getElementById('hamburger');
    const navLinksContainer = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinksContainer.classList.toggle('mobile-open');
    });

    // Close mobile menu on link click
    navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinksContainer.classList.remove('mobile-open');
        });
    });

    // ====== SMOOTH SCROLLING (for browsers without CSS support) ======
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = target.offsetTop - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ====== STATS COUNTER ANIMATION ======
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsCounted = false;

    function animateStats() {
        if (statsCounted) return;
        const statsBar = document.querySelector('.stats-bar');
        if (!statsBar) return;

        const rect = statsBar.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            statsCounted = true;
            statNumbers.forEach(num => {
                const target = parseInt(num.getAttribute('data-target'));
                const duration = 1500;
                const step = target / (duration / 16);
                let current = 0;

                const counter = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        num.textContent = target;
                        clearInterval(counter);
                    } else {
                        num.textContent = Math.floor(current);
                    }
                }, 16);
            });
        }
    }

    window.addEventListener('scroll', animateStats);
    animateStats(); // Check on load too

    // ====== TESTIMONIAL SLIDER ======
    const track = document.getElementById('testimonialTrack');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    const totalSlides = dots.length;

    function goToSlide(index) {
        currentSlide = index;
        track.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            goToSlide(parseInt(dot.getAttribute('data-index')));
        });
    });

    // Auto-advance testimonials
    setInterval(() => {
        goToSlide((currentSlide + 1) % totalSlides);
    }, 5000);

    // ====== SCROLL REVEAL ANIMATION ======
    function addRevealClass() {
        const revealElements = [
            '.about-card',
            '.process-card',
            '.portfolio-card',
            '.skill-card',
            '.testimonial-slider',
            '.contact-card',
            '.stats-bar',
            '.timeline-item',
            '.timeline-column'
        ];

        revealElements.forEach(selector => {
            document.querySelectorAll(selector).forEach((el, index) => {
                if (!el.classList.contains('reveal') && !el.classList.contains('reveal-left') && !el.classList.contains('reveal-right')) {
                    // Alternate sliding from left and right
                    if (index % 2 === 0) {
                        el.classList.add('reveal-left');
                    } else {
                        el.classList.add('reveal-right');
                    }
                }
            });
        });
    }

    addRevealClass();

    function revealOnScroll() {
        document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if (rect.top < windowHeight - 80) {
                el.classList.add('revealed');
            }
        });
    }

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Check on load

    // ====== BACK TO TOP BUTTON ======
    const backToTop = document.getElementById('backToTop');

    function handleBackToTop() {
        if (window.scrollY > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ====== CONTACT FORM ======
    const form = document.getElementById('contactForm');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            showFormMessage('Please fill in all required fields.', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showFormMessage('Please enter a valid email address.', 'error');
            return;
        }

        // Netlify Form Submission
        const btn = form.querySelector('.btn-submit');
        const originalBtnText = btn.innerHTML;

        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        btn.disabled = true;

        const formData = new FormData(form);

        fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(formData).toString(),
        })
            .then(() => {
                showFormMessage('Thank you! Your message has been sent successfully.', 'success');
                form.reset();
            })
            .catch((error) => {
                showFormMessage('Sorry, there was an error sending your message. Please try again.', 'error');
                console.error(error);
            })
            .finally(() => {
                btn.innerHTML = originalBtnText;
                btn.disabled = false;
            });
    });

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function showFormMessage(msg, type) {
        // Remove existing message
        const existing = form.querySelector('.form-message');
        if (existing) existing.remove();

        const div = document.createElement('div');
        div.className = `form-message form-message-${type}`;
        div.style.cssText = `
            padding: 12px 18px;
            border-radius: 8px;
            font-size: 0.88rem;
            margin-bottom: 15px;
            animation: slideDown 0.3s ease;
            ${type === 'success'
                ? 'background: #d1fae5; color: #065f46; border: 1px solid #a7f3d0;'
                : 'background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5;'
            }
        `;
        div.textContent = msg;
        form.insertBefore(div, form.firstChild);

        setTimeout(() => {
            if (div.parentNode) div.remove();
        }, 4000);
    }

    // ====== TYPED TEXT EFFECT IN HERO ======
    const heroGreeting = document.querySelector('.hero-greeting');
    if (heroGreeting) {
        const roles = ['Full-Stack Developer', 'MCA Graduate', 'MERN Stack Developer', 'AI Enthusiast'];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        // Create the typed element
        const typedSpan = document.createElement('span');
        typedSpan.className = 'typed-role';
        typedSpan.style.cssText = `
            display: block;
            color: #7c3aed;
            font-weight: 600;
            font-size: 1rem;
            margin-top: 6px;
            min-height: 1.5em;
        `;

        // Add cursor
        const cursor = document.createElement('span');
        cursor.style.cssText = `
            display: inline-block;
            width: 2px;
            height: 1.1em;
            background: #7c3aed;
            margin-left: 2px;
            animation: blink 0.8s infinite;
            vertical-align: text-bottom;
        `;

        // Add blink animation
        const style = document.createElement('style');
        style.textContent = '@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }';
        document.head.appendChild(style);

        typedSpan.appendChild(document.createTextNode(''));
        typedSpan.appendChild(cursor);

        // Insert after hero greeting
        heroGreeting.parentNode.insertBefore(typedSpan, heroGreeting.nextSibling);

        function typeEffect() {
            const currentRole = roles[roleIndex];
            const textNode = typedSpan.firstChild;

            if (isDeleting) {
                textNode.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
            } else {
                textNode.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
            }

            let speed = isDeleting ? 40 : 80;

            if (!isDeleting && charIndex === currentRole.length) {
                speed = 2000; // Pause at end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                speed = 400;
            }

            setTimeout(typeEffect, speed);
        }

        setTimeout(typeEffect, 1000);
    }

    // ====== DISABLE IMAGE SAVING / RIGHT CLICK ======
    document.addEventListener('contextmenu', function(e) {
        if (e.target.nodeName === 'IMG' || e.target.closest('.hero-avatar') || e.target.closest('.about-photo')) {
            e.preventDefault();
        }
    });

});
