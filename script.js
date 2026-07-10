/* ===========================
   GSAP / LENIS / CURSOR
   (only run on pages that actually load these libraries,
   e.g. index.html — prevents crashing about/project/contact pages)
=========================== */

if (typeof gsap !== "undefined") {

    gsap.to(".photo-box", {
        y: 120,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero",
            scrub: true
        }
    });

    gsap.from(".hero-left>*", {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: .15,
        ease: "power3.out"
    });

    gsap.from(".photo-box", {
        opacity: 0,
        scale: .8,
        duration: 1.2,
        delay: .3,
        ease: "power3.out"
    });

    gsap.utils.toArray("section").forEach(section => {
        gsap.from(section, {
            opacity: 0,
            y: 80,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: section,
                start: "top 80%"
            }
        });
    });

    gsap.utils.toArray(".skill-card").forEach(card => {
        gsap.to(card, {
            y: -10,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: Math.random()
        });
    });

    gsap.utils.toArray(".project-item").forEach(item => {
        gsap.from(item, {
            x: -120,
            opacity: 0,
            duration: 1,
            scrollTrigger: {
                trigger: item,
                start: "top 80%"
            }
        });
    });

    gsap.utils.toArray(".project-image").forEach(img => {
        gsap.from(img, {
            scale: .8,
            opacity: 0,
            duration: 1.2,
            scrollTrigger: {
                trigger: img,
                start: "top 80%"
            }
        });
    });
}

if (typeof Lenis !== "undefined") {

    const lenis = new Lenis({
        duration: 1.2,
        smoothWheel: true,
        smoothTouch: false
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
}

/* ===========================
   NAVBAR (index.html) — hide on scroll down, style on scroll
=========================== */

const navbar = document.querySelector(".navbar");

if (navbar) {

    let lastScroll = 0;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 60) {
            navbar.style.background = "rgba(0,0,0,.85)";
            navbar.style.backdropFilter = "blur(20px)";
        } else {
            navbar.style.background = "rgba(0,0,0,.35)";
        }

        const current = window.pageYOffset;
        if (current > lastScroll && current > 120) {
            navbar.style.transform = "translateY(-100%)";
        } else {
            navbar.style.transform = "translateY(0)";
        }
        lastScroll = current;
    });
}

/* ===========================
   ACTIVE MENU (index.html one-pager)
=========================== */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar nav a");

if (sections.length && navLinks.length) {

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(sec => {
            const top = sec.offsetTop - 120;
            if (window.scrollY >= top) {
                current = sec.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }
        });
    });
}

/* ===========================
   SCROLL PROGRESS BAR
=========================== */

const progress = document.querySelector(".progress-scroll span");

if (progress) {
    window.addEventListener("scroll", () => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        const s = h > 0 ? (window.scrollY / h) * 100 : 0;
        progress.style.width = s + "%";
    });
}

/* ===========================
   MOBILE SIDEBAR TOGGLE
   (about.html / project.html / contact.html)
=========================== */

const navToggle = document.querySelector(".nav-toggle");
const layers = document.querySelector(".layers");

if (navToggle && layers) {

    // overlay used to close the drawer by tapping outside it
    const overlay = document.createElement("div");
    overlay.className = "shell-overlay";
    document.body.appendChild(overlay);

    function closeMenu() {
        layers.classList.remove("open");
        overlay.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
    }

    function openMenu() {
        layers.classList.add("open");
        overlay.classList.add("active");
        navToggle.setAttribute("aria-expanded", "true");
    }

    navToggle.addEventListener("click", () => {
        if (layers.classList.contains("open")) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    overlay.addEventListener("click", closeMenu);

    // close the drawer after tapping a nav link (mobile UX)
    layers.querySelectorAll(".layer-list a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });
}