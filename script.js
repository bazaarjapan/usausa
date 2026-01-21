document.addEventListener('DOMContentLoaded', () => {
    // Reveal animations on scroll
    const faders = document.querySelectorAll('.fade-in');
    
    const appearOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('appear');
            observer.unobserve(entry.target);
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // Add some "fluffy" mouse movement effect to the hero image
    const heroImg = document.getElementById('hero-img');
    if (heroImg) {
        document.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth / 2 - e.pageX) / 50;
            const y = (window.innerHeight / 2 - e.pageY) / 50;
            heroImg.style.transform = `translate(${x}px, ${y}px) rotate(${x/5}deg)`;
        });
    }

    // Scroll header background change
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '10px 5%';
            header.style.background = 'rgba(255, 255, 255, 0.9)';
        } else {
            header.style.padding = '20px 5%';
            header.style.background = 'rgba(255, 255, 255, 0.7)';
        }
    });

    // Gallery Item Hover Sound or Effect (Visual only for now)
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.backgroundColor = '#fff9c4';
        });
        item.addEventListener('mouseleave', () => {
            item.style.backgroundColor = 'white';
        });
    });
});
