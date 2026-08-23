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