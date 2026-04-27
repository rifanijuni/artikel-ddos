// Reading progress bar
const progress = document.getElementById('progress');
const header = document.getElementById('site-header');

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = (scrollTop / docHeight) * 100;
    progress.style.width = pct + '%';

    if (scrollTop > 80) header.classList.add('shadow-[0_2px_24px_rgba(0,0,0,0.08)]');
    else header.classList.remove('shadow-[0_2px_24px_rgba(0,0,0,0.08)]');
});

// Reveal on scroll 
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
        setTimeout(() => {
        entry.target.classList.remove('opacity-0', 'translate-y-7');
        entry.target.classList.add('opacity-100', 'translate-y-0');
        }, i * 80);
        observer.unobserve(entry.target);
    }
    });
}, { threshold: 0.05 });

reveals.forEach(el => observer.observe(el));