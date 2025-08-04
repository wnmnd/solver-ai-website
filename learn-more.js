document.addEventListener('DOMContentLoaded', function() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Add staggered animation for grid items
                if (entry.target.classList.contains('benefits-grid') || 
                    entry.target.classList.contains('industries-grid') || 
                    entry.target.classList.contains('services-grid')) {
                    const items = entry.target.children;
                    Array.from(items).forEach((item, index) => {
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, index * 100);
                    });
                }
            }
        });
    }, observerOptions);

    // Observe all sections for animations
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Observe individual cards
    const cards = document.querySelectorAll('.benefit-card, .industry-card, .service-card, .tech-category');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Enhanced hover effects for service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.service-icon');
            icon.style.transform = 'scale(1.1) rotate(5deg)';
            icon.style.transition = 'transform 0.3s ease';
        });

        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.service-icon');
            icon.style.transform = 'scale(1) rotate(0deg)';
        });
    });

    // Enhanced hover effects for benefit cards
    const benefitCards = document.querySelectorAll('.benefit-card');
    benefitCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.benefit-icon');
            icon.style.transform = 'scale(1.15)';
            icon.style.transition = 'transform 0.3s ease';
        });

        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.benefit-icon');
            icon.style.transform = 'scale(1)';
        });
    });

    // Interactive industry cards
    const industryCards = document.querySelectorAll('.industry-card');
    industryCards.forEach(card => {
        card.addEventListener('click', function() {
            // Add ripple effect
            const ripple = document.createElement('div');
            ripple.className = 'ripple-effect';
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(107, 70, 193, 0.3);
                width: 100px;
                height: 100px;
                left: 50%;
                top: 50%;
                transform: translate(-50%, -50%) scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.appendChild(ripple);
            
            setTimeout(() => {
                if (ripple.parentNode) {
                    ripple.parentNode.removeChild(ripple);
                }
            }, 600);
        });
    });

    // Add ripple animation to CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: translate(-50%, -50%) scale(4);
                opacity: 0;
            }
        }
        
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        .tech-items span {
            transition: all 0.3s ease;
            cursor: pointer;
        }
        
        .tech-items span:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 15px rgba(107, 70, 193, 0.3);
            background: var(--primary-purple);
            color: white;
        }
    `;
    document.head.appendChild(style);

    // Interactive technology items
    const techItems = document.querySelectorAll('.tech-items span');
    techItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });

        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Counter animation for statistics (if any numbers are present)
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target + (element.dataset.suffix || '');
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start) + (element.dataset.suffix || '');
            }
        }, 16);
    }

    // Look for elements with data-counter attribute
    const counters = document.querySelectorAll('[data-counter]');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const target = parseInt(entry.target.dataset.counter);
                animateCounter(entry.target, target);
                entry.target.classList.add('counted');
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.learn-hero');
        if (hero) {
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        }
    });

    // Dynamic content highlighting
    const highlightKeywords = ['AI', 'Agentic', 'Automation', 'Intelligence', 'Machine Learning'];
    
    function highlightText(element) {
        let html = element.innerHTML;
        highlightKeywords.forEach(keyword => {
            const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
            html = html.replace(regex, `<span class="highlight">${keyword}</span>`);
        });
        element.innerHTML = html;
    }

    // Apply highlighting to paragraphs
    const paragraphs = document.querySelectorAll('p');
    paragraphs.forEach(p => {
        if (!p.querySelector('a') && !p.querySelector('svg')) {
            highlightText(p);
        }
    });

    // Add highlight styles
    const highlightStyle = document.createElement('style');
    highlightStyle.textContent = `
        .highlight {
            background: linear-gradient(135deg, var(--primary-purple), var(--secondary-purple));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            font-weight: 600;
        }
    `;
    document.head.appendChild(highlightStyle);

    // Interactive comparison chart
    const chartItems = document.querySelectorAll('.chart-item');
    chartItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });

        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Progressive disclosure for detailed information
    function createToggleableContent(trigger, content) {
        trigger.style.cursor = 'pointer';
        content.style.maxHeight = '0';
        content.style.overflow = 'hidden';
        content.style.transition = 'max-height 0.3s ease';
        
        let isExpanded = false;
        
        trigger.addEventListener('click', function() {
            if (isExpanded) {
                content.style.maxHeight = '0';
                isExpanded = false;
            } else {
                content.style.maxHeight = content.scrollHeight + 'px';
                isExpanded = true;
            }
        });
    }

    // Add scroll-to-top functionality
    const scrollToTop = document.createElement('button');
    scrollToTop.innerHTML = '↑';
    scrollToTop.className = 'scroll-to-top';
    scrollToTop.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--primary-purple);
        color: white;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 15px rgba(107, 70, 193, 0.3);
    `;

    document.body.appendChild(scrollToTop);

    // Show/hide scroll to top button
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTop.style.opacity = '1';
            scrollToTop.style.visibility = 'visible';
        } else {
            scrollToTop.style.opacity = '0';
            scrollToTop.style.visibility = 'hidden';
        }
    });

    scrollToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Add hover effect to scroll to top button
    scrollToTop.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.boxShadow = '0 6px 20px rgba(107, 70, 193, 0.4)';
    });

    scrollToTop.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = '0 4px 15px rgba(107, 70, 193, 0.3)';
    });

    // Enhanced CTA button interactions
    const ctaButtons = document.querySelectorAll('.cta-buttons a, .cta-buttons button');
    ctaButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });

        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });

        button.addEventListener('mousedown', function() {
            this.style.transform = 'translateY(-1px) scale(1.02)';
        });

        button.addEventListener('mouseup', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
    });

    // Loading animation completion
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Trigger initial animations
        const heroContent = document.querySelector('.learn-hero .hero-content');
        if (heroContent) {
            heroContent.style.opacity = '0';
            heroContent.style.transform = 'translateY(30px)';
            heroContent.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            
            setTimeout(() => {
                heroContent.style.opacity = '1';
                heroContent.style.transform = 'translateY(0)';
            }, 300);
        }
    });

    // Learn More Content Slider Functionality
    const learnSliderTrack = document.getElementById('learnSliderTrack');
    const learnPrevBtn = document.getElementById('learnPrevBtn');
    const learnNextBtn = document.getElementById('learnNextBtn');
    const contentDots = document.querySelectorAll('.content-dot');
    let currentLearnSlide = 0;
    const totalLearnSlides = 5;

    function updateLearnSlider() {
        const translateX = -currentLearnSlide * 100;
        if (learnSliderTrack) {
            learnSliderTrack.style.transform = `translateX(${translateX}%)`;
        }
        
        // Update dots
        contentDots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentLearnSlide);
        });
        
        // Update button states
        if (learnPrevBtn) learnPrevBtn.disabled = currentLearnSlide === 0;
        if (learnNextBtn) learnNextBtn.disabled = currentLearnSlide === totalLearnSlides - 1;
    }

    function nextLearnSlide() {
        if (currentLearnSlide < totalLearnSlides - 1) {
            currentLearnSlide++;
            updateLearnSlider();
        }
    }

    function prevLearnSlide() {
        if (currentLearnSlide > 0) {
            currentLearnSlide--;
            updateLearnSlider();
        }
    }

    function goToLearnSlide(slideIndex) {
        currentLearnSlide = slideIndex;
        updateLearnSlider();
    }

    // Event listeners for learn slider controls
    if (learnNextBtn) {
        learnNextBtn.addEventListener('click', nextLearnSlide);
    }
    
    if (learnPrevBtn) {
        learnPrevBtn.addEventListener('click', prevLearnSlide);
    }

    // Dot navigation for learn slider
    contentDots.forEach((dot, index) => {
        dot.addEventListener('click', () => goToLearnSlide(index));
    });

    // Auto-slide every 8 seconds for learn content
    let learnAutoSlideInterval = setInterval(() => {
        if (currentLearnSlide === totalLearnSlides - 1) {
            currentLearnSlide = 0;
        } else {
            currentLearnSlide++;
        }
        updateLearnSlider();
    }, 8000);

    // Pause auto-slide on hover for learn content
    const learnSliderContainer = document.querySelector('.content-with-navigation');
    if (learnSliderContainer) {
        learnSliderContainer.addEventListener('mouseenter', () => {
            clearInterval(learnAutoSlideInterval);
        });

        learnSliderContainer.addEventListener('mouseleave', () => {
            learnAutoSlideInterval = setInterval(() => {
                if (currentLearnSlide === totalLearnSlides - 1) {
                    currentLearnSlide = 0;
                } else {
                    currentLearnSlide++;
                }
                updateLearnSlider();
            }, 8000);
        });
    }

    // Initialize learn slider
    if (learnSliderTrack) {
        updateLearnSlider();
    }

    // Keyboard navigation for learn slider
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            prevLearnSlide();
        } else if (e.key === 'ArrowRight') {
            nextLearnSlide();
        }
    });

    // Touch/swipe support for mobile
    let startX = 0;
    let endX = 0;

    if (learnSliderContainer) {
        learnSliderContainer.addEventListener('touchstart', function(e) {
            startX = e.touches[0].clientX;
        });

        learnSliderContainer.addEventListener('touchend', function(e) {
            endX = e.changedTouches[0].clientX;
            handleSwipe();
        });

        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = startX - endX;

            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    // Swiped left - go to next slide
                    nextLearnSlide();
                } else {
                    // Swiped right - go to previous slide
                    prevLearnSlide();
                }
            }
        }
    }

    console.log('Learn More page loaded successfully! 📖');
});
