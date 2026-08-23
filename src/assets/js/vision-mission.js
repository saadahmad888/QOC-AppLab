document.addEventListener('DOMContentLoaded', () => {
    const section = document.querySelector('.vision-and-mission-animation');

    if (!section) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    section.classList.add('animated');
                    observer.unobserve(section); // run once
                }
            });
        },
        {
            threshold: 0.3 // 30% visible
        }
    );

    observer.observe(section);
});
