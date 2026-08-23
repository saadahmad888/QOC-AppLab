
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

    // 50% visible animation
    const animateSections50 = document.querySelectorAll('.js-animate-50');

    if (animateSections50.length) {
        const observer50 = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animated');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.6 // 50% of section visible
            }
        );

        animateSections50.forEach(section => observer50.observe(section));
    }

});



// document.addEventListener("DOMContentLoaded", function () {

//     const section = document.querySelector(".olympic-sports-athletes");
//     if (!section) return;

//     const activeEl = section.querySelector(".active-slide-number");
//     const totalEl = section.querySelector(".total-slide-number");

//     // Thumbnail slider (always 1 slide)
//     const thumbSwiper = new Swiper(
//         section.querySelector(".thumbnail-swiper"),
//         {
//             slidesPerView: 1,
//             effect: "fade",
//             fadeEffect: { crossFade: true },
//             allowTouchMove: false
//         }
//     );

//     // Athlete slider (responsive)
//     const athleteSwiper = new Swiper(
//         section.querySelector(".athlete-slider"),
//         {
//             loop: true,
//             centeredSlides: true,
//             slideToClickedSlide: true,

//             speed: 1000,

//             // Default (mobile first)
//             slidesPerView: 1,
//             spaceBetween: 16,

//             breakpoints: {
//                 576: {
//                     slidesPerView: 1.2,
//                     spaceBetween: 20
//                 },
//                 768: {
//                     slidesPerView: 1,
//                     spaceBetween: 24
//                 },
//                 1024: {
//                     slidesPerView: 3,
//                     spaceBetween: 30
//                 }
//             },

//             thumbs: {
//                 swiper: thumbSwiper
//             },

//             // on: {
//             //     init(swiper) {
//             //         totalEl.textContent = String(
//             //             thumbSwiper.slides.length
//             //         ).padStart(2, "0");

//             //         activeEl.textContent = String(
//             //             swiper.realIndex + 1
//             //         ).padStart(2, "0");
//             //     },
//             //     slideChange(swiper) {
//             //         activeEl.textContent = String(
//             //             swiper.realIndex + 1
//             //         ).padStart(2, "0");
//             //     }
//             // }
//             on: {
//                 init(swiper) {
//                     const totalSlides = thumbSwiper.slides.length;
//                     const arrowLeft = section.querySelector(".arrow-left");
//                     const arrowRight = section.querySelector(".arrow-right");
//                     const currentSlide = section.querySelector(".active-slide-number");
//                     const slideSeparator = section.querySelector(".separator");
//                     const allSlides = section.querySelector(".total-slide-number");

//                     totalEl.textContent = String(totalSlides).padStart(2, "0");
//                     activeEl.textContent = "01";

//                     // ✅ Hide controls if only 1 item
//                     if (totalSlides <= 1) {
//                         arrowLeft && (arrowLeft.style.display = "none");
//                         arrowRight && (arrowRight.style.display = "none");
//                         currentSlide && (currentSlide.style.display = "none");
//                         slideSeparator && (slideSeparator.style.display = "none");
//                         allSlides && (allSlides.style.display = "none");

//                         swiper.allowTouchMove = false;

//                         if (swiper.loop) {
//                             swiper.loopDestroy();
//                         }
//                     }
//                 },

//                 slideChange(swiper) {
//                     activeEl.textContent = String(
//                         swiper.realIndex + 1
//                     ).padStart(2, "0");
//                 }
//             }

//         }
//     );

//     // Controls (scoped)
//     section.querySelector(".arrow-left")?.addEventListener("click", () => {
//         athleteSwiper.slidePrev();
//     });

//     section.querySelector(".arrow-right")?.addEventListener("click", () => {
//         athleteSwiper.slideNext();
//     });


//     const controls = section.querySelector(".slider-controls"); // wrapper for arrows
//     const counter = section.querySelector(".slider-counter");   // wrapper for numbers

//     function handleSingleSlide(swiper) {
//         const totalSlides = swiper.slides.length;

//         if (totalSlides <= 1) {
//             // Hide arrows & counter
//             controls && (controls.style.display = "none");
//             counter && (counter.style.display = "none");

//             // Disable swiper behavior
//             swiper.allowTouchMove = false;
//             swiper.loopDestroy?.();
//         }
//     }

// });




// document.addEventListener("DOMContentLoaded", function () {

//     const athleteEl = document.querySelector(".athlete-slider .swiper-wrapper");
//     const thumbEl = document.querySelector(".thumbnail-swiper .swiper-wrapper");
//     const controls = document.querySelector(".athlete-thumbnail-slider .controls");

//     if (!athleteEl || !thumbEl) return;

//     const originalSlides = Array.from(athleteEl.children);
//     const thumbSlides = Array.from(thumbEl.children);

//     const slidesCount = originalSlides.length;

//     const activeNumberEl = document.querySelector(".active-slide-number");
//     const totalNumberEl = document.querySelector(".total-slide-number");
//     const nextBtn = document.querySelector(".arrow-right");
//     const prevBtn = document.querySelector(".arrow-left");

//     if (slidesCount <= 1 && controls) {
//         controls.style.display = "none";
//     }

//     // 🔥 MANUAL DUPLICATION (only if 3+ slides)
//     if (slidesCount >= 3) {

//         // Clone last 2 to beginning
//         athleteEl.prepend(originalSlides[slidesCount - 1].cloneNode(true));
//         athleteEl.prepend(originalSlides[slidesCount - 2].cloneNode(true));

//         // Clone first 2 to end
//         athleteEl.append(originalSlides[0].cloneNode(true));
//         athleteEl.append(originalSlides[1].cloneNode(true));

//         // Do same for thumbnails
//         thumbEl.prepend(thumbSlides[slidesCount - 1].cloneNode(true));
//         thumbEl.prepend(thumbSlides[slidesCount - 2].cloneNode(true));

//         thumbEl.append(thumbSlides[0].cloneNode(true));
//         thumbEl.append(thumbSlides[1].cloneNode(true));
//     }

//     const athleteSwiper = new Swiper(".athlete-slider", {
//         slidesPerView: 3,
//         centeredSlides: true,
//         spaceBetween: 0,
//         speed: 1000,
//         initialSlide: slidesCount >= 3 ? 2 : 0, // start on real first
//         navigation: {
//             nextEl: nextBtn,
//             prevEl: prevBtn,
//         },
//         breakpoints: {
//             0: {
//                 slidesPerView: 1,
//                 centeredSlides: true,
//             },
//             768: {
//                 slidesPerView: 3,
//                 centeredSlides: true,
//             }
//         }
//     });

//     const thumbnailSwiper = new Swiper(".thumbnail-swiper", {
//         slidesPerView: 1,
//         allowTouchMove: false,
//         effect: "fade",
//         fadeEffect: { crossFade: true },
//         initialSlide: slidesCount >= 3 ? 2 : 0,
//     });

//     function updateActive(index) {
//         if (!activeNumberEl) return;
//         activeNumberEl.textContent = String(index + 1).padStart(2, "0");
//     }

//     athleteSwiper.on("slideChange", function () {
//         let realIndex;

//         if (slidesCount >= 3) {
//             realIndex = (this.activeIndex - 2 + slidesCount) % slidesCount;
//         } else {
//             realIndex = this.activeIndex;
//         }

//         thumbnailSwiper.slideTo(this.activeIndex);
//         updateActive(realIndex);
//     });

//     if (totalNumberEl) {
//         totalNumberEl.textContent = String(slidesCount).padStart(2, "0");
//     }

//     updateActive(0);

// });



// document.addEventListener("DOMContentLoaded", function () {

//     const athleteEl = document.querySelector(".athlete-slider .swiper-wrapper");
//     const thumbEl = document.querySelector(".thumbnail-swiper .swiper-wrapper");
//     const controls = document.querySelector(".athlete-thumbnail-slider .controls");

//     if (!athleteEl || !thumbEl) return;

//     const originalSlides = Array.from(athleteEl.children);
//     const thumbSlides = Array.from(thumbEl.children);

//     const slidesCount = originalSlides.length;

//     const activeNumberEl = document.querySelector(".active-slide-number");
//     const totalNumberEl = document.querySelector(".total-slide-number");
//     const nextBtn = document.querySelector(".arrow-right");
//     const prevBtn = document.querySelector(".arrow-left");

//     if (slidesCount <= 1 && controls) {
//         controls.style.display = "none";
//     }

//     // MANUAL DUPLICATION – clone 3 on each side for reliable loop with slidesPerView:3 + centered
//     let extra = 0;
//     if (slidesCount >= 3) {
//         // Prepend last 3 originals (reversed order)
//         for (let i = 1; i <= 3; i++) {
//             const idx = (slidesCount - i + slidesCount) % slidesCount;
//             athleteEl.prepend(originalSlides[idx].cloneNode(true));
//             thumbEl.prepend(thumbSlides[idx].cloneNode(true));
//         }

//         // Append first 3 originals
//         for (let i = 0; i < 3; i++) {
//             const idx = i % slidesCount;
//             athleteEl.append(originalSlides[idx].cloneNode(true));
//             thumbEl.append(thumbSlides[idx].cloneNode(true));
//         }

//         extra = 3;  // we prepended 3 → real slides start at index 3
//     }

//     const athleteSwiper = new Swiper(".athlete-slider", {
//         slidesPerView: 3,
//         centeredSlides: true,
//         spaceBetween: 0,
//         speed: 1000,
//         initialSlide: extra,           // start on first real slide
//         navigation: {
//             nextEl: nextBtn,
//             prevEl: prevBtn,
//         },
//         breakpoints: {
//             0: {
//                 slidesPerView: 1,
//                 centeredSlides: true,
//             },
//             768: {
//                 slidesPerView: 3,
//                 centeredSlides: true,
//             }
//         }
//     });

//     const thumbnailSwiper = new Swiper(".thumbnail-swiper", {
//         slidesPerView: 1,
//         allowTouchMove: false,
//         effect: "fade",
//         fadeEffect: { crossFade: true },
//         initialSlide: extra,
//     });

//     function updateActive(realIndex) {
//         if (!activeNumberEl) return;
//         activeNumberEl.textContent = String(realIndex + 1).padStart(2, "0");
//     }

//     athleteSwiper.on("slideChange", function () {
//         // activeIndex includes the prepended clones
//         let realIndex = this.activeIndex - extra;

//         // Handle negative & wrap around
//         realIndex = (realIndex % slidesCount + slidesCount) % slidesCount;

//         thumbnailSwiper.slideTo(realIndex);
//         updateActive(realIndex);
//     });

//     if (totalNumberEl) {
//         totalNumberEl.textContent = String(slidesCount).padStart(2, "0");
//     }

//     // Initial update (starts at real 0)
//     updateActive(0);

// });


document.addEventListener("DOMContentLoaded", function () {

    const athleteEl = document.querySelector(".athlete-slider .swiper-wrapper");
    const thumbEl = document.querySelector(".thumbnail-swiper .swiper-wrapper");
    const controls = document.querySelector(".athlete-thumbnail-slider .controls");

    if (!athleteEl || !thumbEl) return;

    const originalSlides = Array.from(athleteEl.children);
    const thumbSlides = Array.from(thumbEl.children);
    const slidesCount = originalSlides.length;

    const activeNumberEl = document.querySelector(".active-slide-number");
    const totalNumberEl = document.querySelector(".total-slide-number");
    const nextBtn = document.querySelector(".arrow-right");
    const prevBtn = document.querySelector(".arrow-left");

    if (slidesCount <= 1 && controls) {
        controls.style.display = "none";
    }

    let extra = 0;

    // MANUAL DUPLICATION – clone full original slides on each side
    if (slidesCount >= 3) {
        // Prepend all original slides in reverse order
        for (let i = slidesCount - 1; i >= 0; i--) {
            athleteEl.prepend(originalSlides[i].cloneNode(true));
            thumbEl.prepend(thumbSlides[i].cloneNode(true));
        }

        // Append all original slides
        for (let i = 0; i < slidesCount; i++) {
            athleteEl.append(originalSlides[i].cloneNode(true));
            thumbEl.append(thumbSlides[i].cloneNode(true));
        }

        extra = slidesCount; // real slides start at index = slidesCount
    }

    const athleteSwiper = new Swiper(".athlete-slider", {
        slidesPerView: 3,
        centeredSlides: true,
        spaceBetween: 0,
        speed: 1000,
        initialSlide: extra,
        navigation: {
            nextEl: nextBtn,
            prevEl: prevBtn,
        },
        breakpoints: {
            0: { slidesPerView: 1, centeredSlides: true },
            768: { slidesPerView: 3, centeredSlides: true }
        }
    });

    const thumbnailSwiper = new Swiper(".thumbnail-swiper", {
        slidesPerView: 1,
        allowTouchMove: false,
        effect: "fade",
        fadeEffect: { crossFade: true },
        initialSlide: extra,
    });

    function updateActive(realIndex) {
        if (!activeNumberEl) return;
        activeNumberEl.textContent = String(realIndex + 1).padStart(2, "0");
    }

    athleteSwiper.on("slideChange", function () {
        let realIndex = this.activeIndex - extra;
        // Wrap around
        realIndex = (realIndex % slidesCount + slidesCount) % slidesCount;
        thumbnailSwiper.slideTo(realIndex);
        updateActive(realIndex);
    });

    if (totalNumberEl) {
        totalNumberEl.textContent = String(slidesCount).padStart(2, "0");
    }

    // Initial update
    updateActive(0);

});
