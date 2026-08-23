const THUMB_DELAY = 4000;
const isRTL = document.documentElement.dir === 'rtl';

const thumbSwiper = new Swiper('.awards-thumbnail-slider-box', {
    slidesPerView: 'auto',
    spaceBetween: 24,
    rtl: isRTL,
});

const mainSwiper = new Swiper('.awards-main-slider-box', {
    effect: 'fade',
    fadeEffect: { crossFade: true },
    speed: 800,
    autoplay: {
        delay: THUMB_DELAY,
        disableOnInteraction: false,
    },
    rtl: isRTL,
    thumbs: { swiper: thumbSwiper },
    on: {
        init() {
            restartProgress(this.realIndex);
        },
        slideChangeTransitionStart() {
            restartProgress(this.realIndex);
        }
    }
});
function restartProgress(index) {
    const items = document.querySelectorAll('.awards-thumbnail-slider-item');

    items.forEach((item, i) => {
        const bar = item.querySelector('.progress-fill');
        if (!bar) return;

        // 🔹 If NOT active slide → animate back to 0
        if (i !== index) {
            bar.style.transition = 'transform 2s ease, width 2s ease';
            bar.style.width = '0%';
            bar.style.width = '0%';
            //- bar.style.transform = 'translateX(100%)';
        }
    });

    const active = items[index];
    if (!active) return;

    const bar = active.querySelector('.progress-fill');

    // 🔹 Reset instantly
    bar.style.transition = 'none';
    bar.style.width = '0%';

    // 🔴 Force reflow
    bar.offsetHeight;

    // 🔹 Animate to 100%
    bar.style.transition = `width ${THUMB_DELAY}ms linear`;
    bar.style.width = '100%';
}