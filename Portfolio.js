/**
 * Sabarinathan K - Portfolio Interactions & Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------------------
    // 1. Dynamic Typewriter Effect for Hero Headline
    // -------------------------------------------------------------------------
    const roles = [
        "Full-Stack Developer",
        "React & React Native Engineer",
        "Java & Spring Boot Developer",
        "TypeScript & Node.js Specialist",
        "Fintech & HR Tech Builder",
        "Agile Scrum Master"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const roleElement = document.getElementById('role-text');

    function typeEffect() {
        if (!roleElement) return;

        const currentRole = roles[roleIndex];

        if (isDeleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        const currentText = currentRole.substring(0, charIndex);

        // Highlight last word with gradient text if more than 1 word
        const words = currentText.split(' ');
        if (words.length > 1 && currentText.endsWith(words[words.length - 1])) {
            const lastWord = words.pop();
            const prefix = words.join(' ');
            roleElement.innerHTML = `${prefix} <span class="role-text">${lastWord}</span>`;
        } else {
            roleElement.innerHTML = currentText;
        }

        let typeSpeed = isDeleting ? 35 : 85;

        if (!isDeleting && charIndex === currentRole.length) {
            typeSpeed = 4000; // Hold on completed title for 4s
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 350; // Pause briefly before starting next title
        }

        setTimeout(typeEffect, typeSpeed);
    }

    typeEffect();

    // -------------------------------------------------------------------------
    // 2. Sticky Header Shadow on Scroll
    // -------------------------------------------------------------------------
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            header?.classList.add('scrolled');
        } else {
            header?.classList.remove('scrolled');
        }
    }, { passive: true });

    // -------------------------------------------------------------------------
    // 3. Mobile Navigation Menu Toggle
    // -------------------------------------------------------------------------
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isOpened = navMenu.classList.toggle('mobile-open');
            mobileToggle.classList.toggle('active', isOpened);
            mobileToggle.setAttribute('aria-expanded', isOpened ? 'true' : 'false');
        });

        // Close mobile menu on clicking any navigation link
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('mobile-open');
                mobileToggle.classList.remove('active');
                mobileToggle.setAttribute('aria-expanded', 'false');
            });
        });

        // Close on clicking outside
        document.addEventListener('click', (e) => {
            if (!header.contains(e.target) && navMenu.classList.contains('mobile-open')) {
                navMenu.classList.remove('mobile-open');
                mobileToggle.classList.remove('active');
                mobileToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // -------------------------------------------------------------------------
    // 4. ScrollSpy - Active Navbar Link on Scroll
    // -------------------------------------------------------------------------
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveNavLink() {
        const scrollPosition = window.scrollY + 120;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPosition >= top && scrollPosition < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavLink, { passive: true });

    // -------------------------------------------------------------------------
    // 5. Project Filtering Functionality
    // -------------------------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active state on button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category') || '';
                if (filterValue === 'all' || category.includes(filterValue)) {
                    card.style.display = 'flex';
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                } else {
                    card.style.display = 'none';
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                }
            });
        });
    });

    // -------------------------------------------------------------------------
    // 6. Copy Email to Clipboard with Toast Notification
    // -------------------------------------------------------------------------
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const toast = document.getElementById('toast');

    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2800);
    }

    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', async () => {
            const email = copyEmailBtn.getAttribute('data-copy');
            if (!email) return;

            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(email);
                } else {
                    // Fallback for older or non-https environments
                    const textarea = document.createElement('textarea');
                    textarea.value = email;
                    textarea.style.position = 'fixed';
                    textarea.style.opacity = '0';
                    document.body.appendChild(textarea);
                    textarea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textarea);
                }

                const label = copyEmailBtn.querySelector('.copy-label');
                if (label) {
                    const originalText = label.textContent;
                    label.textContent = 'Copied!';
                    setTimeout(() => {
                        label.textContent = originalText;
                    }, 2000);
                }

                showToast('Email address copied to clipboard!');
            } catch (err) {
                console.error('Failed to copy email:', err);
                showToast('Failed to copy email. Please copy manually.');
            }
        });
    }

    // -------------------------------------------------------------------------
    // 7. Back to Top Smooth Scroll
    // -------------------------------------------------------------------------
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
