// document.addEventListener('DOMContentLoaded', function () {
//     const amenitiesSliderEl = document.querySelector('.amenities-slider');

//     if (!amenitiesSliderEl) return;

//     const activeSlideEl = document.querySelector('.active-slide-number');
//     const totalSlideEl = document.querySelector('.total-slide-number');

//     const amenitiesSwiper = new Swiper(amenitiesSliderEl, {
//         slidesPerView: 1,
//         spaceBetween: 30,
//         speed: 800,
//         loop: false,

//         navigation: {
//             nextEl: '.controls-with-progress .arrow-right',
//             prevEl: '.controls-with-progress .arrow-left',
//         },

//         breakpoints: {
//             768: {
//                 slidesPerView: 2,
//             },
//             1024: {
//                 slidesPerView: 2.5,
//             },
//         },

//         on: {
//             init(swiper) {
//                 totalSlideEl.textContent = swiper.slides.length;
//                 activeSlideEl.textContent = swiper.realIndex + 1;
//             },
//             slideChange(swiper) {
//                 activeSlideEl.textContent = swiper.realIndex + 1;
//             },
//         },
//     });
// });

// document.addEventListener('DOMContentLoaded', function () {
//     const amenitiesSliderEl = document.querySelector('.amenities-slider');

//     if (!amenitiesSliderEl) return;

//     const activeSlideEl = document.querySelector('.active-slide-number');
//     const totalSlideEl = document.querySelector('.total-slide-number');

//     const formatNumber = (num) => num < 10 ? `0${num}` : num;

//     const amenitiesSwiper = new Swiper(amenitiesSliderEl, {
//         slidesPerView: 1,
//         spaceBetween: 30,
//         speed: 800,
//         loop: false,

//         navigation: {
//             nextEl: '.controls-with-progress .arrow-right',
//             prevEl: '.controls-with-progress .arrow-left',
//         },

//         breakpoints: {
//             768: { slidesPerView: 2 },
//             1024: { slidesPerView: 2.5 },
//         },

//         on: {
//             init(swiper) {
//                 totalSlideEl.textContent = formatNumber(swiper.slides.length);
//                 activeSlideEl.textContent = formatNumber(swiper.realIndex + 1);
//             },
//             slideChange(swiper) {
//                 activeSlideEl.textContent = formatNumber(swiper.realIndex + 1);
//             },
//         },
//     });
// });


document.addEventListener('DOMContentLoaded', function () {
    const amenitiesSliderEl = document.querySelector('.amenities-slider');

    if (!amenitiesSliderEl) return;

    const activeSlideEl = document.querySelector('.active-slide-number');
    const totalSlideEl = document.querySelector('.total-slide-number');
    const controlsEl = document.querySelector('.controls-with-progress');

    const formatNumber = (num) => num < 10 ? `0${num}` : num;

    const amenitiesSwiper = new Swiper(amenitiesSliderEl, {
        slidesPerView: 1,
        spaceBetween: 30,
        speed: 800,
        loop: false,

        navigation: {
            nextEl: '.controls-with-progress .arrow-right',
            prevEl: '.controls-with-progress .arrow-left',
        },

        breakpoints: {
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 2.5 },
        },

        on: {
            init(swiper) {
                const totalSlides = swiper.slides.length;
                totalSlideEl.textContent = formatNumber(totalSlides);
                activeSlideEl.textContent = formatNumber(swiper.realIndex + 1);

                // Hide controls if less than 3 slides
                if (totalSlides < 3) {
                    controlsEl.style.display = 'none';
                } else {
                    controlsEl.style.display = 'flex'; // or 'block' depending on your layout
                }
            },
            slideChange(swiper) {
                activeSlideEl.textContent = formatNumber(swiper.realIndex + 1);
            },
        },
    });
});

