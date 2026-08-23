// Header Slider
document.addEventListener("DOMContentLoaded", () => {

    const headerSection = document.querySelector('.news-details-header');
    if (!headerSection) return;

    const sliderEl = headerSection.querySelector('.news-main-slider');
    const prevBtn = headerSection.querySelector('.previous-btn');
    const nextBtn = headerSection.querySelector('.next-btn');

    if (!sliderEl) return;

    const headerSwiper = new Swiper(sliderEl, {
        effect: 'fade',
        fadeEffect: { crossFade: true },
        speed: 800,
        loop: true,
        // autoplay: {
        //     delay: 4000,
        //     disableOnInteraction: false,
        // },
        navigation: {
            prevEl: prevBtn,
            nextEl: nextBtn
        }
    });

});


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

