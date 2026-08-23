(function($) {
    $(function () {
        // $(document).ready(function () {
        //     $('#eventCalender').evoCalendar({
        //         todayHighlight: true,
        //         format: 'MM dd, yyyy',
        //         sidebarDisplayDefault: false,
        //         sidebarToggler: false,
        //         eventDisplayDefault: false,
        //         eventListToggler:false,
        //         calendarEvents: [
        //           {
        //             id: 'sKn89hi',
        //             name: "1st Qatar ITF World Tennis Tour Junior (Group 4)",
        //             description: "Khalifa Tennis and Squash Complex",
        //             date: new Date(),
        //             type: "event"
        //           },
        //           {
        //             id: 'in8bha4',
        //             name: "2nd Qatar Asian Junior Tournament - Tennis",
        //             description: "Khalifa Tennis and Squash Complex",
        //             date: new Date(),
        //             type: "event"
        //           }
        //         ]
        //       });
        // });
        const eventStartSwiper = new Swiper('.event-start-slider', {
          slidesPerView: 1,
          loop: true,
          speed:1000,
        });

        const eventEndSwiper = new Swiper('.event-end-slider', {
          slidesPerView: 1,
          loop: true,
          speed:1000,
          thumbs: {
            swiper: eventStartSwiper,
          },
          navigation: {
            prevEl: '.swiper-button-prev3',
            nextEl: '.swiper-button-next3',
          },
        });

        $(document).ready(function() {
          $('#filter-btn').click(function() {
            $('body').toggleClass('filterpopup-open');
          });
        
          $('.popup-close').click(function() {
            $('body').removeClass('filterpopup-open');
          });
        });
    })
}) (jQuery);    