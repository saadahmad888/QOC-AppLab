// // Fancybox.bind("[data-fancybox]", {
// //     Thumbs: {
// //         type: "classic",
// //         axis: "y",
// //         position: "right",
// //     },

// //     // Toolbar: {
// //     //     display: {
// //     //         left: [],
// //     //         middle: ["prev", "counter", "next"],
// //     //         right: ["close"],
// //     //     },
// //     // },
// //     Toolbar: false,
// //     Carousel: {
// //         Navigation: false,
// //     },

// //     // 🔴 REAL FIX (Panzoom)
// //     Panzoom: {
// //         wheel: false,   // mouse scroll zoom
// //         pinch: false,   // trackpad / touch pinch
// //         maxScale: 1,    // prevent zoom in
// //     },

// //     Image: {
// //         zoom: false,    // disable dbl-click zoom
// //     },
// // });


// Fancybox.bind("[data-fancybox]", {
//     Thumbs: {
//         type: "classic",
//         axis: "y",
//         position: "right",
//     },

//     Toolbar: false,

//     Carousel: {
//         Navigation: false,
//         infinite: true,
//     },

//     Panzoom: {
//         wheel: false,
//         pinch: false,
//         maxScale: 1,
//     },

//     Image: {
//         zoom: false,
//     },

//     on: {
//         ready: syncThumbsToCenter,
//         change: syncThumbsToCenter,
//     },
// });




// function syncThumbsToCenter(fancybox) {
//     const thumbs = fancybox?.Thumbs;
//     if (!thumbs) return;

//     const viewport = thumbs.container?.querySelector(".f-thumbs__viewport");
//     const active = thumbs.container?.querySelector(".f-thumbs__slide.is-selected");

//     if (!viewport || !active) return;

//     const viewportRect = viewport.getBoundingClientRect();
//     const activeRect = active.getBoundingClientRect();

//     // Current scroll position
//     const currentScroll = viewport.scrollTop;

//     // Calculate scroll so active thumb is vertically centered
//     const offset =
//         (activeRect.top - viewportRect.top) -
//         (viewportRect.height / 2 - activeRect.height / 2);

//     viewport.scrollTo({
//         top: currentScroll + offset,
//         behavior: "smooth",
//     });
// }



// let thumbsRAF;
// function syncThumbsToCenter(fancybox) {
//     cancelAnimationFrame(thumbsRAF);

//     thumbsRAF = requestAnimationFrame(() => {
//         const thumbs = fancybox?.Thumbs;
//         if (!thumbs) return;

//         const viewport = thumbs.container.querySelector(".f-thumbs__viewport");
//         const active = thumbs.container.querySelector(".f-thumbs__slide.is-selected");
//         if (!viewport || !active) return;

//         const v = viewport.getBoundingClientRect();
//         const a = active.getBoundingClientRect();

//         viewport.scrollTop +=
//             (a.top - v.top) - (v.height / 2 - a.height / 2);
//     });
// }


// (function ($) {

//     let mainSwiper = null;
//     let thumbSwiper = null;

//     $(document).ready(function () {

//         // ===============================
//         // OPEN POPUP (AJAX FRIENDLY)
//         // ===============================
//         $(document).on('click', '.gallery-detail-item', function (e) {
//             e.preventDefault();

//             const $clicked = $(this);
//             const category = $clicked.data('popup-category');

//             const $items = $clicked.closest('.tab-pane')
//                 .find(`.gallery-detail-item[data-popup-category="${category}"]`);

//             const startIndex = $items.index($clicked);

//             const $popup = $('.gallery-popup-modal');
//             const $mainWrapper = $popup.find('.gallery-main .swiper-wrapper');
//             const $thumbWrapper = $popup.find('.gallery-thumbs .swiper-wrapper');

//             $mainWrapper.empty();
//             $thumbWrapper.empty();

//             // Build slides
//             $items.each(function () {
//                 const $item = $(this);
//                 const src = $item.attr('href');
//                 const poster = $item.find('img').attr('src');
//                 const day = $item.data('details-date-day');
//                 const date = $item.data('details-date');
//                 const desc = $item.data('details-description');
//                 const tags = $item.data('details-tag') || '';
//                 const isVideo = category === 'video';

//                 const tagHtml = tags.split(',')
//                     .map(t => `<span>${t.trim()}</span>`)
//                     .join('');

//                 $mainWrapper.append(`
//                     <div class="swiper-slide"
//                         data-day="${day}"
//                         data-date="${date}"
//                         data-desc="${desc}"
//                         data-tag="${tags}">
//                         ${isVideo ? `
//                             <div class="video-wrapper">
//                                 <img class="video-poster" src="${poster}" />
//                                 <video preload="metadata" playsinline>
//                                     <source src="${src}" type="video/mp4">
//                                 </video>
//                                 <button class="video-play-btn"></button>
//                             </div>
//                         ` : `
//                             <img src="${src}" />
//                         `}
//                         <div class="slide-info">
//                             <div>
//                                 <div class="sports-tag-box">${tagHtml}</div>
//                                 <p class="description">${desc}</p>
//                             </div>
//                             <div class="date">
//                                 <span class="day">${day}</span>
//                                 <span class="month">${date}</span>
//                             </div>
//                         </div>
//                     </div>
//                 `);

//                 $thumbWrapper.append(`
//                     <div class="swiper-slide">
//                         <img src="${poster}" />
//                     </div>
//                 `);
//             });

//             $popup.addClass('active');

//             if (mainSwiper) mainSwiper.destroy(true, true);
//             if (thumbSwiper) thumbSwiper.destroy(true, true);

//             // ===============================
//             // THUMB SWIPER (LOOPED)
//             // ===============================
//             thumbSwiper = new Swiper('.gallery-thumbs', {
//                 direction: 'vertical',
//                 slidesPerView: 7,
//                 spaceBetween: 10,
//                 loop: true,
//                 centeredSlides: true,
//                 slideToClickedSlide: false,
//                 watchSlidesProgress: true,
//             });

//             // ===============================
//             // MAIN SWIPER (LOOPED)
//             // ===============================
//             mainSwiper = new Swiper('.gallery-main', {
//                 initialSlide: startIndex,
//                 loop: true,
//                 navigation: {
//                     nextEl: '.gallery-next',
//                     prevEl: '.gallery-prev'
//                 },
//                 on: {
//                     init() {
//                         this.slideToLoop(startIndex, 0);
//                         updateDetails.call(this);
//                         syncThumbWithMain(this.realIndex);
//                     },
//                     slideChange() {
//                         pauseAllVideos();
//                         updateDetails.call(this);
//                         syncThumbWithMain(this.realIndex);
//                     }
//                 }
//             });

//             // ===============================
//             // THUMB CLICK → MOVE MAIN
//             // ===============================
//             thumbSwiper.on('click', function () {
//                 if (typeof thumbSwiper.clickedIndex === 'undefined') return;

//                 const clickedSlide =
//                     thumbSwiper.slides[thumbSwiper.clickedIndex];

//                 const realIndex =
//                     parseInt(clickedSlide.getAttribute('data-swiper-slide-index'));

//                 mainSwiper.slideToLoop(realIndex);
//             });

//             $('.gallery-counter .total').text($items.length);
//         });

//         // ===============================
//         // SYNC THUMB WITH MAIN
//         // ===============================
//         function syncThumbWithMain(realIndex) {

//             if (!thumbSwiper) return;

//             // Remove old active
//             thumbSwiper.slides.forEach(slide => {
//                 slide.classList.remove('swiper-slide-thumb-active');
//             });

//             // Find correct duplicated thumb using data index
//             thumbSwiper.slides.forEach(slide => {
//                 const index =
//                     parseInt(slide.getAttribute('data-swiper-slide-index'));

//                 if (index === realIndex) {
//                     slide.classList.add('swiper-slide-thumb-active');
//                 }
//             });

//             thumbSwiper.slideToLoop(realIndex, 300);
//         }

//         // ===============================
//         // UPDATE DETAILS
//         // ===============================
//         function updateDetails() {

//             const slide = $(this.slides[this.activeIndex]);
//             const realIndex = this.realIndex;

//             $('.gallery-counter .current').text(realIndex + 1);
//             $('.gallery-details .day').text(slide.data('day'));
//             $('.gallery-details .month').text(slide.data('date'));
//             $('.gallery-details .description').text(slide.data('desc'));
//             $('.gallery-details .tags').text(slide.data('tag'));
//         }

//         // ===============================
//         // VIDEO PLAY
//         // ===============================
//         $(document).on('click', '.video-play-btn', function () {

//             const $wrapper = $(this).closest('.video-wrapper');
//             const video = $wrapper.find('video')[0];

//             pauseAllVideos();

//             $wrapper.find('.video-poster, .video-play-btn').hide();
//             $(video).show();
//             video.play();
//         });

//         function pauseAllVideos() {
//             $('video').each(function () {
//                 this.pause();
//                 this.currentTime = 0;
//                 $(this).hide().siblings('.video-poster, .video-play-btn').show();
//             });
//         }

//         // ===============================
//         // CLOSE POPUP
//         // ===============================
//         $(document).on('click', '.gallery-popup-close, .gallery-popup-overlay', function () {

//             pauseAllVideos();
//             $('.gallery-popup-modal').removeClass('active');

//             if (mainSwiper) mainSwiper.destroy(true, true);
//             if (thumbSwiper) thumbSwiper.destroy(true, true);
//         });

//     });

// })(jQuery);


// (function ($) {

//     let mainSwiper = null;
//     let thumbSwiper = null;

//     $(document).ready(function () {

//         // ===============================
//         // OPEN POPUP (AJAX FRIENDLY)
//         // ===============================
//         $(document).on('click', '.gallery-detail-item', function (e) {
//             e.preventDefault();

//             const $clicked = $(this);
//             const category = $clicked.data('popup-category');

//             const $items = $clicked.closest('.tab-pane')
//                 .find(`.gallery-detail-item[data-popup-category="${category}"]`);

//             const startIndex = $items.index($clicked);

//             const $popup = $('.gallery-popup-modal');
//             const $mainWrapper = $popup.find('.gallery-main .swiper-wrapper');
//             const $thumbWrapper = $popup.find('.gallery-thumbs .swiper-wrapper');

//             $mainWrapper.empty();
//             $thumbWrapper.empty();

//             // ===============================
//             // BUILD SLIDES
//             // ===============================
//             $items.each(function () {

//                 const $item = $(this);
//                 const src = $item.attr('href');
//                 const poster = $item.find('img').attr('src');
//                 const day = $item.data('details-date-day');
//                 const date = $item.data('details-date');
//                 const desc = $item.data('details-description');
//                 const tags = $item.data('details-tag') || '';
//                 const isVideo = category === 'video';

//                 // const tagHtml = tags.split(',')
//                 //     .map(t => `<span>${t.trim()}</span>`)
//                 //     .join('');
//                 const tagHtml = tags
//                     ? tags.split(',')
//                         .map(t => `<span>${t.trim()}</span>`)
//                         .join('')
//                     : '';

//                 $mainWrapper.append(`
//                     <div class="swiper-slide"
//                         data-day="${day}"
//                         data-date="${date}"
//                         data-desc="${desc}"
//                         data-tag="${tags}">
//                         ${isVideo ? `
//                             <div class="video-wrapper">
//                                 <img class="video-poster" src="${poster}" />
//                                 <video preload="metadata" playsinline style="display:none;">
//                                     <source src="${src}" type="video/mp4">
//                                 </video>
//                                 <button class="video-play-btn"></button>
//                             </div>
//                         ` : `
//                             <img src="${src}" />
//                         `}
//                         <div class="slide-info">
//                             <div>
//                                 ${tagHtml ? `<div class="sports-tag-box">${tagHtml}</div>` : ''}
//                                 <p class="description truncate-line-3 fs-16">${desc}</p>
//                             </div>
//                             ${(day || date) ? `
//                                 <div class="date">
//                                     <span class="day fs-16">${day}</span>
//                                     <span class="month fs-16">${date}</span>
//                                 </div>
//                             ` : ''}
//                         </div>
//                     </div>
//                 `);

//                 $thumbWrapper.append(`
//                     <div class="swiper-slide">
//                         <img src="${poster}" />
//                     </div>
//                 `);
//             });

//             const totalItems = $items.length;
//             const isSingle = totalItems <= 1;

//             $popup.find('.gallery-counter .total').text(totalItems);

//             // ===============================
//             // SHOW / HIDE NAVIGATION & THUMBS
//             // ===============================
//             if (isSingle) {
//                 $popup.find('.gallery-navigation').hide();
//                 $popup.find('.gallery-thumbs').hide();
//             } else {
//                 $popup.find('.gallery-navigation').show();
//                 $popup.find('.gallery-thumbs').show();
//             }

//             $popup.addClass('active');

//             if (mainSwiper) mainSwiper.destroy(true, true);
//             if (thumbSwiper) thumbSwiper.destroy(true, true);

//             // ===============================
//             // THUMB SWIPER
//             // ===============================
//             if (!isSingle) {
//                 thumbSwiper = new Swiper('.gallery-thumbs', {
//                     direction: 'vertical',
//                     slidesPerView: 7,
//                     spaceBetween: 10,
//                     loop: true,
//                     centeredSlides: true,
//                     watchSlidesProgress: true,
//                 });
//             }

//             // ===============================
//             // MAIN SWIPER
//             // ===============================
//             mainSwiper = new Swiper('.gallery-main', {
//                 initialSlide: startIndex,
//                 loop: !isSingle,
//                 navigation: isSingle ? false : {
//                     nextEl: '.gallery-next',
//                     prevEl: '.gallery-prev'
//                 },
//                 on: {
//                     init() {
//                         if (!isSingle) {
//                             this.slideToLoop(startIndex, 0);
//                             syncThumbWithMain(this.realIndex);
//                         }
//                         updateDetails.call(this);
//                     },
//                     slideChange() {
//                         pauseAllVideos();
//                         updateDetails.call(this);
//                         if (!isSingle) {
//                             syncThumbWithMain(this.realIndex);
//                         }
//                     }
//                 }
//             });

//             // ===============================
//             // THUMB CLICK
//             // ===============================
//             if (!isSingle && thumbSwiper) {
//                 thumbSwiper.on('click', function () {

//                     if (typeof thumbSwiper.clickedIndex === 'undefined') return;

//                     const clickedSlide =
//                         thumbSwiper.slides[thumbSwiper.clickedIndex];

//                     const realIndex =
//                         parseInt(clickedSlide.getAttribute('data-swiper-slide-index'));

//                     mainSwiper.slideToLoop(realIndex);
//                 });
//             }

//         });

//         // ===============================
//         // SYNC THUMB WITH MAIN
//         // ===============================
//         function syncThumbWithMain(realIndex) {

//             if (!thumbSwiper) return;

//             thumbSwiper.slides.forEach(slide => {
//                 slide.classList.remove('swiper-slide-thumb-active');
//             });

//             thumbSwiper.slides.forEach(slide => {
//                 const index =
//                     parseInt(slide.getAttribute('data-swiper-slide-index'));

//                 if (index === realIndex) {
//                     slide.classList.add('swiper-slide-thumb-active');
//                 }
//             });

//             thumbSwiper.slideToLoop(realIndex, 300);
//         }

//         // ===============================
//         // UPDATE DETAILS
//         // ===============================
//         function updateDetails() {

//             const slide = $(this.slides[this.activeIndex]);
//             const realIndex = this.realIndex;

//             $('.gallery-counter .current').text(realIndex + 1);
//             $('.gallery-details .day').text(slide.data('day'));
//             $('.gallery-details .month').text(slide.data('date'));
//             $('.gallery-details .description').text(slide.data('desc'));
//             $('.gallery-details .tags').text(slide.data('tag'));
//         }

//         // ===============================
//         // VIDEO PLAY
//         // ===============================
//         $(document).on('click', '.video-play-btn', function () {

//             const $wrapper = $(this).closest('.video-wrapper');
//             const video = $wrapper.find('video')[0];

//             pauseAllVideos();

//             $wrapper.find('.video-poster, .video-play-btn').hide();
//             $(video).show();
//             video.play();
//         });

//         function pauseAllVideos() {
//             $('video').each(function () {
//                 this.pause();
//                 this.currentTime = 0;
//                 $(this).hide().siblings('.video-poster, .video-play-btn').show();
//             });
//         }

//         // ===============================
//         // CLOSE POPUP
//         // ===============================
//         $(document).on('click', '.gallery-popup-close, .gallery-popup-overlay', function () {

//             pauseAllVideos();
//             $('.gallery-popup-modal').removeClass('active');

//             if (mainSwiper) mainSwiper.destroy(true, true);
//             if (thumbSwiper) thumbSwiper.destroy(true, true);
//         });

//     });

// })(jQuery);



(function ($) {

    let mainSwiper = null;
    let thumbSwiper = null;

    $(document).ready(function () {

        // ===============================
        // OPEN POPUP (AJAX FRIENDLY)
        // ===============================
        $(document).on('click', '.gallery-detail-item', function (e) {
            e.preventDefault();

            const $clicked = $(this);
            const category = $clicked.data('popup-category');

            const $items = $clicked.closest('.tab-pane')
                .find(`.gallery-detail-item[data-popup-category="${category}"]`);

            const startIndex = $items.index($clicked);

            const $popup = $('.gallery-popup-modal');
            const $mainWrapper = $popup.find('.gallery-main .swiper-wrapper');
            const $thumbWrapper = $popup.find('.gallery-thumbs .swiper-wrapper');

            $mainWrapper.empty();
            $thumbWrapper.empty();

            // ===============================
            // BUILD SLIDES
            // ===============================
            $items.each(function () {

                const $item = $(this);
                const src = $item.attr('href');                 // MP4 or YouTube URL
                const poster = $item.find('img').attr('src');   // poster
                const day = $item.data('details-date-day');
                const date = $item.data('details-date');
                const desc = $item.data('details-description');
                const tags = $item.data('details-tag') || '';
                const isVideo = category === 'video';
                const videoType = ($item.data('video-type') || '').toString().toLowerCase();

                const tagHtml = tags
                    ? tags.split(',')
                        .map(t => `<span>${t.trim()}</span>`)
                        .join('')
                    : '';

                // Build main slide
                let mediaHtml = '';
                if (isVideo && videoType === 'youtube') {
                    const ytId = getYouTubeId(src);
                    mediaHtml = `
                        <div class="video-wrapper youtube-wrapper"
                             data-youtube-id="${ytId || ''}"
                             data-youtube-src="${encodeURIComponent(src)}"
                             data-poster="${poster}">
                            <img class="video-poster" src="${poster}" />
                            <!-- iframe will be injected on play -->
                            <button class="video-play-btn"></button>
                        </div>
                    `;
                } else if (isVideo) {
                    mediaHtml = `
                        <div class="video-wrapper mp4-wrapper">
                            <img class="video-poster" src="${poster}" />
                            <video preload="metadata" playsinline style="display:none;">
                                <source src="${src}" type="video/mp4">
                            </video>
                            <button class="video-play-btn"></button>
                        </div>
                    `;
                } else {
                    mediaHtml = `<img src="${src}" />`;
                }

                $mainWrapper.append(`
                    <div class="swiper-slide"
                        data-day="${day || ''}"
                        data-date="${date || ''}"
                        data-desc="${desc || ''}"
                        data-tag="${tags}">
                        ${mediaHtml}
                        <div class="slide-info">
                            <div>
                                ${tagHtml ? `<div class="sports-tag-box">${tagHtml}</div>` : ''}
                                <p class="description truncate-line-3 fs-16">${desc || ''}</p>
                            </div>
                            ${(day || date) ? `
                                <div class="date">
                                    <span class="day fs-16">${day || ''}</span>
                                    <span class="month fs-16">${date || ''}</span>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                `);

                // Thumb
                $thumbWrapper.append(`
                    <div class="swiper-slide">
                        <img src="${poster}" />
                    </div>
                `);
            });

            const totalItems = $items.length;
            const isSingle = totalItems <= 1;

            $popup.find('.gallery-counter .total').text(totalItems);

            // ===============================
            // SHOW / HIDE NAVIGATION & THUMBS
            // ===============================
            if (isSingle) {
                $popup.find('.gallery-navigation').hide();
                $popup.find('.gallery-thumbs').hide();
            } else {
                $popup.find('.gallery-navigation').show();
                $popup.find('.gallery-thumbs').show();
            }

            $popup.addClass('active');

            if (mainSwiper) mainSwiper.destroy(true, true);
            if (thumbSwiper) thumbSwiper.destroy(true, true);

            // ===============================
            // THUMB SWIPER
            // ===============================
            if (!isSingle) {
                thumbSwiper = new Swiper('.gallery-thumbs', {
                    direction: 'vertical',
                    slidesPerView: 7,
                    spaceBetween: 10,
                    loop: true,
                    centeredSlides: true,
                    watchSlidesProgress: true,
                });
            }

            // ===============================
            // MAIN SWIPER
            // ===============================
            mainSwiper = new Swiper('.gallery-main', {
                initialSlide: startIndex,
                loop: !isSingle,
                navigation: isSingle ? false : {
                    nextEl: '.gallery-next',
                    prevEl: '.gallery-prev'
                },
                on: {
                    init() {
                        if (!isSingle) {
                            this.slideToLoop(startIndex, 0);
                            syncThumbWithMain(this.realIndex);
                        }
                        updateDetails.call(this);
                    },
                    slideChange() {
                        pauseAllVideos();
                        updateDetails.call(this);
                        if (!isSingle) {
                            syncThumbWithMain(this.realIndex);
                        }
                    }
                }
            });

            // ===============================
            // THUMB CLICK
            // ===============================
            if (!isSingle && thumbSwiper) {
                thumbSwiper.on('click', function () {

                    if (typeof thumbSwiper.clickedIndex === 'undefined') return;

                    const clickedSlide =
                        thumbSwiper.slides[thumbSwiper.clickedIndex];

                    const realIndex =
                        parseInt(clickedSlide.getAttribute('data-swiper-slide-index'));

                    mainSwiper.slideToLoop(realIndex);
                });
            }

        });

        // ===============================
        // SYNC THUMB WITH MAIN
        // ===============================
        function syncThumbWithMain(realIndex) {

            if (!thumbSwiper) return;

            thumbSwiper.slides.forEach(slide => {
                slide.classList.remove('swiper-slide-thumb-active');
            });

            thumbSwiper.slides.forEach(slide => {
                const index =
                    parseInt(slide.getAttribute('data-swiper-slide-index'));

                if (index === realIndex) {
                    slide.classList.add('swiper-slide-thumb-active');
                }
            });

            thumbSwiper.slideToLoop(realIndex, 300);
        }

        // ===============================
        // UPDATE DETAILS
        // ===============================
        function updateDetails() {

            const slide = $(this.slides[this.activeIndex]);
            const realIndex = this.realIndex;

            $('.gallery-counter .current').text(realIndex + 1);
            $('.gallery-details .day').text(slide.data('day'));
            $('.gallery-details .month').text(slide.data('date'));
            $('.gallery-details .description').text(slide.data('desc'));
            $('.gallery-details .tags').text(slide.data('tag'));
        }

        // ===============================
        // VIDEO PLAY (MP4 + YOUTUBE)
        // ===============================
        $(document).on('click', '.video-play-btn', function () {

            const $wrapper = $(this).closest('.video-wrapper');

            // Pause everything else first
            pauseAllVideos();

            // YOUTUBE
            if ($wrapper.hasClass('youtube-wrapper')) {
                const rawSrc = decodeURIComponent($wrapper.data('youtube-src') || '');
                const ytId = $wrapper.data('youtube-id') || getYouTubeId(rawSrc);
                const embedUrl = buildYouTubeEmbedUrl(ytId, {
                    autoplay: 1,
                    rel: 0,
                    modestbranding: 1,
                    playsinline: 1
                });

                // Replace poster + button with iframe
                const $iframe = $(`
    <iframe class="youtube-iframe"
        src="${embedUrl}"
        title="YouTube video player"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
        playsinline></iframe>
    `);

                $wrapper.find('.video-poster, .video-play-btn').hide();
                $wrapper.append($iframe);

                return;
            }

            // MP4
            if ($wrapper.hasClass('mp4-wrapper')) {
                const video = $wrapper.find('video')[0];
                $wrapper.find('.video-poster, .video-play-btn').hide();
                $(video).show();
                video.play();
            }
        });

        // ===============================
        // HELPERS: STOP / RESET ALL
        // ===============================
        function pauseAllVideos() {
            // Stop MP4 videos
            $('video').each(function () {
                this.pause();
                this.currentTime = 0;
                const $wrap = $(this).closest('.video-wrapper');
                $(this).hide();
                $wrap.find('.video-poster, .video-play-btn').show();
            });

            // Stop YouTube: remove iframe (fastest way to stop playback)
            $('.youtube-iframe').each(function () {
                const $iframe = $(this);
                const $wrap = $iframe.closest('.youtube-wrapper');

                $iframe.remove(); // remove iframe to stop
                $wrap.find('.video-poster, .video-play-btn').show();
            });
        }

        // ===============================
        // CLOSE POPUP
        // ===============================
        $(document).on('click', '.gallery-popup-close, .gallery-popup-overlay', function () {

            pauseAllVideos();
            $('.gallery-popup-modal').removeClass('active');

            if (mainSwiper) mainSwiper.destroy(true, true);
            if (thumbSwiper) thumbSwiper.destroy(true, true);
        });

        // ===============================
        // YOUTUBE UTILITIES
        // ===============================
        function getYouTubeId(url) {
            if (!url) return '';
            try {
                // Support: https://www.youtube.com/watch?v=ID, https://youtu.be/ID, embed, shorts
                const u = new URL(url, window.location.origin);
                if (u.hostname.includes('youtu.be')) {
                    return u.pathname.replace('/', '');
                }
                if (u.searchParams.get('v')) {
                    return u.searchParams.get('v');
                }
                // /embed/ID or /shorts/ID
                const parts = u.pathname.split('/').filter(Boolean);
                const idx = parts.findIndex(p => p === 'embed' || p === 'shorts');
                if (idx !== -1 && parts[idx + 1]) {
                    return parts[idx + 1];
                }
            } catch (e) {
                // Fallback simple regex
                const m = url.match(/(?:v=|\/embed\/|youtu\.be\/|shorts\/)([A-Za-z0-9_-]{6,})/);
                if (m && m[1]) return m[1];
            }
            return '';
        }

        function buildYouTubeEmbedUrl(id, opts = {}) {
            if (!id) return '';
            const base = `https://www.youtube.com/embed/${id}`;
            const params = new URLSearchParams({
                autoplay: opts.autoplay ? '1' : '0',
                rel: opts.rel ? '1' : '0',
                modestbranding: opts.modestbranding ? '1' : '0',
                playsinline: opts.playsinline ? '1' : '0',
                // Keep consistent UX
                color: 'white'
            });
            return `${base}?${params.toString()}`;
        }

    });

})(jQuery);


// (function ($) {
//     let mainSwiper = null;
//     let thumbSwiper = null;

//     $(document).ready(function () {

//         // ✅ AJAX FRIENDLY CLICK
//         $(document).on('click', '.gallery-detail-item', function (e) {
//             e.preventDefault();

//             const $clicked = $(this);
//             const category = $clicked.data('popup-category');

//             const $items = $clicked.closest('.tab-pane')
//                 .find(`.gallery-detail-item[data-popup-category="${category}"]`);

//             const startIndex = $items.index($clicked);

//             const $popup = $('.gallery-popup-modal');
//             const $mainWrapper = $popup.find('.gallery-main .swiper-wrapper');
//             const $thumbWrapper = $popup.find('.gallery-thumbs .swiper-wrapper');

//             $mainWrapper.empty();
//             $thumbWrapper.empty();

//             $items.each(function () {
//                 const $item = $(this);
//                 const src = $item.attr('href');
//                 const poster = $item.find('img').attr('src');
//                 const day = $item.data('details-date-day');
//                 const date = $item.data('details-date');
//                 const desc = $item.data('details-description');
//                 const tags = $item.data('details-tag') || '';
//                 const isVideo = category === 'video';

//                 const tagHtml = tags.split(',')
//                     .map(t => `<span>${t.trim()}</span>`)
//                     .join('');

//                 $mainWrapper.append(`
//                     <div class="swiper-slide"
//                         data-day="${day}"
//                         data-date="${date}"
//                         data-desc="${desc}"
//                         data-tag="${tags}">
//                         ${isVideo ? `
//                             <div class="video-wrapper">
//                                 <img class="video-poster" src="${poster}" />
//                                 <video preload="metadata" playsinline>
//                                     <source src="${src}" type="video/mp4">
//                                 </video>
//                                 <button class="video-play-btn"></button>
//                             </div>
//                         ` : `
//                             <img src="${src}" />
//                         `}
//                         <div class="slide-info">
//                             <div>
//                                 <div class="sports-tag-box">${tagHtml}</div>
//                                 <p class="description">${desc}</p>
//                             </div>
//                             <div class="date">
//                                 <span class="day">${day}</span>
//                                 <span class="month">${date}</span>
//                             </div>
//                         </div>
//                     </div>
//                 `);

//                 $thumbWrapper.append(`
//                     <div class="swiper-slide">
//                         <img src="${poster}" />
//                     </div>
//                 `);
//             });

//             $popup.addClass('active');

//             if (mainSwiper) mainSwiper.destroy(true, true);
//             if (thumbSwiper) thumbSwiper.destroy(true, true);

//             thumbSwiper = new Swiper('.gallery-thumbs', {
//                 direction: 'vertical',
//                 slidesPerView: 7,
//                 spaceBetween: 10,
//                 loop: true,
//                 centeredSlides: true,
//                 slideToClickedSlide: true,
//                 watchSlidesProgress: true,
//                 watchSlidesVisibility: true,
//                 loopedSlides: 14,
//             });

//             mainSwiper = new Swiper('.gallery-main', {
//                 initialSlide: startIndex,
//                 loop: true,
//                 navigation: {
//                     nextEl: '.gallery-next',
//                     prevEl: '.gallery-prev'
//                 },
//                 on: {
//                     init() {
//                         // this.slideToLoop(startIndex, 0);
//                         // syncThumbs(this);
//                         // updateDetails.call(this);
//                         this.slideToLoop(startIndex, 0);
//                         updateDetails.call(this);
//                         syncThumb(this.realIndex);
//                     },
//                     slideChange() {
//                         // pauseAllVideos();
//                         // syncThumbs(this);
//                         // updateDetails.call(this);
//                         pauseAllVideos();
//                         updateDetails.call(this);
//                         syncThumb(this.realIndex);
//                     },
//                     resize() {
//                         syncThumbsToMain(this);
//                     }
//                 }
//             });

//             $('.gallery-counter .total').text($items.length);
//         });

//         function syncThumbsToMain(main) {
//             if (!thumbSwiper) return;

//             // The key line: use slideToLoop + speed + disable callbacks to prevent recursion
//             thumbSwiper.slideToLoop(main.realIndex, 280, false);
//         }

//         // ✅ CLOSE POPUP (AJAX SAFE)
//         $(document).on('click', '.gallery-popup-close, .gallery-popup-overlay', function () {
//             pauseAllVideos();
//             $('.gallery-popup-modal').removeClass('active');

//             if (mainSwiper) mainSwiper.destroy(true, true);
//             if (thumbSwiper) thumbSwiper.destroy(true, true);
//         });

//         // ✅ VIDEO PLAY (AJAX SAFE)
//         $(document).on('click', '.video-play-btn', function () {
//             const $wrapper = $(this).closest('.video-wrapper');
//             const video = $wrapper.find('video')[0];

//             pauseAllVideos();

//             $wrapper.find('.video-poster, .video-play-btn').hide();
//             $(video).show();
//             video.play();
//         });

//         function updateDetails() {
//             const slide = $(this.slides[this.activeIndex]);
//             const realIndex = this.realIndex;

//             $('.gallery-counter .current').text(realIndex + 1);
//             $('.gallery-details .day').text(slide.data('day'));
//             $('.gallery-details .month').text(slide.data('date'));
//             $('.gallery-details .description').text(slide.data('desc'));
//             $('.gallery-details .tags').text(slide.data('tag'));

//             $('.gallery-thumbs .swiper-slide').removeClass('active-thumb');
//             $('.gallery-thumbs .swiper-slide')
//                 .filter(`[data-swiper-slide-index="${realIndex}"]`)
//                 .addClass('active-thumb');
//         }

//         // function syncThumbs(mainSwiper) {
//         //     if (!thumbSwiper) return;
//         //     thumbSwiper.slideToLoop(mainSwiper.realIndex, 300);
//         // }

//         function syncThumb(realIndex) {
//             if (!thumbSwiper) return;

//             // Remove old active
//             thumbSwiper.slides.forEach(slide => {
//                 slide.classList.remove('swiper-slide-thumb-active');
//             });

//             // Add active to correct slide
//             const activeThumb = thumbSwiper.slides[realIndex];
//             if (activeThumb) {
//                 activeThumb.classList.add('swiper-slide-thumb-active');
//             }

//             // Move thumb slider to that slide
//             thumbSwiper.slideTo(realIndex);
//         }


//         function pauseAllVideos() {
//             $('video').each(function () {
//                 this.pause();
//                 this.currentTime = 0;
//                 $(this).hide().siblings('.video-poster, .video-play-btn').show();
//             });
//         }

//     });

// })(jQuery);



