
document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.stakeholders-item');
    const image = document.querySelector('.stakeholders-image-box img');

    let currentIndex = 0;
    let intervalTime = 4000;
    let autoplay;

    function setActive(index) {
        items.forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });

        // Fade image
        image.style.opacity = 0;
        setTimeout(() => {
            image.src = items[index].dataset.image;
            image.style.opacity = 1;
        }, 200);

        currentIndex = index;
    }

    function nextSlide() {
        let nextIndex = currentIndex + 1;
        if (nextIndex >= items.length) nextIndex = 0;
        setActive(nextIndex);
    }

    function startAutoplay() {
        autoplay = setInterval(nextSlide, intervalTime);
    }

    function stopAutoplay() {
        clearInterval(autoplay);
    }

    // Click handling
    items.forEach((item, index) => {
        item.addEventListener('click', () => {
            stopAutoplay();
            setActive(index);
            startAutoplay();
        });
    });

    // Init
    startAutoplay();
});

document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.js-animate');
    if (!sections.length) return;

    const observer = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    observer.unobserve(entry.target); // run once
                }
            });
        },
        {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        }
    );

    sections.forEach(section => observer.observe(section));
});

// Select the parent section
const orgSection = document.querySelector('.strategy-organizational-section.js-animate');

if (orgSection) {
    // Function to remove the temp-animated-class
    const removeAnimationClass = () => {
        const animatedGrid = orgSection.querySelector('.organizational-gird.temp-animated-class');
        if (animatedGrid) animatedGrid.classList.remove('temp-animated-class');

        const animatedItems = orgSection.querySelectorAll('.organizational-item.temp-animated-class');
        animatedItems.forEach(item => item.classList.remove('temp-animated-class'));
    };

    // Check if screen is mobile (<768px)
    if (window.innerWidth < 768) {
        // Permanently remove animation class on mobile
        removeAnimationClass();
    } else {
        // Create an Intersection Observer for desktop
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Section is in view, start 5s timer
                    setTimeout(() => {
                        removeAnimationClass();
                    }, 3000);

                    // Stop observing after first trigger
                    obs.unobserve(orgSection);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(orgSection);
    }
}