document.addEventListener("DOMContentLoaded", () => {
    const sportsItems = document.querySelectorAll(".sports-item");

    sportsItems.forEach(item => {
        const video = item.querySelector("video");

        if (!video) return;

        item.addEventListener("mouseenter", () => {
            video.currentTime = 0; // optional: restart on hover
            video.play().catch(() => { });
        });

        item.addEventListener("mouseleave", () => {
            video.pause();
            video.currentTime = 0; // optional: reset when leaving
        });

        item.addEventListener("touchstart", () => {
            if (video.paused) {
                video.play().catch(() => { });
            } else {
                video.pause();
            }
        });
    });
});