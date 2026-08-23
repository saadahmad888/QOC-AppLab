(function($) {
    $(function () {
        var $affectedElements = $("p, li a, button, h1, h2, h3, h4, h5, h6");
    
        $affectedElements.each(function () {
            var $this = $(this);
            $this.data("orig-size", $this.css("font-size"));
        });
    
        var countI = 1;
        $(".increasetext").click(function (i) {
            $(".decreasetext").removeClass('disabled');
            if (countI++ == 3) {
                countI = 1;
                $(this).addClass('disabled');
            }
            changeFontSize(1);
        })
    
        var countD = 1;
        $(".decreasetext").click(function () {
            changeFontSize(-1);
            $(".increasetext").removeClass('disabled');
            if (countD++ == 3) {
                countD = 1;
                $(this).addClass('disabled');
            }
        })
    
        $(".resettext").click(function () {
            $(".increasetext, .decreasetext").removeClass('disabled');
            $affectedElements.each(function () {
                var $this = $(this);
                $(this).parents('.nav-item').siblings().find('.nav-link').removeClass('disabled');
                $this.css("font-size", $this.data("orig-size"));
            });
        })
    
        function changeFontSize(direction) {
            $affectedElements.each(function () {
                var $this = $(this);
                $this.css("font-size", parseInt($this.css("font-size")) + direction);
            });
        }

        // Apply saved contrast mode on page load
        var contrast = localStorage.getItem("contrast");

        if (contrast === 'highcontrast') {
            $('body').addClass('highcontrast');
            $('.contrast').addClass('active');
        }

        // Toggle on click
        $('.contrast').on('click', function (e) {
            e.preventDefault();

            $('body').toggleClass('highcontrast');
            $(this).toggleClass('active');

            // Save state
            if ($('body').hasClass('highcontrast')) {
                localStorage.setItem("contrast", 'highcontrast');
            } else {
                localStorage.removeItem("contrast");
            }
        });
    })

}) (jQuery);