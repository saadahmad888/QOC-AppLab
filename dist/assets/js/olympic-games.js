document.addEventListener('DOMContentLoaded', () => {

    const olympicSection = document.querySelector('.olympic-games-header');
    if (!olympicSection) return;

    const sliderEl = olympicSection.querySelector('.olympic-game-slider.swiper');
    if (!sliderEl) return;

    const prevBtn = olympicSection.querySelector('.previous-btn');
    const nextBtn = olympicSection.querySelector('.next-btn');
    const currentEl = olympicSection.querySelector('.current-page');
    const totalEl = olympicSection.querySelector('.total-pages');
    const controlsWrap = olympicSection.querySelector('.controls');

    const swiper = new Swiper(sliderEl, {
        slidesPerView: 1,

        effect: 'fade',
        fadeEffect: { crossFade: true },

        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
        },

        speed: 900,
        loop: false,
        observer: true,
        observeParents: true,
        watchSlidesProgress: true,

        navigation: {
            nextEl: nextBtn,
            prevEl: prevBtn
        },

        on: {
            init(swiper) {
                updateCounter(swiper);
                handleVideos(swiper);
                toggleControls(swiper); // ✅ NEW
            },
            slideChange(swiper) {
                updateCounter(swiper);
                handleVideos(swiper);
            },
            observerUpdate(swiper) {
                toggleControls(swiper); // ✅ NEW (handles dynamic slides)
            }
        }
    });

    /* ==========================
       Helpers
    ========================== */

    function updateCounter(swiper) {
        if (totalEl) {
            totalEl.textContent = String(swiper.slides.length).padStart(2, '0');
        }
        if (currentEl) {
            currentEl.textContent = String(swiper.realIndex + 1).padStart(2, '0');
        }
    }

    function toggleControls(swiper) {
        if (!controlsWrap) return;

        const hasMultipleSlides = swiper.slides.length > 1;

        controlsWrap.style.display = hasMultipleSlides ? '' : 'none';
    }

    function handleVideos(swiper) {
        swiper.slides.forEach(slide => {
            const video = slide.querySelector('video');
            if (video) {
                video.pause();
                video.currentTime = 0;
            }
        });

        const activeSlide = swiper.slides[swiper.activeIndex];
        const activeVideo = activeSlide?.querySelector('video');

        if (activeVideo) {
            activeVideo.play().catch(() => {});
        }
    }

});