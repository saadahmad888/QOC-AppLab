(function ($) {
    // =============================
    //  President Slider
    // =============================
    $(document).ready(function () {

        $(".president-slider-wrapper").each(function () {

            const $module = $(this);

            const timeline = $module.find('.president-timeline')[0];
            const items = $module.find('.president-timeline-item');
            const prevBtn = $module.find('.arrow-left')[0];
            const nextBtn = $module.find('.arrow-right')[0];
            const currentEl = $module.find('.active-slide-number')[0];
            const totalEl = $module.find('.total-slide-number')[0];

            if (!timeline || !items.length) return;

            let currentIndex = items.filter(".active").index();
            if (currentIndex < 0) currentIndex = 0;

            function isMobile() {
                return window.innerWidth <= 1199;
            }

            function updateNumbers() {
                currentEl.textContent = currentIndex + 1;
                totalEl.textContent = items.length;
            }

            function activateByIndex(index, scroll = true) {
                if (index < 0 || index >= items.length) return;

                items.removeClass('active');
                items.eq(index).addClass('active');
                currentIndex = index;

                if (isMobile() && scroll) {
                    items[index].scrollIntoView({
                        behavior: 'smooth',
                        inline: 'center'
                    });
                }

                updateNumbers();
            }

            items.each(function (i) {
                $(this).on("click", () => activateByIndex(i));
            });

            $(nextBtn).on("click", () => activateByIndex(currentIndex + 1));
            $(prevBtn).on("click", () => activateByIndex(currentIndex - 1));

            let scrollTimeout;
            timeline.addEventListener("scroll", () => {
                if (!isMobile()) return;

                clearTimeout(scrollTimeout);
                scrollTimeout = setTimeout(() => {
                    let closestIndex = currentIndex;
                    let closestDistance = Infinity;

                    items.each(function (i) {
                        const rect = this.getBoundingClientRect();
                        const center = rect.left + rect.width / 2;
                        const viewportCenter = window.innerWidth / 2;
                        const distance = Math.abs(center - viewportCenter);

                        if (distance < closestDistance) {
                            closestDistance = distance;
                            closestIndex = i;
                        }
                    });

                    activateByIndex(closestIndex, false);
                }, 80);
            });

            updateNumbers();
        });

    });

    // =============================
    //  Milestones Slider
    // =============================
    $(document).ready(function () {

        $(".milestones-slider-wrapper").each(function () {

            const $module = $(this);

            const contentSwiper = new Swiper($module.find('.contentSwiper')[0], {
                slidesPerView: 1,
                spaceBetween: 30,
                speed: 600,
                allowTouchMove: true,
            });

            const yearsSwiper = new Swiper($module.find('.yearsSwiper')[0], {
                slidesPerView: 1,
                speed: 600,
                slideToClickedSlide: true,
                pagination: {
                    el: $module.find('.swiper-pagination')[0],
                    clickable: true,
                },
                navigation: {
                    nextEl: $module.find('.swiper-button-next')[0],
                    prevEl: $module.find('.swiper-button-prev')[0],
                },
                on: {
                    init: function () {
                        setTotal(this.slides.length);
                        updateCounter(0);
                        updateActiveYear(0);
                    },
                    slideChange: function () {
                        updateCounter(this.activeIndex);
                        updateActiveYear(this.activeIndex);
                        contentSwiper.slideTo(this.activeIndex);
                    }
                }
            });

            function setTotal(total) {
                $module.find('.swiper-count .total')
                    .text(total.toString().padStart(2, '0'));
            }

            function updateCounter(index) {
                $module.find('.swiper-count .current')
                    .text((index + 1).toString().padStart(2, '0'));
            }

            function updateActiveYear(index) {
                $module.find('.yearsSwiper .swiper-slide')
                    .removeClass('swiper-slide-active')
                    .eq(index)
                    .addClass('swiper-slide-active');
            }

            contentSwiper.on("slideChange", function () {
                yearsSwiper.slideTo(this.activeIndex);
                updateCounter(this.activeIndex);
                updateActiveYear(this.activeIndex);
            });

            $module.find('.year-item').each(function (index) {
                $(this).on('click', function () {
                    yearsSwiper.slideTo(index);
                    contentSwiper.slideTo(index);
                    updateCounter(index);
                    updateActiveYear(index);
                });
            });

        });

    });
    // =============================
    //  Olympic Glory Slider
    // =============================
    $(document).ready(function () {

        $(".olympicGlory-section").each(function () {

            var $module = $(this); // scope wrapper

            var $slidesContent = $module.find(".olympicSlider-content");
            var $currentCounter = $module.find(".swiper-count .current");
            var $totalCounter = $module.find(".swiper-count .total");

            var sliderSelector = $module.find(".olympicSlider")[0];

            // Count only real slides inside this module
            var totalSlides = $module.find(".swiper-slide:not(.swiper-slide-duplicate)").length;
            $totalCounter.text(totalSlides.toString().padStart(2, "0"));

            // Initialize swiper for this block only
            var olympicSwiper = new Swiper(sliderSelector, {
                slidesPerView: 3,
                spaceBetween: 0,
                loop: true,

                navigation: {
                    nextEl: $module.find(".swiper-button-next")[0],
                    prevEl: $module.find(".swiper-button-prev")[0]
                },

                breakpoints: {
                    0: { slidesPerView: 2 },
                    768: { slidesPerView: 2 },
                    992: { slidesPerView: 3 }
                },

                on: {
                    init: function () {
                        updateContent(this.realIndex);
                    },
                    slideChange: function () {
                        updateContent(this.realIndex);
                    }
                }
            });

            function updateContent(activeIndex) {
                $slidesContent.hide();
                $slidesContent.eq(activeIndex).show();

                $currentCounter.text((activeIndex + 1).toString().padStart(2, "0"));
            }

        });

    });
    // =============================
    //  Olympic Movement Slider
    // =============================
    // Partner of Olympic Movement Swiper
    $(document).ready(function () {
        const $section = $(".partner-section");
        const $swiperEl = $section.find(".partnerSwiper");

        if ($swiperEl.length) {
            const $slides = $swiperEl.find(".swiper-slide");
            const $current = $section.find(".swiper-count .current");
            const $total = $section.find(".swiper-count .total");
            const $prev = $section.find(".swiper-button-prev");
            const $next = $section.find(".swiper-button-next");

            // Set total count
            $total.text(String($slides.length).padStart(2, "0"));

            let isMobile = window.innerWidth < 767;

            // Init Swiper
            const swiper = new Swiper($swiperEl[0], {
                slidesPerView: isMobile ? 1 : "auto",
                allowTouchMove: isMobile,
                centeredSlides: false,
                speed: 700,
            });

            function updateUI(index) {
                $slides.removeClass("active");
                $slides.eq(index).addClass("active");

                $current.text(String(index + 1).padStart(2, "0"));

                $prev.toggleClass("disabled", index === 0);
                $next.toggleClass("disabled", index === $slides.length - 1);
            }

            // Set initial slide
            updateUI(0);

            /* --------------------
                DESKTOP BEHAVIOR
            -------------------- */
            if (!isMobile) {
                // Click slide to activate
                $slides.on("click", function () {
                    const index = $(this).index();
                    swiper.slideTo(index);
                    updateUI(index);
                });

                // FIXED PREV
                $prev.on("click", function () {
                    if ($(this).hasClass("disabled")) return;

                    const currentIndex = $slides.filter(".active").index();
                    const newIndex = currentIndex - 1;

                    swiper.slideTo(newIndex);
                    updateUI(newIndex);
                });

                // FIXED NEXT
                $next.on("click", function () {
                    if ($(this).hasClass("disabled")) return;

                    const currentIndex = $slides.filter(".active").index();
                    const newIndex = currentIndex + 1;

                    swiper.slideTo(newIndex);
                    updateUI(newIndex);
                });
            }

            /* --------------------
                MOBILE BEHAVIOR
            -------------------- */
            if (isMobile) {
                $slides.addClass("active");

                $prev.on("click", function () {
                    swiper.slidePrev();
                });

                $next.on("click", function () {
                    swiper.slideNext();
                });

                swiper.on("slideChange", function () {
                    updateUI(swiper.activeIndex);
                });
            }

            /* --------------------
                Resize detector
            -------------------- */
            $(window).on("resize", function () {
                const nowMobile = window.innerWidth < 767;
                if (nowMobile !== isMobile) {
                    location.reload();
                }
            });
        }
    });
})(jQuery);