document.addEventListener("DOMContentLoaded", function () {
    // Navbar toggler
    const toggler = document.querySelector('.navbar-toggler');
    const menu = document.querySelector('#navbarNav');
    if (toggler && menu) {
        toggler.addEventListener('click', function () {
            menu.classList.toggle('show');
        });
    }

    // Navbar shadow on scroll
    const nav = document.querySelector('.navbar');
    if (nav) {
        const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // Smooth scroll for in-page anchor links
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener('click', function (e) {
            const id = this.getAttribute('href');
            if (!id || id === '#') return;
            const target = document.querySelector(id);
            if (!target) return;
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            if (menu && menu.classList.contains('show')) {
                menu.classList.remove('show');
            }
        });
    });

    // Testimonial carousel
    const slides = document.querySelector('.testimonial-slide');
    const testimonials = document.querySelectorAll('.testimonial');
    if (slides && testimonials.length > 0) {
        let currentIndex = 0;
        let timer = null;
        function slideWidth() {
            const first = testimonials[0];
            return first ? first.offsetWidth + 24 : 0;
        }
        function slideTestimonials() {
            const w = slideWidth();
            if (!w) return;
            currentIndex++;
            if (currentIndex >= testimonials.length) currentIndex = 0;
            slides.style.transform = 'translateX(-' + (currentIndex * w) + 'px)';
        }
        function start() { timer = setInterval(slideTestimonials, 3500); }
        function stop() { if (timer) { clearInterval(timer); timer = null; } }
        start();
        const wrapper = document.querySelector('.testimonial-wrapper');
        if (wrapper) {
            wrapper.addEventListener('mouseenter', stop);
            wrapper.addEventListener('mouseleave', start);
        }
        window.addEventListener('resize', function () {
            const w = slideWidth();
            if (w) slides.style.transform = 'translateX(-' + (currentIndex * w) + 'px)';
        });
    }

    // Basic client-side form validation feedback
    const form = document.querySelector('form[action*="formsubmit"]');
    if (form) {
        form.addEventListener('submit', function (e) {
            const email = form.querySelector('input[type="email"]');
            const phone = form.querySelector('input[type="tel"]');
            if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
                e.preventDefault();
                email.focus();
                alert('Please enter a valid email address.');
                return;
            }
            if (phone && !/^[0-9+()\-\s]{7,20}$/.test(phone.value)) {
                e.preventDefault();
                phone.focus();
                alert('Please enter a valid phone number.');
            }
        });
    }

    // Reveal on scroll
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && reveals.length) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
            });
        }, { threshold: 0.12 });
        reveals.forEach(el => io.observe(el));
    } else {
        reveals.forEach(el => el.classList.add('in'));
    }
});