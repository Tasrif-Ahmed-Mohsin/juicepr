// 2Go Eye-Soothing Homepage JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu functionality with gentle animations
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
            
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    }

    // Smooth scrolling for navigation links with gentle easing
    const navigationLinks = document.querySelectorAll('.nav-link, .footer-nav a');
    
    navigationLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const headerHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
                
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    mobileMenuToggle.classList.remove('active');
                }
            }
        });
    });

    // Enhanced header scroll effect
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
        
        if (currentScroll > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
    });

    // Gentle CTA button handlers
    const ctaButtons = document.querySelectorAll('.btn-accent, .hero-cta, .nav-cta, .footer-cta, .btn-outline');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            this.style.transform = 'scale(0.96)';
            this.style.transition = 'transform 0.2s cubic-bezier(0.4, 0, 0.2, 1)';
            
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            
            const buttonText = this.textContent.trim();
            
            if (buttonText.includes('Explore') || buttonText.includes('Start')) {
                showNotification('Welcome to 2Go...', 'success');
            } else if (buttonText === 'Discover') {
                showNotification('Discovering gentle flavors...', 'info');
            } else if (buttonText === 'Learn More' || buttonText.includes('Learn')) {
                showNotification('Exploring mindful crafting...', 'info');
            } else if (buttonText.includes('Benefits')) {
                showNotification('Unveiling natural wellness...', 'success');
            }
        });
    });

    // Product card interactions
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        card.addEventListener('click', function() {
            const productName = this.querySelector('h3').textContent;
            showNotification(`Exploring ${productName} - crafted with care`, 'info');
        });
    });

    // Intersection observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                const childElements = entry.target.querySelectorAll('.product-card, .sourcing-item, .benefit-card, .feature');
                childElements.forEach((child, index) => {
                    setTimeout(() => {
                        child.style.opacity = '1';
                    }, index * 100);
                });
            }
        });
    }, observerOptions);

    const sectionsToAnimate = document.querySelectorAll('.section-animate');
    sectionsToAnimate.forEach(section => {
        observer.observe(section);
    });

    // Dynamic styles
    const style = document.createElement('style');
    style.textContent = `
        .section-animate {
            opacity: 0;
            transform: translateY(40px);
            transition: all 1.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .section-animate.animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        .navbar.scrolled {
            background: linear-gradient(135deg, rgba(184, 212, 194, 0), rgba(168, 205, 184, 0));
            backdrop-filter: blur(20px);
            box-shadow: 0 8px 32px rgba(184, 212, 194, 0.0);
        }
        
        .nav-links.active {
            display: flex;
            position: fixed;
            top: 80px;
            left: 0;
            right: 0;
            background: linear-gradient(135deg, var(--brand-secondary), #A8CDB8);
            flex-direction: column;
            padding: 30px 20px;
            box-shadow: 0 8px 32px rgba(184, 212, 194, 0.4);
            border-radius: 0 0 20px 20px;
            backdrop-filter: blur(20px);
        }
        
        .nav-links.active .nav-link {
            padding: 15px 20px;
            margin: 5px 0;
            border-radius: 15px;
            background: rgba(255, 255, 255, 0.2);
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .mobile-menu-toggle.active span:nth-child(1) {
            transform: rotate(45deg) translate(6px, 6px);
        }
        
        .mobile-menu-toggle.active span:nth-child(2) {
            opacity: 0;
        }
        
        .mobile-menu-toggle.active span:nth-child(3) {
            transform: rotate(-45deg) translate(6px, -6px);
        }

        .notification {
            position: fixed;
            top: 30px;
            right: 30px;
            padding: 14px 20px;
            background: rgba(255,255,255,.1);
            color: white;
            border-radius: 12px;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
            z-index: 9999;
            transform: translateX(400px);
            transition: transform 0.3s ease-out;
            font-weight: 500;
            font-size: 14px;
            max-width: 280px;
            backdrop-filter: blur(10px);
            cursor: pointer;
            line-height: 1.4;
        }

        .notification.show {
            transform: translateX(0);
        }

        .notification.info {
            background: rgba(255,255,255,.1);
        }

        .notification.success {
            background: rgba(255,255,255,.1);
        }

        @media (max-width: 768px) {
            .notification {
                top: 10px;
                right: 10px;
                max-width: 260px;
                padding: 10px 16px;
                font-size: 13px;
                border-radius: 10px;
                box-shadow: 0 3px 12px rgba(255,255,255,.1);
            }
        }

        @media (max-width: 480px) {
            .notification {
                top: 5px;
                right: 5px;
                left: 5px;
                max-width: none;
                width: calc(100% - 10px);
                padding: 8px 12px;
                font-size: 12px;
                border-radius: 8px;
                font-weight: 400;
                min-height: auto;
                display: flex;
                align-items: center;
                justify-content: center;
                text-align: center;
                box-shadow: 0 2px 8px rgba(255,255,255,.1);
                transform: translateY(-100px);
                transition: transform 0.25s ease-out;
            }
            
            .notification.show {
                transform: translateY(0);
            }
        }

        @media (max-width: 320px) {
            .notification {
                padding: 6px 10px;
                font-size: 11px;
                border-radius: 6px;
            }
        }
        
        .product-card,
        .sourcing-item,
        .benefit-card,
        .feature {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
    `;
    document.head.appendChild(style);

    // Notification system
    function showNotification(message, type = 'info') {
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.classList.remove('show');
            setTimeout(() => {
                existingNotification.remove();
            }, 500);
        }
        
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 500);
        }, 1500);
    }

    // Parallax effect for hero section (updated for split layout)
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const heroContent = document.querySelector('.hero-content');
        const heroImage = document.querySelector('.hero-image');
        
        if (heroContent && heroImage && scrolled < window.innerHeight) {
            const rate = scrolled * -0.3;
            heroContent.style.transform = `translateY(${rate * 0.3}px)`;
            heroImage.style.transform = `translateY(${rate * 0.5}px)`;
        }
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    });

    // Feature interactions
    const features = document.querySelectorAll('.feature');
    features.forEach(feature => {
        feature.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-6px) scale(1.05)';
            this.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        feature.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Loading states for buttons
    function addGentleLoadingState(button) {
        const originalText = button.textContent;
        const originalBg = button.style.background;
        
        button.textContent = 'Processing...';
        button.disabled = true;
        button.style.opacity = '0.7';
        button.style.cursor = 'not-allowed';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
            button.style.opacity = '';
            button.style.cursor = '';
            button.style.background = originalBg;
        }, 2500);
    }

    // Form submission handling
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const submitButton = form.querySelector('button[type="submit"]');
            if (submitButton) {
                addGentleLoadingState(submitButton);
            }
            showNotification('Thank you for reaching out. We appreciate your interest! 🌿', 'success');
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            showNotification('Menu closed', 'info');
        }
        
        if (e.key === 'Enter' && e.target.classList.contains('btn')) {
            e.target.style.transform = 'scale(0.95)';
            setTimeout(() => {
                e.target.style.transform = '';
                e.target.click();
            }, 150);
        }
    });

    // Preload images
    function preloadImages() {
        const imageUrls = [];
        imageUrls.forEach(url => {
            const img = new Image();
            img.src = url;
        });
    }
    preloadImages();

    // Progressive enhancement for scrolling sections
    const lazyElements = document.querySelectorAll('.benefit-card, .sourcing-item, .product-card');
    
    const lazyObserver = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 150);
                lazyObserver.unobserve(entry.target);
            }
        });
    });

    lazyElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(25px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        lazyObserver.observe(el);
    });

    // Touch gestures for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    let touchStartY = 0;
    let touchEndY = 0;

    document.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    });

    document.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        touchEndY = e.changedTouches[0].screenY;
        handleGentleSwipe();
    });

    function handleGentleSwipe() {
        const swipeThreshold = 60;
        const verticalThreshold = 100;
        
        if (Math.abs(touchStartY - touchEndY) < verticalThreshold) {
            if (touchEndX < touchStartX - swipeThreshold) {
                if (window.innerWidth <= 768 && navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    mobileMenuToggle.classList.remove('active');
                    showNotification('Menu closed', 'info');
                }
            }
            
            if (touchEndX > touchStartX + swipeThreshold) {
                if (window.innerWidth <= 768) {
                    showNotification('Swipe left to navigate', 'info');
                }
            }
        }
    }

    // Scroll experience
    let isScrolling;
    window.addEventListener('scroll', function() {
        window.clearTimeout(isScrolling);
        
        isScrolling = setTimeout(function() {
            const scrollPosition = window.pageYOffset;
            const windowHeight = window.innerHeight;
            const sections = document.querySelectorAll('section');
            
            sections.forEach((section, index) => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                
                if (scrollPosition >= sectionTop - windowHeight/2 && 
                    scrollPosition < sectionTop + sectionHeight - windowHeight/2) {
                    // Section is in view
                }
            });
        }, 66);
    });

    // Initialize
    setTimeout(() => {
        console.log('2Go wellness website initialized with gentle care! 🌿');
        showNotification('Welcome to 2Go 🥤✨', 'success');
    }, 800);

    // Breathing animation for hero
    const heroLogo = document.querySelector('.hero-logo');
    if (heroLogo) {
        setTimeout(() => {
            heroLogo.style.animation = 'gentle-pulse 4s ease-in-out infinite';
        }, 1500);
    }

    const breathingStyle = document.createElement('style');
    breathingStyle.textContent = `
        @keyframes gentle-pulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.02); opacity: 0.95; }
        }
        
        .juice-glass { animation: gentle-glow 6s ease-in-out infinite; }
        
        @keyframes gentle-glow {
            0%, 100% { box-shadow: 0 15px 40px rgba(0,0,0,0.3); }
            50% { box-shadow: 0 15px 40px rgba(0,0,0,0.3), 0 0 30px rgba(245, 197, 160, 0.3); }
        }
    `;
    document.head.appendChild(breathingStyle);

    // Focus management for accessibility
    const focusableElements = document.querySelectorAll('button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])');
    
    focusableElements.forEach(el => {
        el.addEventListener('focus', function() {
            this.style.outline = '3px solid rgba(245, 197, 160, 0.6)';
            this.style.outlineOffset = '2px';
        });
        
        el.addEventListener('blur', function() {
            this.style.outline = '';
            this.style.outlineOffset = '';
        });
    });

    // =============================================
    // PRODUCT SHOWCASE
    // =============================================
    class ProductShowcase {
        constructor() {
            this.currentIndex = 0;
            this.totalProducts = 4;
            this.autoPlayInterval = null;
            this.progressInterval = null;
            this.autoPlayDuration = 2500;
            this.isPlaying = true;
            this.isPaused = false;
            this.isTransitioning = false;

            this.products = [
                {
                    id: 1,
                    name: "Watermelon Splash",
                    description: "Cool, crisp, and incredibly refreshing — pure watermelon juice squeezed from sun-ripened melons",
                    colors: { primary: "#FADADD", secondary: "#E8474C", text: "#8B1A1A" },
                    elements: "watermelon seeds"
                },
                {
                    id: 2,
                    name: "Pineapple Bliss",
                    description: "Tropical sunshine bottled to perfection with golden pineapple juice",
                    colors: { primary: "#FFF4C2", secondary: "#F5B731", text: "#7A5A00" },
                    elements: "pineapple chunks"
                },
                {
                    id: 3,
                    name: "Lemon-Guava Twist",
                    description: "A zesty duo — bright lemon meets creamy guava in a perfectly balanced fusion",
                    colors: { primary: "#F0FAD2", secondary: "#A8D86E", text: "#3D5A1E" },
                    elements: "lemon slices"
                },
                {
                    id: 4,
                    name: "FruitFizz",
                    description: "All your favorite fruits meet sparkling bubbles — a lively, effervescent blend",
                    colors: { primary: "#FFE0CC", secondary: "#E8774C", text: "#7A2E00" },
                    elements: "fizz bubbles"
                }
            ];

            this.init();
        }

        init() {
            this.bindEvents();
            this.updateProductTheme(0);
            this.updateFloatingElements(0);
            this.updateDotIndicators(0);
            this.startAutoPlay();
            this.startProgressBar();
        }

        bindEvents() {
            const prevBtn = document.getElementById('prevBtn');
            const nextBtn = document.getElementById('nextBtn');
            
            if (prevBtn) {
                prevBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    this.goToPrevious();
                });
            }
            
            if (nextBtn) {
                nextBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    this.goToNext();
                });
            }

            const dotContainer = document.getElementById('dotIndicators');
            if (dotContainer) {
                dotContainer.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    if (e.target.classList.contains('dot')) {
                        const index = parseInt(e.target.getAttribute('data-index'));
                        if (!isNaN(index)) {
                            this.goToSlide(index);
                        }
                    }
                });
            }

            const showcaseContainer = document.querySelector('.showcase-container');
            if (showcaseContainer) {
                showcaseContainer.addEventListener('mouseenter', () => this.pauseAutoPlay());
                showcaseContainer.addEventListener('mouseleave', () => this.resumeAutoPlay());
            }

            document.addEventListener('keydown', (e) => {
                const productSection = document.getElementById('products');
                if (!productSection) return;
                
                const rect = productSection.getBoundingClientRect();
                const isInView = rect.top < window.innerHeight && rect.bottom > 0;
                
                if (!isInView) return;
                
                if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    this.goToPrevious();
                } else if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    this.goToNext();
                }
            });

            this.addTouchSupport();
        }

        addTouchSupport() {
            const showcase = document.getElementById('productShowcase');
            if (!showcase) return;
            
            let startX = 0;
            let startY = 0;

            showcase.addEventListener('touchstart', (e) => {
                startX = e.touches[0].clientX;
                startY = e.touches[0].clientY;
            }, { passive: true });

            showcase.addEventListener('touchend', (e) => {
                const endX = e.changedTouches[0].clientX;
                const endY = e.changedTouches[0].clientY;
                
                const deltaX = endX - startX;
                const deltaY = endY - startY;
                
                if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
                    if (deltaX > 0) {
                        this.goToPrevious();
                    } else {
                        this.goToNext();
                    }
                }
            }, { passive: true });
        }

        goToNext() {
            if (this.isTransitioning) return;
            const nextIndex = (this.currentIndex + 1) % this.totalProducts;
            this.slideToProduct(nextIndex);
        }

        goToPrevious() {
            if (this.isTransitioning) return;
            const prevIndex = (this.currentIndex - 1 + this.totalProducts) % this.totalProducts;
            this.slideToProduct(prevIndex);
        }

        goToSlide(index) {
            if (index === this.currentIndex || this.isTransitioning) return;
            this.slideToProduct(index);
        }

        slideToProduct(targetIndex) {
            if (this.isTransitioning || targetIndex === this.currentIndex) return;

            this.isTransitioning = true;
            
            const slides = document.querySelectorAll('.product-slide');
            const currentSlide = slides[this.currentIndex];
            const nextSlide = slides[targetIndex];

            if (!currentSlide || !nextSlide) {
                this.isTransitioning = false;
                return;
            }

            const goingForward = targetIndex > this.currentIndex || 
                (this.currentIndex === this.totalProducts - 1 && targetIndex === 0);

            slides.forEach(slide => {
                slide.classList.remove('slide-out-right', 'slide-out-left', 'slide-in-left', 'slide-in-right', 'transitioning');
            });

            nextSlide.style.transition = 'none';
            if (goingForward) {
                nextSlide.style.transform = 'translateX(100%)';
            } else {
                nextSlide.style.transform = 'translateX(-100%)';
            }
            nextSlide.style.opacity = '1';
            nextSlide.classList.add('active');

            nextSlide.offsetHeight;

            const transitionCSS = 'all 0.7s cubic-bezier(0.23, 1, 0.32, 1)';
            
            currentSlide.style.transition = transitionCSS;
            nextSlide.style.transition = transitionCSS;

            requestAnimationFrame(() => {
                if (goingForward) {
                    currentSlide.style.transform = 'translateX(-100%)';
                } else {
                    currentSlide.style.transform = 'translateX(100%)';
                }
                currentSlide.style.opacity = '0';

                nextSlide.style.transform = 'translateX(0)';
                nextSlide.style.opacity = '1';
            });

            this.updateProductTheme(targetIndex);
            this.updateFloatingElements(targetIndex);
            this.updateDotIndicators(targetIndex);
            this.currentIndex = targetIndex;

            setTimeout(() => {
                slides.forEach(slide => {
                    slide.style.transition = '';
                    slide.style.transform = '';
                    slide.style.opacity = '';
                    slide.classList.remove('slide-out-right', 'slide-out-left', 'slide-in-left', 'slide-in-right', 'transitioning');
                    
                    if (slide === nextSlide) {
                        slide.classList.add('active');
                    } else {
                        slide.classList.remove('active');
                    }
                });
                
                this.isTransitioning = false;
            }, 750);

            this.restartAutoPlay();
        }

        updateProductTheme(index) {
            document.body.setAttribute('data-product', index);
            
            const overlay = document.querySelector('.background-overlay');
            const product = this.products[index];
            
            if (overlay && product) {
                overlay.style.background = `linear-gradient(135deg, ${product.colors.primary}, ${product.colors.secondary})`;
            }
        }

        updateFloatingElements(index) {
            const floatingContainer = document.getElementById('floatingElements');
            if (!floatingContainer) return;

            const elements = ['watermelon-seed', 'pineapple-chunk', 'lemon-slice', 'fizz-bubble'];
            const currentClass = elements[index];

            floatingContainer.querySelectorAll('.floating-element').forEach(element => {
                elements.forEach(cls => element.classList.remove(cls));
                element.classList.add(currentClass);
            });
        }

        updateDotIndicators(index) {
            const dots = document.querySelectorAll('.dot');
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        }

        startAutoPlay() {
            if (!this.isPlaying) return;
            
            this.stopAutoPlay();
            this.autoPlayInterval = setInterval(() => {
                if (!this.isPaused && !this.isTransitioning) {
                    this.goToNext();
                }
            }, this.autoPlayDuration);
        }

        stopAutoPlay() {
            if (this.autoPlayInterval) {
                clearInterval(this.autoPlayInterval);
                this.autoPlayInterval = null;
            }
        }

        restartAutoPlay() {
            this.stopAutoPlay();
            this.stopProgressBar();
            setTimeout(() => {
                if (this.isPlaying && !this.isPaused) {
                    this.startAutoPlay();
                    this.startProgressBar();
                }
            }, 800);
        }

        pauseAutoPlay() {
            this.isPaused = true;
            this.stopProgressBar();
        }

        resumeAutoPlay() {
            this.isPaused = false;
            if (this.isPlaying && !this.isTransitioning) {
                this.startAutoPlay();
                this.startProgressBar();
            }
        }

        startProgressBar() {
            const progressFill = document.getElementById('progressFill');
            if (!progressFill) return;
            
            let progress = 0;
            const increment = 100 / (this.autoPlayDuration / 50);
            
            this.stopProgressBar();
            
            progressFill.style.width = '0%';
            progressFill.style.transition = 'width 0.05s linear';
            
            this.progressInterval = setInterval(() => {
                if (!this.isPaused && this.isPlaying && !this.isTransitioning) {
                    progress += increment;
                    progressFill.style.width = `${Math.min(progress, 100)}%`;
                    
                    if (progress >= 100) {
                        progress = 0;
                    }
                }
            }, 50);
        }

        stopProgressBar() {
            if (this.progressInterval) {
                clearInterval(this.progressInterval);
                this.progressInterval = null;
            }
            
            const progressFill = document.getElementById('progressFill');
            if (progressFill) {
                progressFill.style.width = '0%';
            }
        }

        toggleAutoPlay() {
            this.isPlaying = !this.isPlaying;
            
            if (this.isPlaying) {
                this.startAutoPlay();
                this.startProgressBar();
            } else {
                this.stopAutoPlay();
                this.stopProgressBar();
            }
        }

        destroy() {
            this.stopAutoPlay();
            this.stopProgressBar();
        }
    }

    // Initialize showcase
    const productSection = document.getElementById('products');
    if (productSection) {
        const showcase = new ProductShowcase();
        
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                showcase.pauseAutoPlay();
            } else {
                showcase.resumeAutoPlay();
            }
        });
        
        window.productShowcase = showcase;
    }

    // Preload showcase images
    const showcaseImageUrls = [
        'https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/2b7da868-6c54-4b4e-af92-cd0d951f742e.png',
        'https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/21556af9-9504-41dd-9890-4de04d40cf8e.png',
        'https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/741486e3-8a93-4539-8e15-354f1d83426a.png',
        'https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/681afa88-d050-4675-9ab7-12b3e42be765.png'
    ];

    showcaseImageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });

    // Section animation override
    document.querySelectorAll('.section-animate').forEach(section => {
        section.classList.add('animate-in');
        section.style.opacity = '1';
        section.style.transform = 'translateY(0)';
    });
    
    document.querySelectorAll('.product-card, .sourcing-item, .benefit-card, .feature').forEach(element => {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
    });

    const overrideStyle = document.createElement('style');
    overrideStyle.textContent = `
        .section-animate {
            opacity: 1 !important;
            transform: none !important;
        }
        
        .product-card, .sourcing-item, .benefit-card, .feature {
            opacity: 1 !important;
            transform: none !important;
        }
    `;
    document.head.appendChild(overrideStyle);

    // =============================================
    // FRUITY BACKGROUND — MOUSE RUNAWAY INTERACTION
    // =============================================
    const fruityBg = document.querySelector('.fruity-bg');
    
    if (fruityBg) {
        // Enable pointer-events on container for mouse tracking
        fruityBg.style.pointerEvents = 'auto';
        
        fruityBg.addEventListener('mousemove', function(e) {
            const fruits = fruityBg.querySelectorAll('.fruit');
            const cursorX = e.clientX;
            const cursorY = e.clientY;
            
            fruits.forEach(fruit => {
                if (fruit.dataset.runaway === 'true') return;
                
                const rect = fruit.getBoundingClientRect();
                const fruitCenterX = rect.left + rect.width / 2;
                const fruitCenterY = rect.top + rect.height / 2;
                
                const dx = cursorX - fruitCenterX;
                const dy = cursorY - fruitCenterY;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 70) {
                    fruit.dataset.runaway = 'true';
                    
                    const newLeft = Math.random() * 85 + 5;
                    const newTop = Math.random() * 70 + 20;
                    
                    fruit.style.left = newLeft + 'vw';
                    fruit.style.top = newTop + 'vh';
                    fruit.style.transform = 'scale(1.25)';
                    
                    setTimeout(() => {
                        fruit.style.transform = '';
                    }, 300);
                    
                    setTimeout(() => {
                        fruit.dataset.runaway = 'false';
                    }, 1000);
                }
            });
        });
        
        // Let clicks pass through to page content below
        fruityBg.addEventListener('click', function(e) {
            fruityBg.style.pointerEvents = 'none';
            const elementBelow = document.elementFromPoint(e.clientX, e.clientY);
            if (elementBelow) {
                elementBelow.click();
            }
            requestAnimationFrame(() => {
                fruityBg.style.pointerEvents = 'auto';
            });
        });
    }

});