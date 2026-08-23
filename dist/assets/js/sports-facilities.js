document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.js-animate');
    if (!sections.length) return;

    const observer = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    observer.unobserve(entry.target); // run once
                }
            });
        },
        {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        }
    );

    sections.forEach(section => observer.observe(section));
});

