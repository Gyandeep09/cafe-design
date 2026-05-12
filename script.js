// ── Mobile Menu Toggle ──
const navMenu = document.querySelector(".nav-menu");
const menuOpenBtn = document.querySelector("#menu-open-button");
const menuCloseBtn = document.querySelector("#menu-close-button");
const navLinks = document.querySelectorAll(".nav-menu .nav-link");

// Open menu
menuOpenBtn.addEventListener("click", () => {
    document.body.classList.add("show-mobile-menu");
});

// Close menu
menuCloseBtn.addEventListener("click", () => {
    document.body.classList.remove("show-mobile-menu");
});

// Close on nav link click
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        document.body.classList.remove("show-mobile-menu");
    });
});

// Close on overlay click
document.addEventListener("click", (e) => {
    if (document.body.classList.contains("show-mobile-menu") &&
        !navMenu.contains(e.target) &&
        !menuOpenBtn.contains(e.target)) {
        document.body.classList.remove("show-mobile-menu");
    }
});

// ── Swiper Testimonials ──
const swiper = new Swiper('.slider-wrapper', {
    loop: true,
    grabCursor: true,
    spaceBetween: 25,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    breakpoints: {
        0: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
    }
});