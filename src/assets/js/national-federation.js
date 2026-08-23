


// const newsSwiperEl = document.querySelector('.nf-slider');

// const newsSwiper = new Swiper(newsSwiperEl, {
//     slidesPerView: 2,
//     spaceBetween: 30,
//     loop: true,
//     speed: 800,
//     // autoplay: {
//     //     delay: 4000,
//     //     disableOnInteraction: false
//     // },
//     navigation: {
//         nextEl: newsSwiperEl.querySelector('.arrow-right'),
//         prevEl: newsSwiperEl.querySelector('.arrow-left')
//     },
//     breakpoints: {
//         0: {
//             slidesPerView: 1
//         },
//         768: {
//             slidesPerView: 2
//         }
//     },
//     on: {
//         init(swiper) {
//             updateNewsCounter(swiper);
//         },
//         slideChange(swiper) {
//             updateNewsCounter(swiper);
//         }
//     }
// });

// function updateNewsCounter(swiper) {
//     const container = swiper.el;

//     const slidesCount = swiper.slides.filter(
//         slide => !slide.classList.contains('swiper-slide-duplicate')
//     ).length;

//     const current = swiper.realIndex + 1;
//     const format = n => (n < 10 ? `0${n}` : n);

//     container.querySelector('.active-slide-number').innerText = format(current);
//     container.querySelector('.total-slide-number').innerText = format(slidesCount);

//     const progress = (current / slidesCount) * 100;
//     container.querySelector('.active-progress-bar').style.width = `${progress}%`;
// }



const newsSwiperEl = document.querySelector('.nf-slider');

const newsSwiper = new Swiper(newsSwiperEl, {
    slidesPerView: 2,
    spaceBetween: 30,
    loop: true,
    speed: 800,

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
            toggleNewsControls(swiper);
        },
        slideChange(swiper) {
            updateNewsCounter(swiper);
        },
        resize(swiper) {
            toggleNewsControls(swiper);
        }
    }
});


function toggleNewsControls(swiper) {
    const container = swiper.el;
    const nextBtn = container.querySelector('.arrow-right');
    const prevBtn = container.querySelector('.arrow-left');
    const currentNumber = container.querySelector('.active-slide-number');
    const totalNumber = container.querySelector('.total-slide-number');
    const progress = container.querySelector('.progress');

    const realSlidesCount = swiper.slides.filter(
        slide => !slide.classList.contains('swiper-slide-duplicate')
    ).length;

    const slidesPerView = swiper.params.slidesPerView === 'auto'
        ? swiper.slidesPerViewDynamic()
        : swiper.params.slidesPerView;

    // Hide controls if slides fit in view
    if (realSlidesCount <= slidesPerView) {
        nextBtn.style.display = 'none';
        prevBtn.style.display = 'none';
        currentNumber.style.display = 'none';
        totalNumber.style.display = 'none';
        progress.style.display = 'none';
    } else {
        nextBtn.style.display = '';
        prevBtn.style.display = '';
        currentNumber.style.display = '';
        totalNumber.style.display = '';
        progress.style.display = '';
    }
}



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
