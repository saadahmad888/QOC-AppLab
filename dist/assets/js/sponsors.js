const video = document.getElementById('promoVideo');
const playBtn = document.getElementById('playBtn');

playBtn.addEventListener('click', () => {
    video.play();
    playBtn.style.display = 'none';
    video.removeAttribute('controls'); // ensure no controls
});


document.addEventListener('DOMContentLoaded', () => {

    // 10% visible animation
    const animateSections = document.querySelectorAll('.js-animate');

    if (animateSections.length) {
        const observer10 = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animated');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -100px 0px'
            }
        );

        animateSections.forEach(section => observer10.observe(section));
    }

});