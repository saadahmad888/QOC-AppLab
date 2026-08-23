const THUMB_DELAY = 4000;
const isRTL = document.documentElement.dir === 'rtl';

const thumbSwiper = new Swiper('.events-thumbnail-slider-box', {
    slidesPerView: 'auto',
    spaceBetween: 24,
    rtl: isRTL,
});

const mainSwiper = new Swiper('.events-main-slider-box', {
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
    const items = document.querySelectorAll('.events-thumbnail-slider-item');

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



document.addEventListener("DOMContentLoaded", function () {
    const filterCollapseEl = document.getElementById("filterCollapse");
    const bsCollapse = new bootstrap.Collapse(filterCollapseEl, {
        toggle: false
    });

    function handleResize() {
        if (window.innerWidth >= 992) {
            // Always show filters on desktop
            filterCollapseEl.classList.add("show");
        } else {
            // Collapse on mobile
            filterCollapseEl.classList.remove("show");
        }
    }

    handleResize();
    window.addEventListener("resize", handleResize);
});





const newsSwiperEl = document.querySelector('.discover-slider');

const newsSwiper = new Swiper(newsSwiperEl, {
    slidesPerView: 2,
    spaceBetween: 30,
    loop: true,
    speed: 800,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false
    },
    navigation: {
        nextEl: newsSwiperEl.querySelector('.arrow-right'),
        prevEl: newsSwiperEl.querySelector('.arrow-left')
    },
    breakpoints: {
        0: {
            slidesPerView: 1
        },
        768: {
            slidesPerView: 2
        }
    },
    on: {
        init(swiper) {
            updateNewsCounter(swiper);
        },
        slideChange(swiper) {
            updateNewsCounter(swiper);
        }
    }
});

function updateNewsCounter(swiper) {
    const container = swiper.el;

    const slidesCount = swiper.slides.filter(
        slide => !slide.classList.contains('swiper-slide-duplicate')
    ).length;

    const current = swiper.realIndex + 1;
    const format = n => (n < 10 ? `0${n}` : n);

    container.querySelector('.active-slide-number').innerText = format(current);
    container.querySelector('.total-slide-number').innerText = format(slidesCount);

    const progress = (current / slidesCount) * 100;
    container.querySelector('.active-progress-bar').style.width = `${progress}%`;
}