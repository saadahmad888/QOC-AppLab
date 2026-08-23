/* -----------------------------------------------------
    Gallery: Looping year slider + card filtering
----------------------------------------------------- */

var yearSlider;

function getYearFromURL() {
    var params = new URLSearchParams(window.location.search);
    var y = params.get('year');
    var n = Number(y);
    return Number.isFinite(n) ? n : null;
}

function getActiveYear() {
    if (!yearSlider) return null;
    var slide = yearSlider.slides[yearSlider.activeIndex];
    if (!slide) return null;
    var yr = Number(slide.dataset.year);
    return Number.isFinite(yr) ? yr : null;
}

function showCardsForYear(year) {
    var cards = document.querySelectorAll('.gallery-cards-grid .gallery-card-col');
    if (!cards.length) return;

    cards.forEach(function (card) {
        card.style.display = (Number(card.dataset.year) === year) ? '' : 'none';
    });

    var label = document.querySelector('.gallery-active-year-label');
    if (label) label.textContent = 'Showing: ' + year;
}

function updateURLYear(year) {
    var url = new URL(window.location);
    url.searchParams.set('year', year);
    history.replaceState(null, '', url);
}

function onYearSlideChange() {
    var year = getActiveYear();
    if (year !== null) {
        showCardsForYear(year);
        updateURLYear(year);
    }
}

function findRealIndexForYear(slides, year) {
    for (var i = 0; i < slides.length; i++) {
        if (Number(slides[i].dataset.year) === year) return i;
    }
    return -1;
}

function pickTargetYear(slides, urlYear) {
    if (urlYear !== null) {
        if (findRealIndexForYear(slides, urlYear) >= 0) return urlYear;
    }

    var highest = -Infinity;
    for (var i = 0; i < slides.length; i++) {
        var yr = Number(slides[i].dataset.year);
        if (yr > highest) highest = yr;
    }
    return highest;
}

function initGallery() {
    var isPageRTL = document.documentElement.dir === 'rtl';
    var sliderEl = document.querySelector('.gallery-slider');
    if (!sliderEl) return;

    var realSlides = sliderEl.querySelectorAll('.swiper-slide');
    if (!realSlides.length) return;

    var totalSlides = realSlides.length;
    var urlYear = getYearFromURL();
    var targetYear = pickTargetYear(realSlides, urlYear);
    var targetIdx = findRealIndexForYear(realSlides, targetYear);
    if (targetIdx < 0) targetIdx = 0;

    sliderEl.setAttribute('dir', isPageRTL ? 'ltr' : 'rtl');

    if (yearSlider) yearSlider.destroy(true, true);

    yearSlider = new Swiper('.gallery-slider', {
        slidesPerView: 'auto',
        centeredSlides: false,
        spaceBetween: 0,
        loop: true,
        loopedSlides: totalSlides,
        slideToClickedSlide: false,
        navigation: {
            nextEl: isPageRTL ? '.arrow-left' : '.arrow-right',
            prevEl: isPageRTL ? '.arrow-right' : '.arrow-left'
        },
        on: {
            init: function () {
                var sw = this;
                showCardsForYear(targetYear);
                requestAnimationFrame(function () {
                    sw.slideToLoop(targetIdx, 0);
                    showCardsForYear(targetYear);
                    setTimeout(function () {
                        sw.slideToLoop(targetIdx, 0);
                        showCardsForYear(targetYear);
                    }, 100);
                });
            }
        }
    });

    yearSlider.on('slideChange', onYearSlideChange);

    yearSlider.on('click', function (swiper, event) {
        var clickedSlide = event.target.closest('.swiper-slide');
        if (!clickedSlide) return;
        var realIndex = clickedSlide.getAttribute('data-swiper-slide-index');
        if (realIndex !== null) {
            swiper.slideToLoop(parseInt(realIndex, 10), 300);
        }
    });
}

document.addEventListener('DOMContentLoaded', initGallery);
