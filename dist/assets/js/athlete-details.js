// document.addEventListener("DOMContentLoaded", () => {

//     const newsSwiperEl = document.querySelector(".news-slider");
//     if (!newsSwiperEl) return;

//     const newsSwiper = new Swiper(newsSwiperEl, {
//         slidesPerView: 2,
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
//             768: { slidesPerView: 2 }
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