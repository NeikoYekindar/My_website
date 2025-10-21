// Particle System
class ParticleSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.mouse = { x: 0, y: 0 };
        
        this.setupCanvas();
        this.createParticles();
        this.bindEvents();
        this.animate();
    }
    
    setupCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticles() {
        const particleCount = Math.min(100, Math.floor(this.canvas.width / 10));
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    }
    
    bindEvents() {
        window.addEventListener('resize', () => {
            this.setupCanvas();
        });
        
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Mouse interaction
            const dx = this.mouse.x - particle.x;
            const dy = this.mouse.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
                const force = (100 - distance) / 100;
                particle.x -= (dx / distance) * force * 0.5;
                particle.y -= (dy / distance) * force * 0.5;
            }
            
            // Boundary check
            if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;
            
            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`;
            this.ctx.fill();
            
            // Draw connections
            this.particles.forEach(otherParticle => {
                const dx2 = particle.x - otherParticle.x;
                const dy2 = particle.y - otherParticle.y;
                const distance2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
                
                if (distance2 < 80) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(particle.x, particle.y);
                    this.ctx.lineTo(otherParticle.x, otherParticle.y);
                    this.ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * (1 - distance2 / 80)})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.stroke();
                }
            });
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Typing Animation
class TypingAnimation {
    constructor(element, texts, speed = 100, deleteSpeed = 50, pauseTime = 2000) {
        this.element = element;
        this.texts = texts;
        this.speed = speed;
        this.deleteSpeed = deleteSpeed;
        this.pauseTime = pauseTime;
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        
        this.type();
    }
    
    type() {
        const currentText = this.texts[this.textIndex];
        
        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.element.textContent = currentText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }
        
        let typeSpeed = this.isDeleting ? this.deleteSpeed : this.speed;
        
        if (!this.isDeleting && this.charIndex === currentText.length) {
            typeSpeed = this.pauseTime;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
            typeSpeed = 500;
        }
        
        setTimeout(() => this.type(), typeSpeed);
    }
}

// Smooth Scrolling and Navigation
class SmoothNavigation {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        this.sections = document.querySelectorAll('section');
        
        this.bindEvents();
        this.updateActiveSection();
    }
    
    bindEvents() {
        // Hamburger menu
        this.hamburger.addEventListener('click', () => {
            this.hamburger.classList.toggle('active');
            this.navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on links
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
                
                // Close mobile menu
                this.hamburger.classList.remove('active');
                this.navMenu.classList.remove('active');
            });
        });
        
        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }
            
            this.updateActiveSection();
        });
    }
    
    updateActiveSection() {
        let currentSection = '';
        
        this.sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop - 200) {
                currentSection = section.getAttribute('id');
            }
        });
        
        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }
}

// Intersection Observer for Animations
class ScrollAnimations {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, this.observerOptions);
        
        this.observeElements();
    }
    
    observeElements() {
        const elementsToAnimate = document.querySelectorAll(`
            .about-card,
            .skill-category,
            .project-card,
            .contact-item,
            .social-card
        `);
        
        elementsToAnimate.forEach(element => {
            element.classList.add('animate-element');
            this.observer.observe(element);
        });
    }
}

// Skill Progress Animations
class SkillAnimations {
    constructor() {
        this.skillItems = document.querySelectorAll('.skill-item');
        this.animateOnScroll();
    }
    
    animateOnScroll() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationDelay = `${Math.random() * 0.5}s`;
                    entry.target.classList.add('skill-animate');
                }
            });
        }, { threshold: 0.3 });
        
        this.skillItems.forEach(item => {
            observer.observe(item);
        });
    }
}

// Theme and Visual Effects
class VisualEffects {
    constructor() {
        this.createFloatingElements();
        this.setupParallax();
    }
    
    createFloatingElements() {
        const floatingCount = 5;
        const hero = document.querySelector('.hero');
        
        for (let i = 0; i < floatingCount; i++) {
            const element = document.createElement('div');
            element.className = 'floating-element';
            element.style.cssText = `
                position: absolute;
                width: ${Math.random() * 20 + 10}px;
                height: ${Math.random() * 20 + 10}px;
                background: rgba(255, 255, 255, 0.1);
                border-radius: 50%;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                animation: floatRandom ${Math.random() * 10 + 10}s linear infinite;
                pointer-events: none;
            `;
            hero.appendChild(element);
        }
    }
    
    setupParallax() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.floating-shapes .shape');
            
            parallaxElements.forEach((element, index) => {
                const speed = 0.1 + (index * 0.05);
                element.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });
    }
}

// Performance Monitor
class PerformanceMonitor {
    constructor() {
        this.checkPerformance();
    }
    
    checkPerformance() {
        if ('connection' in navigator) {
            const connection = navigator.connection;
            if (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') {
                document.body.classList.add('low-performance');
            }
        }
        
        // Reduce animations on low-end devices
        if (navigator.hardwareConcurrency < 4) {
            document.body.classList.add('reduced-animations');
        }
    }
}

// Video Background Controller
class VideoBackgroundController {
    constructor() {
        this.video = document.getElementById('bg-video');
        this.videoBackground = document.querySelector('.video-background');
        this.animatedBg = document.querySelector('.animated-bg');
        this.playPauseBtn = document.getElementById('playPauseBtn');
        this.muteBtn = document.getElementById('muteBtn');
        this.toggleVideoBtn = document.getElementById('toggleVideoBtn');
        this.isVideoMode = true;
        
        this.init();
    }
    
    init() {
        if (!this.video) return;
        
        // Setup video
        this.video.volume = 0.3;
        this.checkVideoLoad();
        
        // Bind events
        this.bindEvents();
        
        // Auto-hide controls after 3 seconds
        this.autoHideControls();
    }
    
    checkVideoLoad() {
        // Force show video background initially
        this.showVideoBackground();
        
        // Check if video file exists and can be played
        this.video.addEventListener('loadeddata', () => {
            console.log('Video loaded successfully');
            this.showVideoBackground();
            this.video.play().catch(e => {
                console.log('Autoplay prevented:', e);
            });
        });
        
        this.video.addEventListener('canplay', () => {
            console.log('Video can start playing');
            this.showVideoBackground();
        });
        
        this.video.addEventListener('error', (e) => {
            console.log('Video failed to load:', e);
            console.log('Using animated background as fallback');
            this.showAnimatedBackground();
        });
        
        this.video.addEventListener('loadstart', () => {
            console.log('Video loading started');
        });
        
        // Extended fallback check
        setTimeout(() => {
            if (this.video.readyState === 0) {
                console.log('Video not found after 5 seconds, using animated background');
                this.showAnimatedBackground();
            } else {
                console.log('Video ready state:', this.video.readyState);
            }
        }, 5000);
    }
    
    bindEvents() {
        // Play/Pause button
        this.playPauseBtn?.addEventListener('click', () => {
            this.togglePlayPause();
        });
        
        // Mute button
        this.muteBtn?.addEventListener('click', () => {
            this.toggleMute();
        });
        
        // Toggle video/gradient button
        this.toggleVideoBtn?.addEventListener('click', () => {
            this.toggleBackgroundMode();
        });
        
        // Video events
        this.video.addEventListener('play', () => {
            this.updatePlayPauseIcon(false);
        });
        
        this.video.addEventListener('pause', () => {
            this.updatePlayPauseIcon(true);
        });
    }
    
    togglePlayPause() {
        if (this.video.paused) {
            this.video.play();
        } else {
            this.video.pause();
        }
    }
    
    toggleMute() {
        this.video.muted = !this.video.muted;
        this.updateMuteIcon();
    }
    
    toggleBackgroundMode() {
        this.isVideoMode = !this.isVideoMode;
        
        if (this.isVideoMode) {
            this.showVideoBackground();
        } else {
            this.showAnimatedBackground();
        }
        
        this.updateToggleIcon();
    }
    
    showVideoBackground() {
        console.log('Showing video background');
        if (this.videoBackground) {
            this.videoBackground.style.display = 'block';
            this.videoBackground.style.visibility = 'visible';
            this.animatedBg.style.display = 'none';
            console.log('Video background displayed');
        }
    }
    
    showAnimatedBackground() {
        console.log('Showing animated background');
        if (this.videoBackground) {
            this.videoBackground.style.display = 'none';
            this.animatedBg.style.display = 'block';
            console.log('Animated background displayed');
        }
    }
    
    updatePlayPauseIcon(isPaused = this.video.paused) {
        const icon = this.playPauseBtn?.querySelector('i');
        if (icon) {
            icon.className = isPaused ? 'fas fa-play' : 'fas fa-pause';
        }
    }
    
    updateMuteIcon() {
        const icon = this.muteBtn?.querySelector('i');
        if (icon) {
            icon.className = this.video.muted ? 'fas fa-volume-mute' : 'fas fa-volume-up';
        }
    }
    
    updateToggleIcon() {
        const icon = this.toggleVideoBtn?.querySelector('i');
        if (icon) {
            icon.className = this.isVideoMode ? 'fas fa-film' : 'fas fa-palette';
        }
    }
    
    autoHideControls() {
        const controls = document.querySelector('.video-controls');
        let hideTimeout;
        
        const showControls = () => {
            controls.style.opacity = '1';
            controls.style.pointerEvents = 'auto';
            clearTimeout(hideTimeout);
            hideTimeout = setTimeout(() => {
                controls.style.opacity = '0.3';
            }, 3000);
        };
        
        const hideControls = () => {
            controls.style.pointerEvents = 'auto';
        };
        
        // Show controls on mouse move
        document.addEventListener('mousemove', showControls);
        controls.addEventListener('mouseenter', hideControls);
        
        // Initial hide
        setTimeout(() => {
            controls.style.opacity = '0.3';
        }, 3000);
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize video background controller
    new VideoBackgroundController();
    
    // Initialize particle system
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        new ParticleSystem(canvas);
    }
    
    // Initialize typing animation
    const typingElement = document.querySelector('.typing-text');
    if (typingElement) {
        const texts = [
            'System Administrator',
            'Mobile App Developer',
            'UI/UX Designer',
            'Problem Solver'
        ];
        new TypingAnimation(typingElement, texts);
    }
    
    // Initialize navigation
    new SmoothNavigation();
    
    // Initialize scroll animations
    new ScrollAnimations();
    
    // Initialize skill animations
    new SkillAnimations();
    
    // Initialize visual effects
    new VisualEffects();
    
    // Initialize performance monitoring
    new PerformanceMonitor();
    
    // Add loading animation
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });
});

// Add CSS for animations
const animationStyles = `
<style>
    .animate-element {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .animate-element.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .skill-item {
        transition: all 0.3s ease;
    }
    
    .skill-animate {
        animation: skillPop 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    }
    
    @keyframes skillPop {
        0% { transform: scale(0.8) rotate(-10deg); opacity: 0; }
        50% { transform: scale(1.1) rotate(5deg); }
        100% { transform: scale(1) rotate(0deg); opacity: 1; }
    }
    
    @keyframes floatRandom {
        0% { transform: translateY(0px) translateX(0px) rotate(0deg); }
        33% { transform: translateY(-30px) translateX(30px) rotate(120deg); }
        66% { transform: translateY(30px) translateX(-30px) rotate(240deg); }
        100% { transform: translateY(0px) translateX(0px) rotate(360deg); }
    }
    
    body:not(.loaded) * {
        animation-play-state: paused;
    }
    
    .low-performance .floating-shapes,
    .low-performance #particles-canvas {
        display: none;
    }
    
    .reduced-animations * {
        animation-duration: 0.1s !important;
        transition-duration: 0.1s !important;
    }
    
    @media (prefers-reduced-motion: reduce) {
        * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
    }
</style>
`;

document.head.insertAdjacentHTML('beforeend', animationStyles);