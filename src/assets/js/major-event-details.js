// document.addEventListener("DOMContentLoaded", () => {

//     const newsSwiperEl = document.querySelector(".venues-slider");
//     if (!newsSwiperEl) return;

//     const newsSwiper = new Swiper(newsSwiperEl, {
//         slidesPerView: 3,
//         spaceBetween: 30,
//         loop: true,
//         speed: 800,
//         autoplay: {
//             delay: 4000,
//             disableOnInteraction: false
//         },
//         navigation: {
//             nextEl: newsSwiperEl.querySelector(".arrow-right"),
//             prevEl: newsSwiperEl.querySelector(".arrow-left")
//         },
//         breakpoints: {
//             0: { slidesPerView: 1 },
//             768: { slidesPerView: 2 },
//             991: { slidesPerView: 3 }
//         },
//         on: {
//             init: updateNewsCounter,
//             slideChange: updateNewsCounter
//         }
//     });

// });

// function updateNewsCounter(swiper) {
//     const container = swiper.el;
//     if (!container) return;

//     const activeEl = container.querySelector(".active-slide-number");
//     const totalEl = container.querySelector(".total-slide-number");
//     const progressWrap = container.querySelector(".progress");
//     const progressEl = container.querySelector(".active-progress-bar");
//     const arrows = container.querySelectorAll(".arrow-left, .arrow-right");

//     if (!activeEl || !totalEl || !progressEl || !progressWrap) return;

//     // Count real slides (exclude duplicates)
//     const realSlidesCount = swiper.slides.filter(
//         slide => !slide.classList.contains("swiper-slide-duplicate")
//     ).length;

//     /* ------------------------------
//         HIDE PROGRESS IF ≤ 2 SLIDES
//     --------------------------------*/
//     if (realSlidesCount <= 2) {
//         progressWrap.style.display = "none";

//         // Optional: also hide arrows & numbers
//         arrows.forEach(btn => btn.style.display = "none");
//         activeEl.style.display = "none";
//         totalEl.style.display = "none";
//         return;
//     } else {
//         progressWrap.style.display = "";
//         arrows.forEach(btn => btn.style.display = "");
//         activeEl.style.display = "";
//         totalEl.style.display = "";
//     }

//     const current = swiper.realIndex + 1;
//     const format = n => (n < 10 ? `0${n}` : n);

//     activeEl.textContent = format(current);
//     totalEl.textContent = format(realSlidesCount);
//     progressEl.style.width = `${(current / realSlidesCount) * 100}%`;
// }



// // Sports Slider

// document.addEventListener("DOMContentLoaded", () => {

//     const newsSwiperEl = document.querySelector(".major-event-sports-slider");
//     if (!newsSwiperEl) return;

//     const newsSwiper = new Swiper(newsSwiperEl, {
//         slidesPerView: 6,
//         spaceBetween: 30,
//         loop: true,
//         speed: 800,
//         autoplay: {
//             delay: 4000,
//             disableOnInteraction: false
//         },
//         navigation: {
//             nextEl: newsSwiperEl.querySelector(".arrow-right"),
//             prevEl: newsSwiperEl.querySelector(".arrow-left")
//         },
//         breakpoints: {
//             0: { slidesPerView: 2 },
//             576: { slidesPerView: 2 },
//             768: { slidesPerView: 3 },
//             991: { slidesPerView: 6 }
//         },
//         on: {
//             init: updateNewsCounter,
//             slideChange: updateNewsCounter
//         }
//     });

// });

// function updateNewsCounter(swiper) {
//     const container = swiper.el;
//     if (!container) return;

//     const activeEl = container.querySelector(".active-slide-number");
//     const totalEl = container.querySelector(".total-slide-number");
//     const progressWrap = container.querySelector(".progress");
//     const progressEl = container.querySelector(".active-progress-bar");
//     const arrows = container.querySelectorAll(".arrow-left, .arrow-right");

//     if (!activeEl || !totalEl || !progressEl || !progressWrap) return;

//     // Count real slides (exclude duplicates)
//     const realSlidesCount = swiper.slides.filter(
//         slide => !slide.classList.contains("swiper-slide-duplicate")
//     ).length;

//     /* ------------------------------
//         HIDE PROGRESS IF ≤ 2 SLIDES
//     --------------------------------*/
//     if (realSlidesCount <= 6) {
//         progressWrap.style.display = "none";

//         // Optional: also hide arrows & numbers
//         arrows.forEach(btn => btn.style.display = "none");
//         activeEl.style.display = "none";
//         totalEl.style.display = "none";
//         return;
//     } else {
//         progressWrap.style.display = "";
//         arrows.forEach(btn => btn.style.display = "");
//         activeEl.style.display = "";
//         totalEl.style.display = "";
//     }

//     const current = swiper.realIndex + 1;
//     const format = n => (n < 10 ? `0${n}` : n);

//     activeEl.textContent = format(current);
//     totalEl.textContent = format(realSlidesCount);
//     progressEl.style.width = `${(current / realSlidesCount) * 100}%`;
// }


// Header Slider



document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
        VENUES SLIDER
    ====================================================== */

    const venueEl = document.querySelector(".venues-slider");

    if (venueEl) {

        const venueSwiper = new Swiper(venueEl, {
            slidesPerView: 3,
            spaceBetween: 30,
            loop: true,
            speed: 800,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false
            },
            navigation: {
                nextEl: venueEl.querySelector(".arrow-right"),
                prevEl: venueEl.querySelector(".arrow-left")
            },
            breakpoints: {
                0: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                991: { slidesPerView: 3 }
            },
            on: {
                init: updateVenueCounter,
                slideChange: updateVenueCounter
            }
        });

    }


    /* =====================================================
        SPORTS SLIDER
    ====================================================== */

    const sportsEl = document.querySelector(".major-event-sports-slider");

    if (sportsEl) {

        const sportsSwiper = new Swiper(sportsEl, {
            slidesPerView: 6,
            spaceBetween: 30,
            loop: true,
            speed: 800,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false
            },
            navigation: {
                nextEl: sportsEl.querySelector(".arrow-right"),
                prevEl: sportsEl.querySelector(".arrow-left")
            },
            breakpoints: {
                0: { slidesPerView: 2 },
                576: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                991: { slidesPerView: 6 }
            },
            on: {
                init: updateSportsCounter,
                slideChange: updateSportsCounter
            }
        });

    }

});


/* =====================================================
    VENUE COUNTER (Hide if ≤ 3)
===================================================== */

function updateVenueCounter(swiper) {

    handleSliderUI(swiper, 3);

}


/* =====================================================
    SPORTS COUNTER (Hide if ≤ 6)
===================================================== */

function updateSportsCounter(swiper) {

    handleSliderUI(swiper, 6);

}


/* =====================================================
    COMMON FUNCTION
===================================================== */

function handleSliderUI(swiper, hideLimit) {

    const container = swiper.el;
    if (!container) return;

    const activeEl = container.querySelector(".active-slide-number");
    const totalEl = container.querySelector(".total-slide-number");
    const progressWrap = container.querySelector(".progress");
    const progressEl = container.querySelector(".active-progress-bar");
    const arrows = container.querySelectorAll(".arrow-left, .arrow-right");

    if (!activeEl || !totalEl || !progressEl || !progressWrap) return;

    // Count only real slides (exclude duplicates from loop)
    const realSlidesCount = swiper.slides.filter(
        slide => !slide.classList.contains("swiper-slide-duplicate")
    ).length;

    /* ------------------------------
        HIDE IF SLIDES <= LIMIT
    --------------------------------*/
    if (realSlidesCount <= hideLimit) {

        progressWrap.style.display = "none";
        arrows.forEach(btn => btn.style.display = "none");
        activeEl.style.display = "none";
        totalEl.style.display = "none";

        return;

    } else {

        progressWrap.style.display = "";
        arrows.forEach(btn => btn.style.display = "");
        activeEl.style.display = "";
        totalEl.style.display = "";
    }

    const current = swiper.realIndex + 1;
    const format = n => (n < 10 ? `0${n}` : n);

    activeEl.textContent = format(current);
    totalEl.textContent = format(realSlidesCount);
    progressEl.style.width = `${(current / realSlidesCount) * 100}%`;
}



document.addEventListener("DOMContentLoaded", () => {

    const headerSection = document.querySelector('.major-event-details-header');
    if (!headerSection) return;

    const sliderEl = headerSection.querySelector('.major-events-main-slider');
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

