// 1. Scroll Reveal Logic
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// 2. Automated Card Slot (Desktop Swap)
const branding = document.getElementById('card-branding');
const web = document.getElementById('card-web');
let isWeb = false;

if (branding && web) {
    setInterval(() => {
        if (window.innerWidth >= 768) {
            isWeb = !isWeb;
            branding.style.opacity = isWeb ? "0" : "1";
            branding.style.transform = isWeb ? "scale(0.95)" : "scale(1)";
            web.style.opacity = isWeb ? "1" : "0";
            web.style.transform = isWeb ? "scale(1)" : "scale(0.95)";
        }
    }, 3000);
}