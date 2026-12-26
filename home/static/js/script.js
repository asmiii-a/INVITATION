
/* ==========================================
   KAVADI KATTU WEBSITE JAVASCRIPT
   Language Toggle + Home Gold Glitter
========================================== */


/* ==========================================
   1. LANGUAGE CHANGE FUNCTION
========================================== */


function changeLanguage(language) {

    document.querySelectorAll('[data-en]').forEach(function(element) {

        if (language === 'en') {
            element.innerText = element.getAttribute('data-en');
        } else {
            element.innerText = element.getAttribute('data-ta');
        }

    });

    document.documentElement.lang = language;

    localStorage.setItem('kavadiLanguage', language);

    // Update language button selection
    
    document.querySelectorAll('.notice-topbar .language button').forEach(function(button) {
        button.classList.remove('active');
    });

    const buttons = document.querySelectorAll('.notice-topbar .language button');

    if (language === 'en') {
        buttons[0]?.classList.add('active');
    } else {
        buttons[1]?.classList.add('active');
    }

}


/* ==========================================
   2. LOAD SAVED LANGUAGE
========================================== */

document.addEventListener("DOMContentLoaded", function() {

    let savedLanguage = localStorage.getItem('kavadiLanguage') || 'en';

    changeLanguage(savedLanguage);


    /* ==========================================
       3. PREMIUM GOLD GLITTER
       HOME SECTION ONLY
    ========================================== */

    const hero = document.querySelector(".hero");

    // Stop if Home section is not available
    if (!hero) return;


    // Create canvas inside Home section only
    const canvas = document.createElement("canvas");

    canvas.id = "gold-glitter-canvas";

    hero.prepend(canvas);


    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;

    let particles = [];

    let animationFrame = null;

    const isMobile = window.innerWidth < 700;

    const particleCount = isMobile ? 35 : 65;


    /* ==========================================
       4. CANVAS SIZE
    ========================================== */

    function resizeCanvas() {

        const ratio = Math.min(window.devicePixelRatio || 1, 2);

        width = hero.clientWidth;

        height = hero.clientHeight;

        canvas.width = width * ratio;

        canvas.height = height * ratio;

        canvas.style.width = width + "px";

        canvas.style.height = height + "px";

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    }


    /* ==========================================
       5. GOLD PARTICLE CLASS
    ========================================== */

    class GoldParticle {

        constructor() {

            this.reset(true);

        }


        reset(initial = false) {

            this.x = Math.random() * width;

            this.y = initial
                ? Math.random() * height
                : height + 10;

            this.size = Math.random() * 2 + 0.5;

            this.speedY = Math.random() * 0.35 + 0.12;

            this.speedX = (Math.random() - 0.5) * 0.3;

            this.opacity = Math.random() * 0.55 + 0.25;

            this.twinkle = Math.random() * 0.025 + 0.008;

            this.phase = Math.random() * Math.PI * 2;

            this.gold = Math.random() > 0.5
                ? "255, 215, 130"
                : "255, 239, 190";

            this.star = Math.random() > 0.93;

        }


        update() {

            this.y -= this.speedY;

            this.x += this.speedX;

            this.phase += this.twinkle;

            if (this.y < -10) {

                this.reset();

            }

            if (this.x < 0) {

                this.x = width;

            }

            if (this.x > width) {

                this.x = 0;

            }

        }


        draw() {

            const shine =
                this.opacity *
                (0.55 + Math.sin(this.phase) * 0.45);

            ctx.save();

            ctx.globalAlpha = shine;

            ctx.fillStyle = `rgb(${this.gold})`;

            ctx.shadowBlur = this.size * 6;

            ctx.shadowColor = "#f6c96b";

            ctx.beginPath();

            ctx.arc(
                this.x,
                this.y,
                this.size,
                0,
                Math.PI * 2
            );

            ctx.fill();


            // Small gold sparkle
            if (this.star) {

                ctx.strokeStyle = `rgba(255, 231, 170, ${shine})`;

                ctx.lineWidth = 0.8;

                ctx.beginPath();

                ctx.moveTo(this.x - 5, this.y);

                ctx.lineTo(this.x + 5, this.y);

                ctx.moveTo(this.x, this.y - 5);

                ctx.lineTo(this.x, this.y + 5);

                ctx.stroke();

            }

            ctx.restore();

        }

    }


    /* ==========================================
       6. CREATE PARTICLES
    ========================================== */

    function createParticles() {

        particles = [];

        for (let i = 0; i < particleCount; i++) {

            particles.push(new GoldParticle());

        }

    }


    /* ==========================================
       7. ANIMATION
    ========================================== */

    function animate() {

        // Clear transparent canvas only
        // No background colour is applied

        ctx.clearRect(0, 0, width, height);

        particles.forEach(function(particle) {

            particle.update();

            particle.draw();

        });

        animationFrame = requestAnimationFrame(animate);

    }


    /* ==========================================
       8. START / STOP ANIMATION
    ========================================== */

    function startAnimation() {

        if (animationFrame !== null) return;

        animate();

    }


    function stopAnimation() {

        if (animationFrame !== null) {

            cancelAnimationFrame(animationFrame);

            animationFrame = null;

        }

        ctx.clearRect(0, 0, width, height);

    }


    /* ==========================================
       9. INITIALIZE
    ========================================== */

    resizeCanvas();

    createParticles();


    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    if (!reducedMotion.matches) {

        startAnimation();

    }


    /* ==========================================
       10. RESPONSIVE RESIZE
    ========================================== */

    window.addEventListener("resize", function() {

        resizeCanvas();

        createParticles();

    });


    /* ==========================================
       11. HOME SECTION SIZE CHANGE
    ========================================== */

    if ("ResizeObserver" in window) {

        const heroObserver = new ResizeObserver(function() {

            resizeCanvas();

            createParticles();

        });

        heroObserver.observe(hero);

    }


    /* ==========================================
       12. REDUCED MOTION SUPPORT
    ========================================== */

    reducedMotion.addEventListener("change", function(event) {

        if (event.matches) {

            stopAnimation();

        } else {

            startAnimation();

        }

    });

});


let toastTimer;

function showCopyToast(message) {

    const toast = document.getElementById("copyToast");
    const toastMessage = document.getElementById("toastMessage");

    if (!toast || !toastMessage) return;

    toastMessage.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(function () {
        toast.classList.remove("show");
    }, 2500);
}


function copyUPI(button) {

    const upiID = button.getAttribute("data-upi");

    navigator.clipboard.writeText(upiID)
        .then(function () {
            showCopyToast("UPI ID Copied Successfully!");
        })
        .catch(function () {
            showCopyToast("Unable to copy UPI ID.");
        });

}


/* ==========================================
   KAVADI KATTU - SCROLL REVEAL ANIMATIONS
   Add this code at the END of script.js
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // Respect reduced motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    // Add animation styles dynamically
    if (!document.getElementById("kk-scroll-animation-style")) {

        const style = document.createElement("style");
        style.id = "kk-scroll-animation-style";

        style.textContent = `
            .kk-scroll-reveal {
                opacity: 0;
                transform: translateY(38px);
                transition:
                    opacity 0.9s ease,
                    transform 0.9s cubic-bezier(.2,.7,.2,1);
                transition-delay: var(--kk-delay, 0ms);
            }

            .kk-scroll-reveal.kk-visible {
                opacity: 1;
                transform: translateY(0);
            }

            @media (max-width: 768px) {
                .kk-scroll-reveal {
                    transform: translateY(22px);
                    transition-duration: 0.7s;
                }
            }
        `;

        document.head.appendChild(style);
    }

    // Elements to animate while scrolling
    const revealElements = document.querySelectorAll(`
        .video-banner,
        .contact-heading,
        .donation-subheading,
        .donation-card,
        .chalk-board,
        .notice-board,
        .notices-heading,
        .committee-signoff,
        .invitation-preview,
        .committee-compact-item,
        .member-compact-grid p,
        .murugan-row
    `);

    revealElements.forEach(function (element, index) {

        element.classList.add("kk-scroll-reveal");

        // Small stagger effect
        element.style.setProperty(
            "--kk-delay",
            (index % 4) * 100 + "ms"
        );

    });

    // Scroll observer
    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("kk-visible");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        });

        revealElements.forEach(function (element) {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("kk-visible");
        });

    }

});

/* ==========================================
   INVITATION SCROLL REVEAL
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    const invitationCard = document.querySelector(
        ".invitation-card"
    );

    if (!invitationCard) return;

    if (!("IntersectionObserver" in window)) {
        invitationCard.classList.add("invitation-visible");
        return;
    }

    const invitationObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add(
                        "invitation-visible"
                    );

                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    invitationObserver.observe(invitationCard);
});
