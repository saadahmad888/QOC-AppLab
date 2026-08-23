(function () {
    const SECTION_SELECTOR = '.media-center-main-slider-box';
    const SLIDE_DELAY = 4000;
    const isRTL = document.documentElement.dir === 'rtl';

    // 🔒 Exit if this section doesn't exist
    const sliderEl = document.querySelector(SECTION_SELECTOR);
    if (!sliderEl) return;

    // 🧠 Create Swiper ONLY for this section
    new Swiper(sliderEl, {
        effect: 'fade',
        fadeEffect: { crossFade: true },
        speed: 800,
        rtl: isRTL,
        autoplay: {
            delay: SLIDE_DELAY,
            disableOnInteraction: false,
        },
        loop: true,
    });
})();
