
(function ($) {
  $(function () {

    const spaceImageThumbs = new Swiper('.banner-thumbs-slider', {
      loop: false,
      spaceBetween: 12,
      slidesPerView: 5,
      speed: 500,
      autoplay: false,

      breakpoints: {
        0: {
          slidesPerView: 2,
          spaceBetween: 10,
        },
        575: {
          slidesPerView: 2,
          spaceBetween: 10,
        },
        767: {
          slidesPerView: 3,
          spaceBetween: 20,
          slidesOffsetAfter: 30
        },
        991: {
          slidesPerView: 3,
          spaceBetween: 20,
          slidesOffsetAfter: 50
        },
        1200: {
          slidesPerView: 3,
          spaceBetween: 12,
          slidesOffsetAfter: 80
        },
        1400: {
          slidesPerView: 4,
          spaceBetween: 12,
          slidesOffsetAfter: 80
        }
      },
      on: {
        slideChange: function () {
          this.slides.forEach((slide, index) => {
            slide.classList.toggle('prev-slide-01', index < this.activeIndex);
          });
        }
      }
    });


    const bannerImageContent = new Swiper('.banner-content-slider', {
      loop: false,
      spaceBetween: 12,
      slidesPerView: 1,
      speed: 500,
      autoplay: false,
      navigation: {
        nextEl: '.swiper-button-next-1',
        prevEl: '.swiper-button-prev-1',
      },
      pagination: {
        el: ".banner-swiper-pagination",
        clickable: true,
      },
      thumbs: {
        swiper: spaceImageThumbs,
      },
      breakpoints: {
        0: {
          slidesPerView: 1,
          spaceBetween: 10,
        },
        575: {
          slidesPerView: 1,
          spaceBetween: 10,
        },
        767: {
          slidesPerView: 1,
          spaceBetween: 20,
          slidesOffsetAfter: 30
        },
        991: {
          slidesPerView: 1,
          spaceBetween: 20,
        },
        1200: {
          slidesPerView: 1,
          spaceBetween: 10,
        },
        1400: {
          slidesPerView: 1,
          spaceBetween: 10,
        }
      },
      on: {
        slideChangeTransitionEnd: function () {
          document.querySelectorAll('.swiper-slide video').forEach(video => {
            video.pause();
            video.currentTime = 0;
          });
          const activeSlide = this.slides[this.activeIndex];
          const video = activeSlide.querySelector('video');
          if (video) {
            video.play();
          }
        }
      }
    });

    function syncAll(index, source) {
      [bannerImageContent, spaceImageThumbs].forEach((swiper) => {
        if (swiper !== source) swiper.slideTo(index);
      });
    }

    [bannerImageContent, spaceImageThumbs].forEach(swiper => {
      swiper.on('slideChange', function () {
        syncAll(swiper.realIndex, swiper);
      });
    });


    // const gameNames = [
    //   "Football",
    //   "Basketball",
    //   "Athletics",
    //   "Cycling",
    //   "Tennis",
    //   "Gymnastics",
    //   "EndGame"
    // ];

    const gameNames = [];

    $('.gateway-start .swiper-slide .game-text').each(function () {
      var text = $(this).text().trim();
      gameNames.push(text);
    });

    if (gameNames.length > 0) {
      gameNames.push(gameNames[gameNames.length - 1]); // Repeat last item
    }

    // console.log(gameNames);



    let prevIndex = 0;
    const startSwiper = new Swiper('.gateway-start', {
      slidesPerView: 1,
      spaceBetween: 0,
      //- loop: true,
      speed: 1000,
      effect: 'fade',
      fadeEffect: {
        crossFade: true,
      },
      allowTouchMove: false,

      on: {
        slideChangeTransitionStart: function () {
          const currentIndex = this.realIndex;
          const direction =
            currentIndex > prevIndex ||
              (prevIndex === gameNames.length - 1 && currentIndex === 0)
              ? 'next'
              : 'prev';

          const $currentSlide = $('.gateway-start .swiper-slide-active');
          const $animWrapper = $currentSlide.find('.game-name-anim');
          const $currentText = $animWrapper.find('.game-text');

          const newText = gameNames[currentIndex];
          const $nextText = $(`<div class="game-text">${newText}</div>`);
          $nextText.addClass(direction === 'next' ? 'enter-from-top' : 'enter-from-bottom');

          $animWrapper.append($nextText);

          requestAnimationFrame(() => {
            $nextText.addClass('enter-active');
            $currentText.addClass(direction === 'next' ? 'exit-to-bottom' : 'exit-to-top');
          });

          setTimeout(() => {
            $currentText.remove();
            $nextText
              .removeClass(
                'enter-from-top enter-from-bottom enter-active exit-to-top exit-to-bottom'
              )
              .addClass('game-text');
          }, 1000);

          prevIndex = currentIndex;
        }
      }

    });


    const endSwiper = new Swiper('.gateway-end', {
      slidesPerView: 1,
      // loop: true,
      // spaceBetween: 20,
      // centeredSlides: true,
      speed: 2000,
      navigation: {
        prevEl: '.swiper-button-prev2',
        nextEl: '.swiper-button-next2',
      },
      breakpoints: {
        0: {
          slidesPerView: 1
        },
        575: {
          slidesPerView: 2
        },
        991: {
          slidesPerView: 2
        },
        1300: {
          slidesPerView: 2.3,
          // spaceBetween: 20,
        },
      },
    });


    endSwiper.on('slideChange', function () {
      const realIndex = endSwiper.realIndex;
      startSwiper.slideToLoop(realIndex);
    });

    document.querySelectorAll('.gateway-end .swiper-slide').forEach((slide, index) => {
      const shapeIndex = index % 3;
      slide.classList.remove('shape-1', 'shape-2', 'shape-3');
      slide.classList.add(`shape-${shapeIndex + 1}`);
    });





    const swiper1 = new Swiper(".gallery-swiper-1", {
      direction: 'vertical',
      loop: true,
      slidesPerView: 2,
      speed: 8000,
      allowTouchMove: false,
      spaceBetween: 0,
      autoplay: {
        delay: 0,
      },
      breakpoints: {
        0: {
          direction: 'horizontal',
          spaceBetween: 20,
          slidesPerView: 2,
        },
        575: {
          direction: 'horizontal',
          spaceBetween: 20,
          slidesPerView: 3,
        },
        1200: {
          direction: 'vertical',
        }
      }
    });


    const swiper2 = new Swiper(".gallery-swiper-2", {
      direction: 'vertical',
      loop: true,
      slidesPerView: 2,
      speed: 8000,
      allowTouchMove: false,
      spaceBetween: 0,
      autoplay: {
        delay: 0,
        reverseDirection: true,
      },
      breakpoints: {
        0: {
          direction: 'horizontal',
          spaceBetween: 20,
          slidesPerView: 2,
        },
        575: {
          direction: 'horizontal',
          spaceBetween: 20,
          slidesPerView: 3,
        },
        1200: {
          direction: 'vertical',
        }
      }
    });


    const $sliderCount = $('.slider-count');
    const $current = $sliderCount.find('.current');
    const $total = $sliderCount.find('.total');

    const isRTL = $('html').attr('dir') === 'rtl';

    const navSlider = new Swiper('.swiper-nav', {
      slidesPerView: 1,
      loop: true,
      effect: 'fade',
      fadeEffect: { crossFade: true },
      watchSlidesProgress: true,
      allowTouchMove: false,
      on: {
        slideChangeTransitionStart: function () {
          const swiper = this;

          // Cleanup all animateWrappers
          $('.animateWrapper').removeClass("active");
          $('.animateWrapper').removeAttr('style');

          const currentSlide = swiper.slides[swiper.activeIndex];
          const previousSlide = swiper.slides[swiper.previousIndex];

          // Get originalContent from previous slide
          const originalContent = previousSlide.querySelector('.animateWrapper .orginalContent');

          if (originalContent) {
            const clonedContent = originalContent.cloneNode(true);
            clonedContent.classList.remove('active'); // remove any leftover state

            const animateContent = document.createElement('div');
            animateContent.classList.add('animateContent');
            animateContent.appendChild(clonedContent);

            const animateWrapper = currentSlide.querySelector('.animateWrapper');
            if (!animateWrapper) return;

            // Remove old animateContent if exists
            const oldContent = animateWrapper.querySelector('.animateContent');
            if (oldContent) oldContent.remove();

            // Add the cloned content
            animateWrapper.appendChild(animateContent);

            // Height calculations
            const $activeSlide = $(currentSlide);
            const orginalHeight = $activeSlide.find('.orginalContent').outerHeight(true) || 0;
            const animateHeight = $activeSlide.find('.animateContent').outerHeight(true) || 0;
            const maxHeight = Math.max(orginalHeight, animateHeight);

            $activeSlide.find('.content').height(animateHeight);

            // Animate after delay
            setTimeout(() => {
              $activeSlide.find('.animateWrapper').addClass('active');
              $activeSlide.find('.content').height(orginalHeight);
              $activeSlide.find('.animateWrapper').css({
                transition: 'transform 0.5s ease-out',
                transform: `translateY(-${animateHeight}px)`
              });
            }, 500);
          }
        }
      }
    });

    // MAIN SLIDER
    const mainSlider = new Swiper('.swiper-for', {
      slidesPerView: 1,
      spaceBetween: 0,
      loop: true,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false
      },
      rtl: isRTL,
      navigation: {
        nextEl: '.slider-next',
        prevEl: '.slider-prev'
      },
      breakpoints: {
        1199: {
          slidesPerView: 3
        },
        992: {
          slidesPerView: 2
        },
        768: {
          slidesPerView: 2
        },
        590: {
          slidesPerView: 2
        }
      },
      thumbs: {
        swiper: navSlider
      },
      on: {
        init: function () {
          const realSlideCount = $('.swiper-for .swiper-wrapper .swiper-slide:not(.swiper-slide-duplicate)').length;
          $total.text('/ ' + String(realSlideCount).padStart(2, '0'));
          $current.text(String(this.realIndex + 1).padStart(2, '0'));
        },
        slideChange: function () {
          $('.current').removeClass("active");
          const currentIndex = this.realIndex;
          const previousSlide = this.slides[this.previousIndex];
          const previousRealIndex = previousSlide?.getAttribute('data-swiper-slide-index');

          if (previousRealIndex !== null && previousRealIndex !== undefined) {
            $current.html(`
              <span class="prev">${String(Number(previousRealIndex) + 1).padStart(2, '0')}</span>
              ${String(currentIndex + 1).padStart(2, '0')}
            `);
          } else {
            $current.text(String(currentIndex + 1).padStart(2, '0'));
          }
          setTimeout(() => {
            $('.current').addClass('active');
          }, 500);
        }
      }
    });

    // Function similar to `spaceFunction()` from original
    $('.upEve-figures .date-range').each(function () {
      const $dateGroups = $(this).find('.dateGroup');

      // Remove all existing connectLine elements first (to prevent duplicates)
      $dateGroups.find('.connectLine').remove();

      if ($dateGroups.length > 1) {
        // Add .connectLine to all but the last dateGroup
        $dateGroups.slice(0, -1).each(function () {
          const $date = $(this).find('.date');
          if ($date.length) {
            $date.append('<span class="connectLine"></span>');
          }
        });
      }
    });


    // Manual nav buttons
    $('.slider-prev').on('click', function () {
      mainSlider.slidePrev();
    });

    $('.slider-next').on('click', function () {
      mainSlider.slideNext();
    });

    $(window).on("scroll", function () {
      $('.section-gateway').each(function () {
        const elementTop = $(this).offset().top;
        const scrollTop = $(window).scrollTop();
        const windowHeight = $(window).height();

        if (scrollTop + windowHeight > elementTop + 100) {
          $(this).addClass("gateway-animate");
        }
      });
    });

    function isInViewport(element, offset = 0) {
      const rect = element.get(0).getBoundingClientRect();
      const windowHeight = window.innerHeight || document.documentElement.clientHeight;
      return (
        rect.top <= windowHeight - offset &&
        rect.bottom >= 0 + offset
      );
    }

    function checkVisibility() {
      $('.spotlight-bg').each(function () {
        const $this = $(this);
        if (isInViewport($this, 200)) {
          $this.find('.player-fig').addClass('visible');
          $this.find('.revealAnimation').addClass('start');
        } else {
          $this.find('.player-fig').removeClass('visible');
          $this.find('.revealAnimation').removeClass('start');
        }
      });
      $('.textAnimation').each(function () {
        const $this = $(this);
        if (isInViewport($this, 200)) {
          $this.find('.animate').addClass('visible');
        } else {
          $this.find('.animate').removeClass('visible');
        }
      });
    }
    checkVisibility();
    $(window).on('scroll resize', function () {
      checkVisibility();
    });

  })

})(jQuery);

// ====================================
// Start Gallery Section JS
// ====================================

// Check if gallerySection exists
const gallerySection = document.querySelector('.gallerySection');
if (!gallerySection) {
  // console.log('Gallery section not found. Skipping initialization.');
} else {
  // Select sections
  const galleryPreSection = gallerySection.querySelector('.galleryPreSection');
  const galleryMainSection = gallerySection.querySelector('.galleryMainSection');

  // IntersectionObserver to trigger animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Fade in galleryPreSection
          galleryPreSection.classList.add('fade-in');

          // After 3 seconds, fade out galleryPreSection and fade in galleryMainSection
          setTimeout(() => {
            galleryPreSection.classList.remove('fade-in');
            galleryPreSection.classList.add('fade-out-with-none');
            galleryMainSection.classList.add('fade-in');
          }, 3000);

          // Disconnect observer after first trigger
          observer.disconnect();
        }
      });
    },
    {
      root: null,
      threshold: 0.8, // Trigger when 80% of section is in view
    }
  );

  // Observe gallerySection
  observer.observe(gallerySection);

  // Helpers
  const mkActiveThumb = (idx) => {
    const thumbs = gallerySection.querySelectorAll('.swiper-thumbs .swiper-slide');
    thumbs.forEach((el) => el.classList.remove('thumb-active'));
    const el = gallerySection.querySelector(`.swiper-thumbs .swiper-slide[data-thumb-index="${idx}"]`);
    if (el) el.classList.add('thumb-active');
  };

  // Update slide counter
  const updateSlideCounter = (swiper) => {
    const currentSlide = swiper.realIndex + 1;
    const totalSlides = swiper.slides.length;
    const currentSlideFormatted = currentSlide.toString().padStart(2, '0');
    const totalSlidesFormatted = totalSlides.toString().padStart(2, '0');
    const currentSlideEl = gallerySection.querySelector('.swiper-counter .current-slide');
    const totalSlidesEl = gallerySection.querySelector('.swiper-counter .total-slides');
    if (currentSlideEl) currentSlideEl.textContent = currentSlideFormatted;
    if (totalSlidesEl) totalSlidesEl.textContent = totalSlidesFormatted;
  };

  // Initialize thumbs swiper
  const thumbsSwiper = new Swiper(gallerySection.querySelector('.swiper-thumbs'), {
    direction: 'vertical',
    slidesPerView: 7,
    spaceBetween: 10,
    centeredSlides: true,
    centeredSlidesBounds: true,
    loop: true,
    watchOverflow: true,
    slideToClickedSlide: true,
    // mousewheel: {
    //   releaseOnEdges: true,
    // },
    mousewheel: false,
    speed: 400,
    allowTouchMove: false,

    // on: {
    //   init(swiper) {
    //     updateThumbClasses(swiper);
    //   },
    //   slideChangeTransitionEnd(swiper) {
    //     updateThumbClasses(swiper);
    //   }
    // }

    on: {
      afterInit: updateThumbClasses,
      slideChange: updateThumbClasses
    }

  });


  function updateThumbClasses(swiper) {
    const slides = swiper.slides;
    const total = slides.length;
    const activeIndex = swiper.activeIndex;

    slides.forEach(slide => {
      slide.classList.remove(
        'thumb-prev-1',
        'thumb-prev-2',
        'thumb-prev-3',
        'thumb-prev-4',
        'thumb-next-1',
        'thumb-next-2',
        'thumb-next-3',
        'thumb-next-4'
      );
    });

    for (let i = 1; i <= 4; i++) {
      const prevIndex = (activeIndex - i + total) % total;
      const nextIndex = (activeIndex + i) % total;

      if (slides[prevIndex]) {
        slides[prevIndex].classList.add(`thumb-prev-${i}`);
      }
      if (slides[nextIndex]) {
        slides[nextIndex].classList.add(`thumb-next-${i}`);
      }
      // slides[prevIndex].classList.add(`thumb-prev-${i}`);
      // slides[nextIndex].classList.add(`thumb-next-${i}`);
    }
  }

  setTimeout(() => {
    thumbsSwiper.update();
    thumbsSwiper.slideToLoop(realIndex, 0);
  }, 100);



  // Initialize main swiper
  const mainSwiper = new Swiper(gallerySection.querySelector('.swiper-main'), {
    slidesPerView: 1,
    spaceBetween: 0,
    centeredSlides: true,
    loop: true,
    effect: "fade",
    fadeEffect: {
      crossFade: true,
    },
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    speed: 700,
    thumbs: {
      swiper: thumbsSwiper,
    },
    navigation: {
      nextEl: gallerySection.querySelector('.swiper-button-next'),
      prevEl: gallerySection.querySelector('.swiper-button-prev'),
    },
    keyboard: { enabled: true },
    on: {
      init(swiper) {
        const realIndex = swiper.realIndex;
        mkActiveThumb(realIndex);
        thumbsSwiper.slideToLoop(realIndex, 0, false);
        updateSlideCounter(swiper);
      },
      // slideChange(swiper) {
      //   const realIndex = swiper.realIndex;
      //   mkActiveThumb(realIndex);
      //   thumbsSwiper.slideToLoop(realIndex, 400, true);
      //   updateSlideCounter(swiper);
      // },
      slideChange(swiper) {
        const realIndex = swiper.realIndex;

        mkActiveThumb(realIndex);

        // Move thumbs and FORCE center positioning
        thumbsSwiper.slideToLoop(realIndex, 400);

        // Small timeout ensures Swiper finishes loop calculation
        setTimeout(() => {
          thumbsSwiper.update();
          thumbsSwiper.slideToLoop(realIndex, 0);
        }, 50);

        updateSlideCounter(swiper);
      },
    },
  });

  // Prevent wheel event propagation
  const thumbsContainer = gallerySection.querySelector('.swiper-thumbs');
  if (thumbsContainer) {
    thumbsContainer.addEventListener('wheel', (e) => {
      // e.stopPropagation();
      e.preventDefault();
    }, { passive: false });
  }
}

// ====================================
// End Gallery Section JS
// ====================================







// // ====================================
// // News Section Animation
// // ====================================
// document.addEventListener("DOMContentLoaded", function () {
//   // Initialize Swiper for news slider
//   const swiper = new Swiper(".custom-news-slider", {
//     slidesPerView: 7,
//     centeredSlides: true,
//     roundLengths: true,
//     loop: true,
//     loopAdditionalSlides: 1,
//     spaceBetween: 5,
//     watchSlidesProgress: true,
//     slideToClickedSlide: true,
//     pagination: {
//       el: ".swiper-pagination",
//       clickable: true,
//     },
//     navigation: {
//       nextEl: ".swiper-button-prev",
//       prevEl: ".swiper-button-next",
//     },
//     on: {
//       init: function () {
//         updateCounter(this);
//       },
//       slideChange: function () {
//         this.updateSlides();
//         updateCounter(this);
//       },
//       slideChangeTransitionEnd: function () {
//         this.slideToLoop(this.realIndex, 400, false);
//       },
//     },
//   });

//   // Update slide counter
//   function updateCounter(swiper) {
//     const currentSlide = swiper.realIndex + 1;
//     const totalSlides = swiper.slides.length - swiper.loopedSlides * 2;
//     const counterEl = document.querySelector(".slide-counter");
//     if (counterEl) {
//       counterEl.textContent = `${currentSlide} - ${totalSlides}`;
//     }
//   }

//   // Animation function for news section
//   function animateNewsSection() {
//     const section = document.querySelector(".latestNewsSection");
//     const newsSliderBox = section.querySelector(".newsSliderBox");
//     const slides = section.querySelectorAll(".swiper-slide");
//     const heading = section.querySelector(".newsSectionHeading");
//     const topRight = section.querySelector(".topRightSide");
//     const bottomBox = section.querySelector(".bottomBox");

//     if (!section || !newsSliderBox || !slides.length || !heading || !topRight || !bottomBox) return;

//     // Ensure section is visible
//     section.style.opacity = "1";

//     // Step 1: Animate slides to small size
//     newsSliderBox.classList.add("slider-animating");
//     slides.forEach((slide, index) => {
//       slide.style.width = "100px";
//       slide.style.height = "100px";
//       slide.style.overflow = "hidden";
//       slide.style.opacity = "0";
//       slide.classList.add(index % 2 === 0 ? "animate-left" : "animate-right");
//     });

//     // Step 2: Animate heading after slides
//     setTimeout(() => {
//       heading.style.opacity = "1";
//       heading.style.visibility = "visible";
//       heading.classList.add("animate-heading");
//     }, 2000); // After slides animation (1s) + hold

//     // Step 3: Restore slides and fade in other elements
//     setTimeout(() => {
//       slides.forEach((slide) => {
//         slide.classList.remove("animate-left", "animate-right");
//         slide.style.width = "";
//         slide.style.height = "";
//         slide.style.overflow = "";
//         slide.style.opacity = "1";
//       });

//       // Remove animation classes
//       heading.classList.remove("animate-heading");
//       newsSliderBox.classList.remove("slider-animating");

//       // Fade in remaining elements
//       [heading, topRight, bottomBox].forEach((element) => {
//         element.classList.add("fade-in");
//         element.style.opacity = "1";
//         element.style.visibility = "visible";
//       });
//     }, 3200); // After heading animation starts (2s + 1.2s)

//     // Step 4: Clean up fade-in classes
//     setTimeout(() => {
//       [heading, topRight, bottomBox].forEach((element) => {
//         element.classList.remove("fade-in");
//         element.style.opacity = "1";
//         element.style.visibility = "visible";
//       });
//     }, 4000); // Total duration ~8s
//   }

//   // Trigger animation on scroll
//   const section = document.querySelector(".latestNewsSection");
//   let hasAnimated = false;

//   if (section && window.IntersectionObserver) {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting && !hasAnimated) {
//             animateNewsSection();
//             hasAnimated = true;
//             observer.unobserve(section);
//           }
//         });
//       },
//       { threshold: 0.2 }
//     );
//     observer.observe(section);
//   } else if (section) {
//     // Fallback for no IntersectionObserver
//     window.addEventListener("scroll", () => {
//       if (hasAnimated) return;
//       const rect = section.getBoundingClientRect();
//       const isVisible = rect.top <= window.innerHeight * 0.8 && rect.bottom >= 0;
//       if (isVisible) {
//         animateNewsSection();
//         hasAnimated = true;
//       }
//     });
//   }
// });

// // ====================================
// // Start News Section JS
// // ====================================
// const templateNodes = Array.from(document.querySelectorAll('#slidesSource [data-slide-item]'));
// const TOTAL = templateNodes.length;
// const VISIBLE_DESKTOP = 15;
// const VISIBLE_MOBILE = 1;
// const HALF_DESKTOP = (VISIBLE_DESKTOP - 1) / 2;

// const widthSpec = {
//   1: 130, 2: 106, 3: 75, 4: 40, 5: 15, 6: 8, 7: 8
// };

// const slotRow = document.getElementById('slotRow');
// const viewport = document.getElementById('viewport');
// const counterEl = document.getElementById('counter');
// const totalEl = document.getElementById('totalSlides');
// const prevBtn = document.getElementById('prevBtn');
// const nextBtn = document.getElementById('nextBtn');

// totalEl.innerText = TOTAL;

// let currentIndex = 0;
// let currentVisible = VISIBLE_DESKTOP;
// let autoplayInterval = null;
// let isPaused = false;

// // Configurable autoplay speed (in ms)
// const AUTOPLAY_DELAY = 3000; // 3 seconds per slide

// // Cache slides
// const slides = templateNodes.map((node, idx) => ({
//   id: node.dataset.id || idx + 1,
//   content: node.innerHTML.trim()
// }));

// // Create 15 slots (max needed)
// const MAX_SLOTS = VISIBLE_DESKTOP;
// const slots = [];
// for (let i = 0; i < MAX_SLOTS; i++) {
//   const s = document.createElement('div');
//   s.className = 'slot inactive';
//   s.dataset.slot = i;
//   s.innerHTML = '<div></div>';
//   slotRow.appendChild(s);
//   slots.push(s);
// }

// function wrap(i) {
//   return ((i % TOTAL) + TOTAL) % TOTAL;
// }

// function isMobile() {
//   return window.innerWidth <= 991.98;
// }

// function updateVisibleCount() {
//   const newVisible = isMobile() ? VISIBLE_MOBILE : VISIBLE_DESKTOP;
//   if (newVisible !== currentVisible) {
//     currentVisible = newVisible;
//     return true;
//   }
//   return false;
// }

// function computeWidths() {
//   const vw = Math.max(320, viewport.clientWidth - 12);

//   if (currentVisible === VISIBLE_MOBILE) {
//     return { 0: Math.max(280, vw - 20) };
//   }

//   let sumSides = 0;
//   for (let d = 1; d <= HALF_DESKTOP; d++) sumSides += (widthSpec[d] || 8) * 2;

//   const gap = parseInt(getComputedStyle(slotRow).gap || 8, 10) || 8;
//   const totalGaps = gap * (currentVisible - 1);
//   let center = Math.floor(vw - sumSides - totalGaps);
//   if (center < 220) center = 220;

//   const map = { 0: center };
//   for (let d = 1; d <= HALF_DESKTOP; d++) map[d] = widthSpec[d] || 8;
//   return map;
// }

// function render() {
//   const map = computeWidths();
//   const centerSlot = Math.floor(currentVisible / 2);

//   slots.forEach((slot, i) => {
//     slot.style.display = i < currentVisible ? 'block' : 'none';
//   });

//   for (let i = 0; i < currentVisible; i++) {
//     const offset = i - centerSlot;
//     const slideIdx = wrap(currentIndex + offset);
//     const data = slides[slideIdx];
//     const dist = Math.abs(offset);
//     const w = map[dist] || map[0];

//     const el = slots[i];
//     el.style.width = w + 'px';
//     el.className = 'slot ' + (dist === 0 ? 'active' : 'inactive');
//     el.innerHTML = data.content;
//   }

//   counterEl.innerText = currentIndex + 1;
// }

// // Navigation
// function goNext() {
//   currentIndex = wrap(currentIndex + 1);
//   render();
//   restartAutoplay(); // reset timer on manual navigation
// }

// function goPrev() {
//   currentIndex = wrap(currentIndex - 1);
//   render();
//   restartAutoplay();
// }

// // Autoplay Controls
// function startAutoplay() {
//   if (autoplayInterval) return;
//   autoplayInterval = setInterval(() => {
//     if (!isPaused) goNext();
//   }, AUTOPLAY_DELAY);
// }

// function stopAutoplay() {
//   if (autoplayInterval) {
//     clearInterval(autoplayInterval);
//     autoplayInterval = null;
//   }
// }

// function restartAutoplay() {
//   stopAutoplay();
//   startAutoplay();
// }

// // Pause on hover (desktop) and touch hold (mobile)
// viewport.addEventListener('mouseenter', () => isPaused = true);
// viewport.addEventListener('mouseleave', () => {
//   isPaused = false;
// });

// viewport.addEventListener('touchstart', () => isPaused = true, { passive: true });
// viewport.addEventListener('touchend', () => {
//   isPaused = false;
//   setTimeout(restartAutoplay, 1000); // resume after 1s of no touch
// });

// // Optional: Pause on visibility change (tab switch)
// document.addEventListener('visibilitychange', () => {
//   if (document.hidden) {
//     stopAutoplay();
//   } else {
//     restartAutoplay();
//   }
// });

// // Keyboard
// document.addEventListener('keydown', (e) => {
//   if (e.key === 'ArrowRight') goNext();
//   if (e.key === 'ArrowLeft') goPrev();
// });

// nextBtn.addEventListener('click', goNext);
// prevBtn.addEventListener('click', goPrev);

// // Resize handler
// let resizeTimer = null;
// window.addEventListener('resize', () => {
//   clearTimeout(resizeTimer);
//   resizeTimer = setTimeout(() => {
//     updateVisibleCount();
//     render();
//   }, 120);
// });

// window.addEventListener('orientationchange', () => {
//   setTimeout(() => {
//     updateVisibleCount();
//     render();
//   }, 200);
// });

// // Initialize
// updateVisibleCount();
// render();
// startAutoplay(); // Start autoplay on load
// // ====================================
// // End News Section JS
// // ====================================


// ====================================
// Start News Section JS – Clean & Responsive
// ====================================

const templateNodes = Array.from(document.querySelectorAll('#slidesSource [data-slide-item]'));
const TOTAL = templateNodes.length;
const VISIBLE_DESKTOP = 15;
const VISIBLE_MOBILE = 1;
const HALF_DESKTOP = (VISIBLE_DESKTOP - 1) / 2;

const slotRow = document.getElementById('slotRow');
const viewport = document.getElementById('viewport');
const counterEl = document.getElementById('counter');
const totalEl = document.getElementById('totalSlides');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

totalEl.innerText = TOTAL;

let currentIndex = 0;
let currentVisible = VISIBLE_DESKTOP;
let autoplayInterval = null;
let isPaused = false;

// ✅ 6 seconds delay
const AUTOPLAY_DELAY = 6000;

// Cache slides
const slides = templateNodes.map((node, idx) => ({
  id: node.dataset.id || idx + 1,
  content: node.innerHTML.trim()
}));

// Create slots
const slots = [];
for (let i = 0; i < VISIBLE_DESKTOP; i++) {
  const s = document.createElement('div');
  s.className = 'slot inactive';
  s.dataset.slot = i;
  s.innerHTML = '<div></div>';
  slotRow.appendChild(s);
  slots.push(s);
}

function wrap(i) {
  return ((i % TOTAL) + TOTAL) % TOTAL;
}

function isMobile() {
  return window.innerWidth <= 991.98;
}

function updateVisibleCount() {
  const newVisible = isMobile() ? VISIBLE_MOBILE : VISIBLE_DESKTOP;
  if (newVisible !== currentVisible) {
    currentVisible = newVisible;
    return true;
  }
  return false;
}

// Get width from CSS classes
function getCurrentWidth(level) {
  if (level === 0) return 0;
  const tester = document.createElement('div');
  tester.className = `slot width-level-${level}`;
  tester.style.visibility = 'hidden';
  tester.style.position = 'absolute';
  document.body.appendChild(tester);
  const width = tester.offsetWidth;
  document.body.removeChild(tester);
  return width || 8;
}

// Compute dynamic center width
function computeCenterWidth() {
  if (isMobile()) {
    const padding = 40;
    const available = viewport.clientWidth;
    return Math.max(280, available - padding);
  }

  let sideTotal = 0;
  for (let d = 1; d <= HALF_DESKTOP; d++) {
    sideTotal += getCurrentWidth(d) * 2;
  }

  const gap = parseInt(getComputedStyle(slotRow).gap || 8, 10) || 8;
  const totalGaps = gap * (VISIBLE_DESKTOP - 1);
  const viewportWidth = viewport.clientWidth - 12;

  let center = viewportWidth - sideTotal - totalGaps;
  return Math.max(280, center);
}

function render() {
  const centerSlot = Math.floor(currentVisible / 2);

  slotRow.style.setProperty('--center-width', computeCenterWidth() + 'px');

  slots.forEach((slot, i) => {
    slot.style.display = i < currentVisible ? 'block' : 'none';
  });

  for (let i = 0; i < currentVisible; i++) {
    const offset = i - centerSlot;
    const slideIdx = wrap(currentIndex + offset);
    const dist = Math.abs(offset);

    const el = slots[i];

    // Reset classes
    el.className = 'slot';

    // Width level
    el.classList.add(`width-level-${dist}`);

    // Active / Inactive
    if (dist === 0) {
      el.classList.add('active');
      el.classList.remove('inactive');
    } else {
      el.classList.add('inactive');
      el.classList.remove('active');
    }

    // 🔥 NEW: animate center & first-side slides every change
    if (dist === 0 || dist === 1) {
      el.classList.remove('new-slide');
      void el.offsetWidth; // force reflow
      el.classList.add('new-slide');
    }

    // Content
    el.innerHTML = slides[slideIdx].content;
    el.dataset.slideIndex = slideIdx;
  }

  counterEl.innerText = currentIndex + 1;
}

// Navigation
function goNext() {
  currentIndex = wrap(currentIndex + 1);
  render();
  restartAutoplay();
}

function goPrev() {
  currentIndex = wrap(currentIndex - 1);
  render();
  restartAutoplay();
}

// Autoplay
function startAutoplay() {
  if (autoplayInterval) return;
  autoplayInterval = setInterval(() => {
    if (!isPaused) goNext();
  }, AUTOPLAY_DELAY);
}

function stopAutoplay() {
  if (autoplayInterval) clearInterval(autoplayInterval);
  autoplayInterval = null;
}

function restartAutoplay() {
  stopAutoplay();
  startAutoplay();
}

// Pause on interaction
viewport.addEventListener('mouseenter', () => isPaused = true);
viewport.addEventListener('mouseleave', () => isPaused = false);
viewport.addEventListener('touchstart', () => isPaused = true, { passive: true });
viewport.addEventListener('touchend', () => {
  isPaused = false;
  setTimeout(restartAutoplay, 1000);
});

document.addEventListener('visibilitychange', () => {
  document.hidden ? stopAutoplay() : restartAutoplay();
});

document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') goNext();
  if (e.key === 'ArrowLeft') goPrev();
});

nextBtn.addEventListener('click', goNext);
prevBtn.addEventListener('click', goPrev);

// Resize handling
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    const changed = updateVisibleCount();
    render();
    if (changed) restartAutoplay();
  }, 120);
});

window.addEventListener('orientationchange', () => {
  setTimeout(() => {
    updateVisibleCount();
    render();
  }, 200);
});

// Click to jump
slotRow.addEventListener('click', (e) => {
  const slot = e.target.closest('.slot');
  if (!slot) return;

  const targetIndex = Number(slot.dataset.slideIndex);
  if (Number.isNaN(targetIndex)) return;

  currentIndex = targetIndex;
  render();
  restartAutoplay();
});

// Init
updateVisibleCount();
render();
startAutoplay();

// ====================================
// End News Section JS
// ====================================






// ====================================
// Start SpotLight Section JS
// ====================================
var swiper = new Swiper(".spotLightSwiper", {
  effect: "fade",
  fadeEffect: {
    crossFade: true,
  },
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
  on: {
    slideChange: function () {
      // Reset animations for all slides
      document.querySelectorAll('.swiper-slide .dob, .swiper-slide .category, .swiper-slide .socialMedia').forEach(el => {
        el.style.animation = 'none';
        el.offsetHeight; // Trigger reflow to reset animation
        el.style.opacity = '0'; // Ensure elements start hidden
      });

      // Trigger animations for the active slide
      const activeSlide = this.slides[this.activeIndex];
      activeSlide.querySelector('.dob').style.animation = '';
      activeSlide.querySelector('.category').style.animation = '';
      activeSlide.querySelector('.socialMedia').style.animation = '';
    },
  },
});
document.addEventListener('DOMContentLoaded', () => {
  let innerInterval = null;

  function initInnerSlider(activeSlide) {
    if (!activeSlide) return;

    const slides = activeSlide.querySelectorAll('.innerSliderThumbnailSlide');
    const innerImg = activeSlide.querySelector('.innerImgBox img');
    const innerTag = activeSlide.querySelector('.innerImgBox .tag');

    if (!slides.length || !innerImg || !innerTag) return;

    let currentIndex = 0;

    function updateSlide(index) {
      slides.forEach(slide => slide.classList.remove('active'));

      const activeThumb = slides[index];
      activeThumb.classList.add('active');

      innerImg.src = activeThumb.dataset.img;
      innerTag.textContent = activeThumb.dataset.tag;

      currentIndex = index;
    }

    function autoSlide() {
      let nextIndex = currentIndex + 1;
      if (nextIndex >= slides.length) nextIndex = 0;
      updateSlide(nextIndex);
    }

    // Init first slide
    updateSlide(0);

    // Clear previous interval
    clearInterval(innerInterval);
    innerInterval = setInterval(autoSlide, 5000);
  }

  // Init for first active slide
  initInnerSlider(document.querySelector('.spotLightSwiper .swiper-slide-active'));

  // Re-init on spotlight slide change
  swiper.on('slideChange', function () {
    const activeSlide = this.slides[this.activeIndex];
    initInnerSlider(activeSlide);
  });
});

// document.addEventListener('DOMContentLoaded', () => {
//   const slides = document.querySelectorAll('.innerSliderThumbnailSlide');
//   const innerImg = document.querySelector('.innerImgBox img');
//   const innerTag = document.querySelector('.innerImgBox .tag');
//   let currentIndex = 0;

//   // Function to update the active slide and innerImgBox content
//   function updateSlide(index) {
//     // Remove active class from all slides
//     slides.forEach(slide => slide.classList.remove('active'));
//     // Add active class to the current slide
//     slides[index].classList.add('active');

//     // Update innerImgBox image and tag
//     const activeSlide = slides[index];
//     innerImg.src = activeSlide.dataset.img;
//     innerTag.textContent = activeSlide.dataset.tag;

//     // Update current index
//     currentIndex = index;
//   }

//   // Auto-slide every 5 seconds
//   function autoSlide() {
//     let newIndex = currentIndex + 1;
//     if (newIndex >= slides.length) {
//       newIndex = 0; // Loop to the first slide
//     }
//     updateSlide(newIndex);
//   }

//   // Initialize the first slide
//   updateSlide(currentIndex);

//   // Start auto-sliding
//   setInterval(autoSlide, 5000); // 5000ms = 5 seconds
// });

// ====================================
// End SpotLight Section JS
// ====================================



// ====================================
// Start Olympic Sports Section JS
// ====================================
document.addEventListener("DOMContentLoaded", function () {
  const sportsSection = document.querySelector('.sportsSection');

  if (sportsSection) {
    const observerOptions = {
      threshold: 0.3, // Trigger when 30% of section is visible
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Add class to trigger initial animation
          entry.target.classList.add('in-view');

          // Also trigger animation on currently active slide
          const activeSlide = entry.target.querySelector('.olympicSportsSliderItem.swiper-slide-active');
          if (activeSlide) {
            activeSlide.querySelectorAll('.sportsDetailBox, .federationItem, .buttonBox').forEach(el => {
              el.style.transform = 'translateX(0)';
            });
          }

          // Stop observing after first trigger (optional)
          // observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    observer.observe(sportsSection);
  }

  // Only this exact thumbnail slider
  const sportsThumb = new Swiper(".olympicSportsThumbnailSlider", {
    direction: "horizontal",
    slidesPerView: 2,
    spaceBetween: 15,
    centeredSlides: true,
    loop: true,
    slideToClickedSlide: true,
    watchSlidesProgress: true,
    breakpoints: {
      576: { direction: "horizontal", slidesPerView: 4, spaceBetween: 20 },
      768: { direction: "horizontal", slidesPerView: 5, spaceBetween: 25 },
      992: { direction: "horizontal", slidesPerView: 6, spaceBetween: 30 },
      1200: { direction: "vertical", slidesPerView: 7, spaceBetween: 30 }
    }
  });

  // Only this exact main slider
  const sportsMain = new Swiper(".olympicSportsSlider", {
    loop: true,
    effect: "fade",
    fadeEffect: {
      crossFade: true,
    },
    // autoplay: {
    //   delay: 5000,
    //   disableOnInteraction: false,
    // },
    navigation: {
      nextEl: ".olympicSportsSlider .swiper-button-next",
      prevEl: ".olympicSportsSlider .swiper-button-prev",
    },
    thumbs: { swiper: sportsThumb },
  });

  // Force active thumb always perfectly centered
  sportsMain.on("slideChange", () => {
    sportsThumb.slideToLoop(sportsMain.realIndex, 300);
  });
});
// ====================================
// End Olympic Sports Section JS
// ====================================



