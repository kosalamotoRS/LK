document.addEventListener('DOMContentLoaded', () => {
    // Register GSAP Plugins
    gsap.registerPlugin(ScrollTrigger);

    // Preloader logic
    window.addEventListener('load', () => {
        const preloader = document.getElementById('preloader');
        const startBtn = document.getElementById('start-btn');
        
        const introTl = gsap.timeline();
        
        introTl.from(".letter", {
            y: 50,
            opacity: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: "back.out(2)"
        })
        .to("#intro-sub", {
            opacity: 1,
            duration: 0.5
        })
        .to(startBtn, {
            opacity: 1,
            y: -10,
            duration: 0.5,
            ease: "power2.out"
        });

        startBtn.addEventListener('click', () => {
            speakCompanyName();
            gsap.to(preloader, {
                opacity: 0,
                duration: 1,
                onComplete: () => {
                    preloader.style.display = 'none';
                    startHeroAnimations();
                }
            });
        });
    });


    // AI Voice Synthesis
    function speakCompanyName() {
        const msg = new SpeechSynthesisUtterance();
        msg.text = "Kosala Motor Service Center";
        msg.rate = 0.9;
        msg.pitch = 1.1;
        window.speechSynthesis.speak(msg);
    }


    // Hero Animations
    function startHeroAnimations() {
        const tl = gsap.timeline();
        tl.from(".hero h1", { y: 100, opacity: 0, duration: 1, ease: "power4.out" })
          .from(".hero p", { y: 50, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.5")
          .from(".hero .btn", { scale: 0.8, opacity: 0, duration: 0.5, stagger: 0.2, ease: "back.out(1.7)" }, "-=0.3");
          
        // Hero Parallax
        gsap.to(".hero", {
            backgroundPosition: `50% ${window.innerHeight / 2}px`,
            ease: "none",
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });
    }


    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        navLinks.classList.toggle('active');
        
        if (navLinks.classList.contains('active')) {
            gsap.fromTo(navLinks, { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, display: 'flex', flexDirection: 'column', position: 'absolute', top: '80px', left: '0', width: '100%', background: 'rgba(26, 22, 20, 0.95)', padding: '2rem', textAlign: 'center', gap: '1.5rem' });
        } else {
            navLinks.style.display = '';
        }
    });

    // Tab Switching with GSAP
    const tabBtns = document.querySelectorAll('.tab-btn');
    const servicesGrids = document.querySelectorAll('.services-grid');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            servicesGrids.forEach(g => g.classList.remove('active'));

            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            const targetGrid = document.getElementById(targetId);
            targetGrid.classList.add('active');
            
            gsap.from(targetGrid.children, { y: 30, opacity: 0, duration: 0.5, stagger: 0.1, ease: "power2.out" });
        });
    });

    // GSAP ScrollTrigger for section reveals
    gsap.utils.toArray('.service-card, .feature-item, .stat-item, .about-text').forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
                toggleActions: "play none none none"
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    });

    // Form Submission Handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;
            
            btn.innerText = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerText = 'Message Sent!';
                btn.style.backgroundColor = '#25d366';
                contactForm.reset();
                
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.backgroundColor = '';
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // Smooth Scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});

