gsap.to(".photo-box",{

y:120,

ease:"none",

scrollTrigger:{

trigger:".hero",

scrub:true

}

});

gsap.to("body::before",{

y:150

});

/* ===========================
   LENIS
=========================== */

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

/* ===========================
   CURSOR
=========================== */

const cursor = document.querySelector(".cursor");

window.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";

    cursor.style.top = e.clientY + "px";

});

document.querySelectorAll("a,button,.skill-card,.project-item")
.forEach(el => {

    el.addEventListener("mouseenter", () => {

        cursor.style.width = "50px";
        cursor.style.height = "50px";
        cursor.style.background = "rgba(212,175,55,.18)";

    });

    el.addEventListener("mouseleave", () => {

        cursor.style.width = "22px";
        cursor.style.height = "22px";
        cursor.style.background = "transparent";

    });

});

/* ===========================
   NAVBAR
=========================== */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        navbar.style.background = "rgba(0,0,0,.85)";
        navbar.style.padding = "18px 8%";
        navbar.style.backdropFilter = "blur(20px)";

    } else {

        navbar.style.background = "rgba(0,0,0,.25)";
        navbar.style.padding = "28px 8%";

    }

});

/* ===========================
   HERO
=========================== */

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

/* ===========================
   REVEAL SECTION
=========================== */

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

gsap.utils.toArray(".skill-card").forEach(card=>{

gsap.to(card,{

y:-10,

duration:2,

repeat:-1,

yoyo:true,

ease:"sine.inOut",

delay:Math.random()

})

})

/* ===========================
   PROJECT
=========================== */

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

/* ===========================
   SKILL
=========================== */

document.querySelectorAll(".skill-card")
.forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background = `
        radial-gradient(circle at ${x}px ${y}px,
        rgba(212,175,55,.20),
        #111 60%)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background = "#111";

    });

});

/* ===========================
   ACTIVE MENU
=========================== */

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".navbar nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(sec => {

        const top = sec.offsetTop - 120;

        if (scrollY >= top) {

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

gsap.utils.toArray(".project-image").forEach(img=>{

gsap.from(img,{

scale:.8,

opacity:0,

duration:1.2,

scrollTrigger:{

trigger:img,

start:"top 80%"

}

})

})

const progress=document.querySelector(".progress-scroll span");

window.addEventListener("scroll",()=>{

const h=document.documentElement.scrollHeight-window.innerHeight;

const s=(window.scrollY/h)*100;

progress.style.width=s+"%";

});

let lastScroll=0;

window.addEventListener("scroll",()=>{

const current=window.pageYOffset;

if(current>lastScroll){

navbar.style.transform="translateY(-100%)";

}else{

navbar.style.transform="translateY(0)";

}

lastScroll=current;

});