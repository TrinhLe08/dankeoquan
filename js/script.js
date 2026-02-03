// js/script.js - Main JavaScript file

document.addEventListener('DOMContentLoaded', function () {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add active class to current nav item
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');

    window.addEventListener('scroll', function () {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollY >= (sectionTop - 100)) {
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

    // Add animation to elements when they come into view
    const animateOnScroll = function () {
        const elements = document.querySelectorAll('.fade-in, .about-image, .gallery-item');

        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;

            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Set initial state for animated elements
    document.querySelectorAll('.fade-in, .about-image, .gallery-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    // Run animation on scroll
    window.addEventListener('scroll', animateOnScroll);
    // Run once on load
    animateOnScroll();

    // Back to top button
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: #ff6b6b;
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 20px;
        display: none;
        z-index: 1000;
        box-shadow: 0 4px 15px rgba(255, 107, 107, 0.4);
        transition: all 0.3s ease;
    `;

    document.body.appendChild(backToTopBtn);

    backToTopBtn.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-3px)';
        this.style.boxShadow = '0 6px 20px rgba(255, 107, 107, 0.6)';
    });

    backToTopBtn.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 15px rgba(255, 107, 107, 0.4)';
    });

    backToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    window.addEventListener('scroll', function () {
        if (window.scrollY > 500) {
            backToTopBtn.style.display = 'flex';
            backToTopBtn.style.alignItems = 'center';
            backToTopBtn.style.justifyContent = 'center';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });

    // Mobile menu toggle
    const createMobileMenu = function () {
        if (window.innerWidth <= 768) {
            const navContainer = document.querySelector('.nav-container');
            const navLinks = document.querySelector('.nav-links');

            // Check if menu button already exists
            if (!document.querySelector('.menu-toggle')) {
                const menuToggle = document.createElement('button');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                menuToggle.className = 'menu-toggle';
                menuToggle.style.cssText = `
                    background: none;
                    border: none;
                    color: white;
                    font-size: 1.5rem;
                    cursor: pointer;
                    display: none;
                `;

                navContainer.insertBefore(menuToggle, navLinks);

                menuToggle.addEventListener('click', function () {
                    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
                    menuToggle.innerHTML = navLinks.style.display === 'flex' ?
                        '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
                });

                // Show menu toggle on mobile
                menuToggle.style.display = 'block';
                navLinks.style.display = 'none';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.right = '0';
                navLinks.style.background = '#333';
                navLinks.style.padding = '1rem';
                navLinks.style.gap = '0.5rem';
            }
        } else {
            // Reset for desktop
            const navLinks = document.querySelector('.nav-links');
            const menuToggle = document.querySelector('.menu-toggle');

            if (navLinks) {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'row';
                navLinks.style.position = 'static';
                navLinks.style.background = 'transparent';
                navLinks.style.padding = '0';
            }

            if (menuToggle) {
                menuToggle.style.display = 'none';
            }
        }
    };

    // Initialize mobile menu
    createMobileMenu();
    window.addEventListener('resize', createMobileMenu);

    // Add current year to footer
    const currentYear = new Date().getFullYear();
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        yearElement.innerHTML = yearElement.innerHTML.replace('2023', currentYear);
    }

    // Add loading animation
    const addLoadingAnimation = function () {
        const loader = document.createElement('div');
        loader.className = 'page-loader';
        loader.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: #f4f4f4;
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            transition: opacity 0.5s ease;
        `;

        loader.innerHTML = `
            <div class="loader-content" style="text-align: center;">
                <div class="lantern-loader" style="
                    width: 60px;
                    height: 90px;
                    margin: 0 auto 20px;
                    position: relative;
                    animation: rotateLoader 2s linear infinite;
                ">
                    <div style="
                        position: absolute;
                        width: 100%;
                        height: 100%;
                        border: 3px solid #ff6b6b;
                        border-radius: 10px;
                    "></div>
                </div>
                <p style="color: #333; font-weight: bold;">Đang tải đèn kéo quân...</p>
            </div>
        `;

        document.body.appendChild(loader);

        // Add CSS for loader animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes rotateLoader {
                from { transform: rotateY(0); }
                to { transform: rotateY(360deg); }
            }
        `;
        document.head.appendChild(style);

        // Remove loader after page loads
        window.addEventListener('load', function () {
            setTimeout(function () {
                loader.style.opacity = '0';
                setTimeout(function () {
                    loader.remove();
                }, 500);
            }, 1000);
        });
    };

    // Start loading animation
    addLoadingAnimation();

    // Add click sound effect for buttons
    const addSoundEffects = function () {
        const buttons = document.querySelectorAll('.btn, .control-btn');

        buttons.forEach(button => {
            button.addEventListener('click', function () {
                // Create click sound
                const audioContext = new (window.AudioContext || window.webkitAudioContext)();
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();

                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);

                oscillator.frequency.value = 800;
                oscillator.type = 'sine';

                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.1);
            });
        });
    };

    // Initialize sound effects
    addSoundEffects();

    // Theme toggle (light/dark mode)
    const createThemeToggle = function () {
        const themeToggle = document.createElement('button');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        themeToggle.className = 'theme-toggle';
        themeToggle.title = 'Chuyển đổi chế độ sáng/tối';
        themeToggle.style.cssText = `
            position: fixed;
            bottom: 90px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: #333;
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            font-size: 20px;
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            transition: all 0.3s ease;
        `;

        document.body.appendChild(themeToggle);

        // Load saved theme
        const savedTheme = localStorage.getItem('theme') || 'light';
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-theme');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }

        themeToggle.addEventListener('click', function () {
            document.body.classList.toggle('dark-theme');

            if (document.body.classList.contains('dark-theme')) {
                localStorage.setItem('theme', 'dark');
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            } else {
                localStorage.setItem('theme', 'light');
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            }
        });

        // Add dark theme styles
        const darkThemeStyles = document.createElement('style');
        darkThemeStyles.textContent = `
            .dark-theme {
                background: #121212;
                color: #e0e0e0;
            }
            
            .dark-theme .section {
                background: #1e1e1e;
            }
            
            .dark-theme .info-box,
            .dark-theme .gallery-item,
            .dark-theme .project {
                background: #2d2d2d;
                color: #e0e0e0;
            }
            
            .dark-theme h2,
            .dark-theme h3 {
                color: #ffffff;
            }
            
            .dark-theme .stat {
                background: #3d3d3d;
            }
            
            .dark-theme .theme-toggle {
                background: #ffd166;
                color: #333;
            }
        `;
        document.head.appendChild(darkThemeStyles);
    };

    // Initialize theme toggle
    createThemeToggle();

    console.log('Portfolio website loaded successfully!');
});