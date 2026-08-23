// Banner Video Replace
{
    document.addEventListener("DOMContentLoaded", function () {

        const bannerSection = document.querySelector(".banner-holder");

        if (bannerSection) {

            const video = bannerSection.querySelector("video");
            const source = video ? video.querySelector("source") : null;

            if (video && source) {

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
            }
        }

    });
}


// Loader Video Replace
{
    document.addEventListener("DOMContentLoaded", function () {

        const loaderSection = document.querySelector(".page-loader");

        if (loaderSection) {

            const video = loaderSection.querySelector("video");
            const source = video ? video.querySelector("source") : null;

            if (video && source) {

                const webVideo = video.dataset.webVideo;
                const mobileVideo = video.dataset.mobileVideo;

                const setLoaderVideo = () => {
                    const isMobile = window.innerWidth < 768;
                    const newSrc = isMobile ? mobileVideo : webVideo;

                    if (source.getAttribute("src") !== newSrc) {
                        source.setAttribute("src", newSrc);
                        video.load();
                    }
                };

                setLoaderVideo();
            }
        }

    });
}