/* 
   ==========================================================================
   Rishi Kumar Singh - Developer Portfolio Logic
   ========================================================================== 
*/

document.addEventListener('DOMContentLoaded', () => {
    // 1. Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // 2. Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const links = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // 3. Navbar Scroll Effect & Scroll Progress
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scroll-progress');

    window.addEventListener('scroll', () => {
        // Navbar styling
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Scroll progress bar
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        scrollProgress.style.width = scrolled + '%';

        // 4. Active Nav Link on Scroll
        let current = '';
        const sections = document.querySelectorAll('.section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 5. Typing Animation
    const typedTextSpan = document.getElementById('typed-text');
    const textArray = [
        "Computer Science Engineer",
        "Web Developer",
        "Problem Solver",
        "Tech Enthusiast"
    ];
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000; // Delay between current and next text
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingDelay + 1100);
        }
    }

    // Start typing effect after initial delay
    setTimeout(type, 1500);

    // 6. Intersection Observer for Scroll Animations & Skill Bars
    const revealElements = document.querySelectorAll('.reveal');
    const skillBars = document.querySelectorAll('.progress-bar');
    
    // Observer for reveal elements
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Observer for skill bars specifically
    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const targetWidth = bar.getAttribute('data-width');
                // Small delay for better visual effect
                setTimeout(() => {
                    bar.style.width = targetWidth;
                }, 300);
                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => skillObserver.observe(bar));

    // 7. Theme Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Check for saved theme preference or use system preference
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('portfolio-theme');
    
    // Default to dark mode (per user request) unless explicitly saved as light
    if (savedTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        
        if (currentTheme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('portfolio-theme', 'light');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            document.documentElement.removeAttribute('data-theme'); // default is dark
            localStorage.setItem('portfolio-theme', 'dark');
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    });

    // 8. Contact Form Handling (Prevent default submission)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;
            
            // Visual feedback 
            btn.innerHTML = '<span>Message Sent!</span> <i class="fa-solid fa-check"></i>';
            btn.style.background = 'var(--gradient-2)';
            
            // Reset form
            setTimeout(() => {
                contactForm.reset();
                btn.innerHTML = originalText;
                btn.style.background = '';
            }, 3000);
        });
    }

    // 9. Particle Background Canvas
    const canvas = document.getElementById('bg-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let particleCount = 50;

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            // Adjust particle count based on screen size
            particleCount = Math.floor(window.innerWidth / 25);
            initParticles();
        }

        window.addEventListener('resize', resizeCanvas);

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.1;
                this.speedX = Math.random() * 0.5 - 0.25;
                this.speedY = Math.random() * 0.5 - 0.25;
                // Determine color based on theme
                const isLight = document.documentElement.getAttribute('data-theme') === 'light';
                // Use theme accent colors for particles
                const colors = isLight 
                    ? ['rgba(0, 240, 255, 0.3)', 'rgba(112, 0, 255, 0.3)'] 
                    : ['rgba(0, 240, 255, 0.4)', 'rgba(112, 0, 255, 0.4)', 'rgba(255, 0, 85, 0.4)'];
                this.color = colors[Math.floor(Math.random() * colors.length)];
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Bounce off edges
                if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
                if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
        }

        function initParticles() {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
                
                // Draw connecting lines
                for (let j = i; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < 120) {
                        ctx.beginPath();
                        const opacity = 1 - (distance / 120);
                        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
                        ctx.strokeStyle = isLight ? `rgba(112, 0, 255, ${opacity * 0.1})` : `rgba(0, 240, 255, ${opacity * 0.15})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateParticles);
        }

        resizeCanvas();
        animateParticles();
        
        // Listen for theme changes to re-init particles for better contrast
        themeToggle.addEventListener('click', () => {
            initParticles();
        });
    }

    // 10. Placeholder Links Handler & Toast Notification
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    let toastTimeout;

    function showToast(message) {
        if (!toast) return;
        toastMessage.textContent = message;
        toast.classList.add('show');
        
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    const placeholderLinks = document.querySelectorAll('a[href="#"]');
    placeholderLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const ariaLabel = link.getAttribute('aria-label');
            const text = link.textContent.trim();
            
            if (ariaLabel && ariaLabel.includes('GitHub')) {
                showToast("GitHub repository link coming soon!");
            } else if (ariaLabel && ariaLabel.includes('Live Demo')) {
                showToast("Live project demo coming soon!");
            } else if (text && text.includes('Resume')) {
                showToast("Resume download will be available soon!");
            } else {
                showToast("This feature will be updated soon!");
            }
        });
    });

    // 11. Certificate Modal Logic
    const certModal = document.getElementById('cert-modal');
    const closeModalBtn = document.getElementById('close-modal');
    const certItems = document.querySelectorAll('.cert-item');
    
    const modalCertIcon = document.getElementById('modal-cert-icon');
    const modalCertTitle = document.getElementById('modal-cert-title');
    const modalCertImgContainer = document.getElementById('modal-cert-img-container');
    const modalCertImg = document.getElementById('modal-cert-img');
    const modalCertPdf = document.getElementById('modal-cert-pdf');
    const modalCertPlaceholder = document.getElementById('modal-cert-placeholder');

    function openModal(iconHTML, titleText, imagePath) {
        modalCertIcon.innerHTML = iconHTML;
        modalCertTitle.textContent = titleText;
        
        // Handle images / PDFs
        if (imagePath && imagePath.trim() !== "") {
            modalCertImgContainer.style.display = "block";
            modalCertPlaceholder.style.display = "none";
            
            if (imagePath.toLowerCase().endsWith('.pdf')) {
                // Determine screen width to render PDF nicely
                modalCertImg.style.display = "none";
                modalCertPdf.style.display = "block";
                modalCertPdf.src = imagePath + "#toolbar=0&navpanes=0&scrollbar=0";
            } else {
                modalCertPdf.style.display = "none";
                modalCertImg.style.display = "block";
                modalCertImg.src = imagePath;
            }
        } else {
            // If the certificate just uses a placeholder
            modalCertImgContainer.style.display = "none";
            modalCertPlaceholder.style.display = "flex";
        }

        certModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling in background
    }

    function closeModal() {
        certModal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
        // reset src after closing to avoid flashes
        setTimeout(() => { 
            modalCertImg.src = ""; 
            modalCertPdf.src = "";
        }, 500); 
    }

    certItems.forEach(item => {
        item.addEventListener('click', () => {
            const iconHTML = item.querySelector('i').outerHTML;
            const titleText = item.textContent.trim();
            const imagePath = item.getAttribute('data-image');
            openModal(iconHTML, titleText, imagePath);
        });
        
        // Accessibility: allow opening with Enter key
        item.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const iconHTML = item.querySelector('i').outerHTML;
                const titleText = item.textContent.trim();
                const imagePath = item.getAttribute('data-image');
                openModal(iconHTML, titleText, imagePath);
            }
        });
    });

    closeModalBtn.addEventListener('click', closeModal);

    // Close modal when clicking outside of the modal content
    certModal.addEventListener('click', (e) => {
        if (e.target === certModal) {
            closeModal();
        }
    });

    // Close modal on Escape key press
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && certModal.classList.contains('active')) {
            closeModal();
        }
    });
});
