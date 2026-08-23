(function ($) {
    $(function () {

    const federationmySwiper1 = new Swiper('.athletesBlock', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        navigation: {
            nextEl: '.athletes.swiper-button-next',
            prevEl: '.athletes.swiper-button-prev',
        },
        breakpoints: {
            575: {
            slidesPerView: 2,
            },
            768: {
                slidesPerView: 3,
            },
            1399: {
                slidesPerView: 4,
            }
        }
    });

    const federationmySwiper2 = new Swiper('.momentsSlider ', {
    
        slidesPerView: 'auto',
        spaceBetween: 20,
        speed: 10000,
        loop: true,
        freeMode: true,
        freeModeMomentum: false,
        grabCursor: true,
        autoplay: {
            delay: 0, 
            disableOnInteraction: false, 
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            1399: {
                slidesPerView: 2.5,
            },
            1199: {
                slidesPerView: 2,
            },
            991: {
                slidesPerView: 1,
            },
            571: {
                slidesPerView: 1,
            },
        }
    });

    const federationmySwiper3 = new Swiper('.eventsSLider', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        navigation: {
            nextEl: '.upcoming.swiper-button-next',
            prevEl: '.upcoming.swiper-button-prev',
        },
        breakpoints: {
            1399: {
                slidesPerView: 3,
            },
            620: {
                slidesPerView: 2,
            },
        }
    });


    })

}) (jQuery);