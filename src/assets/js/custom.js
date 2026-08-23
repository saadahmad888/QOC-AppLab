




(function ($) {

    // Header CSS
    document.addEventListener("DOMContentLoaded", function () {
        const headerLinks = document.querySelectorAll(".header-menu .nav-link");

        headerLinks.forEach(link => {
            link.addEventListener("click", function (e) {
                const menuKey = this.getAttribute("data-menu");
                const href = (this.getAttribute("href") || "").trim();

                // console.log("🟢 Clicked:", menuKey, "href:", href);

                // ---- Modal links (have data-menu) ----
                if (menuKey) {
                    e.preventDefault(); // only prevent for modal flow

                    // Open modal (Bootstrap 4 way; works with jQuery)
                    $('#staticBackdrop').modal('show');

                    // Wait until modal fully opens
                    $('#staticBackdrop')
                        .off('shown.bs.modal.__menuOpen') // avoid stacking
                        .on('shown.bs.modal.__menuOpen', function () {
                            const modalLinks = document.querySelectorAll(".menu-modal-link-1 [data-menu]");
                            modalLinks.forEach(mLink => {
                                const modalKey = mLink.getAttribute("data-menu");
                                if (modalKey === menuKey) {
                                    const dropdown = mLink.closest(".dropdown");
                                    if (dropdown) {
                                        $(dropdown)
                                            .find('[data-bs-toggle="dropdown"], [data-toggle="dropdown"]')
                                            .dropdown('show'); // show (not toggle)
                                    }
                                }
                            });
                        });

                    return;
                }

                // ---- Normal links (no data-menu) ----
                // If it’s a real URL, let it navigate naturally.
                if (href && href !== '#') {
                    // (No preventDefault here)
                    return;
                }

                // If href is "#" or missing, suppress the jump but do nothing
                e.preventDefault();
            });
        });
    });

    // Search Box Script
    document.addEventListener("DOMContentLoaded", () => {

        const searchBtn = document.querySelector(".btn-search");
        const closeBtn = document.querySelector(".search-box button");
        const searchBox = document.querySelector(".search-box");
        const header = document.querySelector("header.header");

        if (!searchBtn || !searchBox || !header) return;

        // ✅ Store whether the header originally had the home banner class
        const hadHomeBanner = header.classList.contains("home-header-animtaion111");

        // ✅ OPEN SEARCH
        searchBtn.addEventListener("click", (e) => {
            e.preventDefault();
            searchBox.classList.add("active");

            if (hadHomeBanner) {
                header.classList.remove("home-header-animtaion111");
                header.classList.add("inner-pages-header");
            }
        });

        // ✅ Restore header state based ONLY on original state
        const restoreHeader = () => {
            if (hadHomeBanner) {
                header.classList.remove("inner-pages-header");
                header.classList.add("home-header-animtaion111");
            }
        };

        // ✅ CLOSE SEARCH (button)
        if (closeBtn) {
            closeBtn.addEventListener("click", () => {
                searchBox.classList.remove("active");
                restoreHeader();
            });
        }

        // ✅ CLOSE SEARCH when clicking outside
        document.addEventListener("click", (e) => {
            if (
                searchBox.classList.contains("active") &&
                !searchBox.contains(e.target) &&
                !searchBtn.contains(e.target)
            ) {
                searchBox.classList.remove("active");
                restoreHeader();
            }
        });

    });

    // Banner Video Replace
    {
        document.addEventListener("DOMContentLoaded", function () {

            const bannerSection = document.querySelector(".banner-holder");
            if (!bannerSection) return;

            const video = bannerSection.querySelector("video");
            const source = video ? video.querySelector("source") : null;
            if (!video || !source) return;

            const webVideo = video.dataset.webVideo;
            const mobileVideo = video.dataset.mobileVideo;

            function updateVideo() {
                const isMobile = window.innerWidth < 768;
                const newSrc = isMobile ? mobileVideo : webVideo;

                if (source.getAttribute("src") !== newSrc) {
                    source.setAttribute("src", newSrc);
                    video.load();
                }
            }

            updateVideo();
            window.addEventListener("resize", updateVideo);

        });
    }


    $(document).ready(function () {
        var $banner = $('.home-banner-animtaion');

        if ($banner.length) {

            // Wrap only once
            if (!$banner.parent().hasClass('banner-holder-outer')) {
                $banner.wrap('<div class="banner-holder-outer"></div>');
            }

            function toggleBannerClass() {
                var scrollTop = $(window).scrollTop();

                if (scrollTop > 100) {
                    $banner.addClass('to-side');
                } else {
                    $banner.removeClass('to-side'); // also removes at scrollTop = 0
                }
            }

            // Run on scroll
            $(window).on('scroll', toggleBannerClass);

            // Run on page load (in case page refreshes while scrolled)
            toggleBannerClass();
        }
    });

    $(document).ready(function () {

        if ($.fn.select2) {

            const $searchSelect = $('.search-filter-select');
            const $filterSelect = $('.filter-select');

            if ($searchSelect.length) {
                $searchSelect.select2({
                    placeholder: 'Select option',
                    width: '100%'
                }).on('select2:open', function () {
                    setTimeout(function () {
                        const searchInput = document.querySelector(
                            '.select2-container--open .select2-search__field'
                        );
                        if (searchInput) {
                            searchInput.setAttribute('placeholder', 'Search');
                        }
                    }, 0);
                });
            }

            if ($filterSelect.length) {
                $filterSelect.select2({
                    minimumResultsForSearch: Infinity,
                    width: '100%'
                });
            }

        }

    });
    // $(function () {
    let currentMonthIndex = new Date().getUTCMonth();
    var thumbs = new Swiper('.calendar-slider', {
        slidesPerView: 'auto',
        spaceBetween: 0,
        centeredSlides: true,
        loop: true,
        slideToClickedSlide: true,
        loopAdditionalSlides: 6,
        initialSlide: currentMonthIndex,

        on: {
            init: function () {
                updateActiveList(this);
            },
            slideChange: function () {
                updateActiveList(this);
            }
        }
    });

    // Function to update active list div
    function updateActiveList(swiper) {
        let activeSlide = swiper.slides[swiper.activeIndex];
        if (!activeSlide) return;

        // read data-animal-type
        let id = activeSlide.getAttribute("data-calendar-type");

        // remove all active first
        document.querySelectorAll(".events-list").forEach(el => {
            el.classList.remove("active");
        });

        // if NO data-animal-type → stop here (ALL remain inactive)
        if (!id) return;

        // activate only the matching one
        let target = document.getElementById(id);
        if (target) {
            target.classList.add("active");
        }
    }

    document.querySelectorAll(".my-swiper-events-wrapper").forEach(wrapper => {

        const swiperEl = wrapper.querySelector(".my-swiper-events");
        const nextBtn = wrapper.querySelector(".swiper-button-next");
        const prevBtn = wrapper.querySelector(".swiper-button-prev");
        const progressPagination = wrapper.querySelector(".swiper-pagination");

        const activeCountEl = wrapper.querySelector(".active-count");
        const totalCountEl = wrapper.querySelector(".total-count");

        const swiper = new Swiper(swiperEl, {
            slidesPerView: 3,
            spaceBetween: 30,

            pagination: {
                el: progressPagination,
                type: "progressbar",
            },

            navigation: {
                nextEl: nextBtn,
                prevEl: prevBtn,
            },

            breakpoints: {
                100: {
                    slidesPerView: 1,
                    spaceBetween: 20
                },
                768: {
                    slidesPerView: 2,
                    spaceBetween: 20
                }
            },

            on: {
                init: function () {
                    updateFraction(this, activeCountEl, totalCountEl);
                },

                afterInit: function () {
                    updateFraction(this, activeCountEl, totalCountEl);
                },

                slideChange: function () {
                    updateFraction(this, activeCountEl, totalCountEl);
                }
            }
        });
    });

    function updateFraction(swiper, activeEl, totalEl) {
        const current = swiper.realIndex + 1;
        const total = swiper.slides.length;

        activeEl.textContent = String(current).padStart(2, '0');
        const isMobile = swiper.width < 767;
        totalEl.textContent = String(isMobile ? total : total - 1).padStart(2, '0');

        // console.log("Total slides (including duplicates):", swiper.slides.length);
        // console.log("Total slides (excluding duplicates):", isMobile ? total : total - 1);
        // console.log("Screen width:", swiper.width); 
    }


    const maxNumber = 100;
    const track = document.getElementById("counterTrack");
    let current = 0;
    let intervalId = null;

    function buildNumbers() {
        track.innerHTML = "";
        for (let i = 0; i <= maxNumber; i += 4) {
            const div = document.createElement("div");
            div.className = "counter-number";
            div.textContent = i;
            track.appendChild(div);
        }
    }

    // Move vertical
    function updatePosition() {
        const numberHeight = track.firstElementChild.offsetHeight;
        track.style.transform = `translateY(-${current * numberHeight}px)`;
    }

    function startRolling() {
        if (intervalId !== null) return;

        intervalId = setInterval(() => {
            const totalItems = track.children.length;

            if (current >= totalItems - 1) {
                clearInterval(intervalId);
                intervalId = null;
                return;
            }

            current++;
            updatePosition();

        }, 150);
    }

    if (document.querySelectorAll(".counter-wrapper").length) {
        buildNumbers();
    };


    function steps1() {
        setTimeout(function () {
            $('body').addClass('show-loader')

            setTimeout(function () {
                if (document.querySelectorAll(".counter-wrapper").length) {
                    startRolling();
                };
                setTimeout(function () {
                    $('body').addClass('lets-Start');
                }, 5000);
            }, 500);
        }, 500);

        if ('scrollRestoration' in history) {
            history.scrollRestoration = 'manual';
        }

        window.addEventListener('load', function () {
            window.scrollTo(0, 0);
            document.documentElement.scrollTop = 0;
            document.body.scrollTop = 0;
        });
    }

    steps1();

    document.addEventListener("DOMContentLoaded", () => {
        setTimeout(() => {
            const loader = document.querySelector(".page-loader");
            if (loader) loader.remove();
        }, 7000);
    });

    //- $(document).ready(function () {
    //-     const $jobTitle = $(".animate-delay");
    //-     if ($jobTitle.length) {
    //-         let hasAnimated = false;
    //-         function handleScroll() {
    //-         if (!hasAnimated) {
    //-             hasAnimated = true;
    //-             setTimeout(() => {
    //-             $jobTitle.addClass("fade-in-up");
    //-             }, 400);
    //-             $(window).off("scroll", handleScroll);
    //-         }
    //-         }
    //-         $(window).on("scroll", handleScroll);
    //-     }
    //- });


    (() => {

        let sectionObserver;

        function initIntersectionAnimations(scope = document) {
            const elements = scope.querySelectorAll(
                ".home-about-video-holder, .home-about-count, .events-list-animation, .yearSwiper, .major-list-filter, .classJS-major-eve, .latestNewsSection"
            );

            if (!sectionObserver) {
                sectionObserver = new IntersectionObserver((entries, obs) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add("show-in");
                            obs.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.2 });
            }

            elements.forEach(el => {
                if (!el.classList.contains("show-in")) {
                    sectionObserver.observe(el);
                }
            });
        }

        // Initial Load
        document.addEventListener("DOMContentLoaded", () => {
            initIntersectionAnimations();
        });

        // Auto re-run when DOM updates (AJAX friendly)
        const mutationObserver = new MutationObserver((mutations) => {
            mutations.forEach(mutation => {
                if (mutation.addedNodes.length) {
                    initIntersectionAnimations();
                }
            });
        });

        mutationObserver.observe(document.body, {
            childList: true,
            subtree: true
        });

    })();

    // Program Initiative Active class for animation
    $(document).on('mouseenter', '.programs-items-pattern', function () {
        $(this).addClass('active');
    });

    // Program Initiative Details Active class for animation
    $(document).on('mouseenter', '.programs-details-pattern', function () {
        $(this).addClass('active');
    });

    // document.addEventListener("DOMContentLoaded", () => {
    //     const elements = document.querySelectorAll(".home-about-video-holder, .home-about-count, .events-list-animation, .yearSwiper, .major-list-filter, .classJS-major-eve, .latestNewsSection");

    //     const observer = new IntersectionObserver((entries, obs) => {
    //         entries.forEach(entry => {
    //             if (entry.isIntersecting) {
    //                 entry.target.classList.add("show-in");
    //                 obs.unobserve(entry.target); // stop observing after first trigger
    //             }
    //         });
    //     }, {
    //         threshold: 0.2
    //     });

    //     elements.forEach(el => observer.observe(el));
    // });



    document.addEventListener('DOMContentLoaded', () => {
        const sportsSwiper = new Swiper('.sports-swiper', {
            slidesPerView: 3,
            loop: true,

            navigation: {
                nextEl: '.next-btn',
                prevEl: '.prev-btn'
            },

            breakpoints: {
                0: {
                    slidesPerView: 1
                },
                575: {
                    slidesPerView: 2
                },
                768: {
                    slidesPerView: 3
                }
            }
        });

        document.querySelectorAll('.dropdown-menu').forEach(function (menu) {
            menu.addEventListener('click', function (e) {
                e.stopPropagation(); // prevent dropdown from closing
            });
        });
    });





    // Our Story Timeline Swiper
    // $(document).ready(function () {

    //     const contentSwiper = new Swiper('.contentSwiper', {
    //         slidesPerView: 1,
    //         spaceBetween: 30,
    //         speed: 600,
    //         allowTouchMove: true,
    //     });

    //     const yearsSwiper = new Swiper('.yearsSwiper', {
    //         //slidesPerView: 'auto',
    //         slidesPerView: 1,
    //         spaceBetween: 0,
    //         speed: 600,
    //         slideToClickedSlide: true,
    //         pagination: {
    //             el: '.swiper-pagination',
    //             clickable: true,
    //         },
    //         navigation: {
    //             nextEl: '.swiper-button-next',
    //             prevEl: '.swiper-button-prev',
    //         },
    //         on: {
    //             init: function () {
    //                 setTotal(this.slides.length);
    //                 updateCounter(this.activeIndex);
    //                 updateActiveYear(0);
    //             },
    //             slideChange: function () {
    //                 updateCounter(this.activeIndex);
    //                 updateActiveYear(this.activeIndex);
    //                 contentSwiper.slideTo(this.activeIndex);
    //             }
    //         }
    //     });

    //     function updateActiveYear(index) {
    //         $('.yearsSwiper .swiper-slide')
    //             .removeClass('swiper-slide-active swiper-slide-prev swiper-slide-next')
    //             .eq(index)
    //             .addClass('swiper-slide-active');
    //     }

    //     function setTotal(total) {
    //         $('.swiper-count .total').text(total.toString().padStart(2, '0'));
    //     }

    //     function updateCounter(index) {
    //         $('.swiper-count .current').text((index + 1).toString().padStart(2, '0'));
    //     }

    //     contentSwiper.on('slideChange', function () {
    //         yearsSwiper.slideTo(this.activeIndex);
    //         updateCounter(this.activeIndex);
    //         updateActiveYear(this.activeIndex);
    //     });

    //     $('.year-item').each(function (index) {
    //         $(this).on('click', function () {
    //             yearsSwiper.slideTo(index);
    //             contentSwiper.slideTo(index);
    //             updateCounter(index);
    //             updateActiveYear(index);
    //         });
    //     });

    // });

    // // Partner of Olympic Movement Swiper
    // $(document).ready(function () {
    //     const $section = $(".partner-section");
    //     const $swiperEl = $section.find(".partnerSwiper");

    //     if ($swiperEl.length) {
    //         const $slides = $swiperEl.find(".swiper-slide");
    //         const $current = $section.find(".swiper-count .current");
    //         const $total = $section.find(".swiper-count .total");
    //         const $prev = $section.find(".swiper-button-prev");
    //         const $next = $section.find(".swiper-button-next");

    //         // Set total count
    //         $total.text(String($slides.length).padStart(2, "0"));

    //         let isMobile = window.innerWidth < 767;

    //         // Init Swiper
    //         const swiper = new Swiper($swiperEl[0], {
    //             slidesPerView: isMobile ? 1 : "auto",
    //             allowTouchMove: isMobile,
    //             centeredSlides: false,
    //             speed: 700,
    //         });

    //         function updateUI(index) {
    //             $slides.removeClass("active");
    //             $slides.eq(index).addClass("active");

    //             $current.text(String(index + 1).padStart(2, "0"));

    //             $prev.toggleClass("disabled", index === 0);
    //             $next.toggleClass("disabled", index === $slides.length - 1);
    //         }

    //         // Set initial slide
    //         updateUI(0);

    //         /* --------------------
    //             DESKTOP BEHAVIOR
    //         -------------------- */
    //         if (!isMobile) {
    //             // Click slide to activate
    //             $slides.on("click", function () {
    //                 const index = $(this).index();
    //                 swiper.slideTo(index);
    //                 updateUI(index);
    //             });

    //             // FIXED PREV
    //             $prev.on("click", function () {
    //                 if ($(this).hasClass("disabled")) return;

    //                 const currentIndex = $slides.filter(".active").index();
    //                 const newIndex = currentIndex - 1;

    //                 swiper.slideTo(newIndex);
    //                 updateUI(newIndex);
    //             });

    //             // FIXED NEXT
    //             $next.on("click", function () {
    //                 if ($(this).hasClass("disabled")) return;

    //                 const currentIndex = $slides.filter(".active").index();
    //                 const newIndex = currentIndex + 1;

    //                 swiper.slideTo(newIndex);
    //                 updateUI(newIndex);
    //             });
    //         }

    //         /* --------------------
    //             MOBILE BEHAVIOR
    //         -------------------- */
    //         if (isMobile) {
    //             $slides.addClass("active");

    //             $prev.on("click", function () {
    //                 swiper.slidePrev();
    //             });

    //             $next.on("click", function () {
    //                 swiper.slideNext();
    //             });

    //             swiper.on("slideChange", function () {
    //                 updateUI(swiper.activeIndex);
    //             });
    //         }

    //         /* --------------------
    //             Resize detector
    //         -------------------- */
    //         $(window).on("resize", function () {
    //             const nowMobile = window.innerWidth < 767;
    //             if (nowMobile !== isMobile) {
    //                 location.reload();
    //             }
    //         });
    //     }
    // });


    // Our President Slider - Our Story Page
    // $(document).ready(function () {
    //     const timeline = document.querySelector('.president-timeline');
    //     const items = Array.from(document.querySelectorAll('.president-timeline-item'));

    //     const prevBtn = document.querySelector('.arrow-left');
    //     const nextBtn = document.querySelector('.arrow-right');
    //     const currentEl = document.querySelector('.active-slide-number');
    //     const totalEl = document.querySelector('.total-slide-number');

    //     if (!timeline || !items.length) return;

    //     let currentIndex = items.findIndex(i => i.classList.contains('active'));
    //     if (currentIndex === -1) currentIndex = 0;

    //     function isMobile() {
    //         return window.innerWidth <= 1199;
    //     }

    //     function updateNumbers() {
    //         currentEl.textContent = currentIndex + 1;
    //         totalEl.textContent = items.length;
    //     }

    //     function activateByIndex(index, scroll = true) {
    //         if (index < 0 || index >= items.length) return;

    //         items.forEach(i => i.classList.remove('active'));
    //         items[index].classList.add('active');
    //         currentIndex = index;

    //         if (isMobile() && scroll) {
    //             items[index].scrollIntoView({
    //                 behavior: 'smooth',
    //                 inline: 'center',
    //                 block: 'nearest'
    //             });
    //         }

    //         updateNumbers();
    //     }

    //     /* ---------- Item click ---------- */
    //     items.forEach((item, index) => {
    //         item.addEventListener('click', () => {
    //             activateByIndex(index);
    //         });
    //     });

    //     /* ---------- Arrow controls ---------- */
    //     nextBtn?.addEventListener('click', () => {
    //         activateByIndex(currentIndex + 1);
    //     });

    //     prevBtn?.addEventListener('click', () => {
    //         activateByIndex(currentIndex - 1);
    //     });

    //     /* ---------- Mobile scroll sync ---------- */
    //     let scrollTimeout;
    //     timeline.addEventListener('scroll', () => {
    //         if (!isMobile()) return;

    //         clearTimeout(scrollTimeout);
    //         scrollTimeout = setTimeout(() => {
    //             let closestIndex = currentIndex;
    //             let closestDistance = Infinity;

    //             items.forEach((item, index) => {
    //                 const rect = item.getBoundingClientRect();
    //                 const center = rect.left + rect.width / 2;
    //                 const viewportCenter = window.innerWidth / 2;
    //                 const distance = Math.abs(center - viewportCenter);

    //                 if (distance < closestDistance) {
    //                     closestDistance = distance;
    //                     closestIndex = index;
    //                 }
    //             });

    //             activateByIndex(closestIndex, false);
    //         }, 80);
    //     });

    //     /* ---------- Init ---------- */
    //     updateNumbers();
    // });







    // Qatar Olympic Glory Slider
    // $(document).ready(function () {

    //     var $slidesContent = $(".olympicSlider-content");
    //     var $currentCounter = $(".swiper-count .current");
    //     var $totalCounter = $(".swiper-count .total");

    //     // count only real slides (exclude duplicated slides created by loop)
    //     var totalSlides = $(".olympicSlider .swiper-slide:not(.swiper-slide-duplicate)").length;

    //     $totalCounter.text(totalSlides.toString().padStart(2, "0"));

    //     var olympicSwiper = new Swiper(".olympicSlider", {
    //         slidesPerView: 3,
    //         spaceBetween: 0,
    //         loop: true,

    //         navigation: {
    //             nextEl: ".olympicS .swiper-button-next",
    //             prevEl: ".olympicS .swiper-button-prev"
    //         },

    //         breakpoints: {
    //             0: {
    //                 slidesPerView: 2
    //             },
    //             768: {
    //                 slidesPerView: 2
    //             },
    //             992: {
    //                 slidesPerView: 3
    //             }
    //         },

    //         on: {

    //             init: function () {
    //                 updateContent(this.realIndex);
    //             },

    //             slideChange: function () {
    //                 updateContent(this.realIndex);
    //             }

    //         }

    //     });

    //     function updateContent(activeIndex) {

    //         // show only matching content
    //         $slidesContent.hide();
    //         $slidesContent.eq(activeIndex).show();

    //         // update counter
    //         $currentCounter.text((activeIndex + 1).toString().padStart(2, "0"));

    //     }

    // });

    // $(document).ready(function () {

    //     $(".olympicGlory-section").each(function () {

    //         var $module = $(this); // scope wrapper

    //         var $slidesContent = $module.find(".olympicSlider-content");
    //         var $currentCounter = $module.find(".swiper-count .current");
    //         var $totalCounter = $module.find(".swiper-count .total");

    //         var sliderSelector = $module.find(".olympicSlider")[0];

    //         // Count only real slides inside this module
    //         var totalSlides = $module.find(".swiper-slide:not(.swiper-slide-duplicate)").length;
    //         $totalCounter.text(totalSlides.toString().padStart(2, "0"));

    //         // Initialize swiper for this block only
    //         var olympicSwiper = new Swiper(sliderSelector, {
    //             slidesPerView: 3,
    //             spaceBetween: 0,
    //             loop: true,

    //             navigation: {
    //                 nextEl: $module.find(".swiper-button-next")[0],
    //                 prevEl: $module.find(".swiper-button-prev")[0]
    //             },

    //             breakpoints: {
    //                 0: { slidesPerView: 2 },
    //                 768: { slidesPerView: 2 },
    //                 992: { slidesPerView: 3 }
    //             },

    //             on: {
    //                 init: function () {
    //                     updateContent(this.realIndex);
    //                 },
    //                 slideChange: function () {
    //                     updateContent(this.realIndex);
    //                 }
    //             }
    //         });

    //         function updateContent(activeIndex) {
    //             $slidesContent.hide();
    //             $slidesContent.eq(activeIndex).show();

    //             $currentCounter.text((activeIndex + 1).toString().padStart(2, "0"));
    //         }

    //     });

    // });





    var journeyTopSlider = new Swiper(".journey-top-slider", {
        speed: 1000,
        spaceBetween: 10,
        slidesPerView: 1,
        effect: "fade",
        freeMode: false,
        loop: true,
        grabCursor: false,
        watchSlidesProgress: true,
    });

    var journeySliderThumbs = new Swiper('.journey-slider', {
        slidesPerView: 'auto',
        spaceBetween: 0,
        centeredSlides: true,
        loop: false,
        slideToClickedSlide: true,
        loopAdditionalSlides: 6,
        thumbs: {
            swiper: journeyTopSlider,
        },
    });

    const newsLifeSwiperEl = document.querySelector('.lifelong-slider');
    if (newsLifeSwiperEl) {
        const newsLifeSwiper = new Swiper(newsLifeSwiperEl, {
            slidesPerView: 1,
            spaceBetween: 0,
            loop: false,
            speed: 800,
            // autoplay: {
            //     delay: 4000,
            //     disableOnInteraction: false
            // },
            navigation: {
                nextEl: newsLifeSwiperEl.querySelector('.arrow-right'),
                prevEl: newsLifeSwiperEl.querySelector('.arrow-left')
            },
            on: {
                init: updateNewsCounter,
                slideChange: updateNewsCounter
            }
        });
    }

    function updateNewsCounter(swiper) {
        const container = swiper.el;
        const slidesCount = swiper.slides.length;
        const current = swiper.realIndex + 1;
        const format = n => (n < 10 ? `0${n}` : n);

        const activeEl = container.querySelector('.active-slide-number');
        const totalEl = container.querySelector('.total-slide-number');

        if (!activeEl || !totalEl) return;

        activeEl.innerText = format(current);
        totalEl.innerText = format(slidesCount);
    }





    const newsLifeSwiperHl = document.querySelector('.hightlight-gallery');
    if (newsLifeSwiperHl) {
        const newsLifeSwiper = new Swiper(newsLifeSwiperHl, {
            slidesPerView: 4,
            spaceBetween: 20,
            loop: true,
            speed: 800,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false
            },
            navigation: {
                nextEl: newsLifeSwiperHl.querySelector('.hightlight-gallery .arrow-right'),
                prevEl: newsLifeSwiperHl.querySelector('.hightlight-gallery .arrow-left')
            },
            breakpoints: {
                0: {
                    slidesPerView: 1
                },
                540: {
                    slidesPerView: 2
                },
                790: {
                    slidesPerView: 3
                },
                1300: {
                    slidesPerView: 4
                }
            },
            on: {
                init(swiper) {
                    updateNewsCounterHl(swiper);
                },
                slideChange(swiper) {
                    updateNewsCounterHl(swiper);
                }
            }
        });
    }

    function updateNewsCounterHl(swiper) {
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








    // Main slider - renamed for clarity
    const leaderYearSliderMain = new Swiper(".leader-year-content", {
        speed: 1000,
        spaceBetween: 0,
        slidesPerView: 1,
        freeMode: true,
        loop: true,
        watchSlidesProgress: true,
    });

    const leaderYearSliderEl = document.querySelector('.leader-year-slider');
    if (leaderYearSliderEl) {
        // Thumbs slider
        const leaderYearSliderThumbs = new Swiper(leaderYearSliderEl, {
            slidesPerView: 1,
            spaceBetween: 0,
            centeredSlides: true,
            loop: false, // Changed to true to match main slider
            slideToClickedSlide: true,
            loopAdditionalSlides: 6,
            thumbs: {
                swiper: leaderYearSliderMain, // Fixed variable name
            },
            navigation: {
                nextEl: leaderYearSliderEl.querySelector('.arrow-right'),
                prevEl: leaderYearSliderEl.querySelector('.arrow-left')
            },
            on: {
                init: updateLeaderYearCounter,
                slideChange: updateLeaderYearCounter
            }
        });
    }

    function updateLeaderYearCounter(swiper) {
        const container = swiper.el;

        // For looped sliders, use real slides count
        const slidesCount = swiper.slides.filter(slide => !slide.classList.contains('swiper-slide-duplicate')).length;
        const current = swiper.realIndex + 1;

        const format = n => (n < 10 ? `0${n}` : n);

        const activeEl = container.querySelector('.active-slide-number');
        const totalEl = container.querySelector('.total-slide-number');

        if (!activeEl || !totalEl) return;

        activeEl.innerText = format(current);
        totalEl.innerText = format(slidesCount);
    }









    // var lifelongSlider = new Swiper(".lifelong-slider", {
    //     speed: 400,
    //     spaceBetween:0,
    //     slidesPerView: 1,
    //     freeMode: true,
    //     loop: true, 
    // });

    document.addEventListener('DOMContentLoaded', () => {
        const dropdownTriggers = document.querySelectorAll('.menu-modal-link-1 .nav-item.dropdown > a.menu-link');

        dropdownTriggers.forEach((trigger, index) => {
            const flyout = trigger.closest('.nav-item').querySelector('.custom-flyout');
            if (flyout) {
                flyout.style.setProperty('--flyout-top-offset', `${-70 * index}px`);
            }
        });
    });








    if (typeof Fancybox !== 'undefined') {
        Fancybox.bind("[data-fancybox='events-gallery']", {
            Thumbs: {
                autoStart: true
            }
        });
    }



















    // })
})(jQuery);







// $(document).ready(function () {
//     $('.search-filter-select').select2({
//         placeholder: 'Select option'
//     }).on('select2:open', function () {
//         setTimeout(() => {
//             document.querySelector('.select2-container--open .select2-search__field')
//                 .setAttribute('placeholder', 'Search');
//         }, 0);
//     });
//     $(".filter-select").select2({
//         minimumResultsForSearch: Infinity
//     });
// });

