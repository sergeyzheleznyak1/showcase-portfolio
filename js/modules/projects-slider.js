export const initFeaturedWorkSlider = (Swiper) => {
    const featuredWork = document.querySelector('.featured-work');

    if (!featuredWork) {
        return;
    }

    new Swiper(featuredWork, {
        slidesPerView: 'auto',
        centeredSlides: true,
        rewind: false,
        watchOverflow: true,
        spaceBetween: 0,
        roundLengths: true,
        speed: 700,
        threshold: 5,
        grabCursor: false,
        a11y: {
            enabled: true,
            prevSlideMessage: 'Previous featured project',
            nextSlideMessage: 'Next featured project',
            firstSlideMessage: 'This is the first featured project',
            lastSlideMessage: 'This is the last featured project',
        },
        pagination: {
            el: '.featured-work__pagination',
            clickable: true,
            bulletClass: 'featured-work__pagination-bullet',
            bulletActiveClass: 'featured-work__pagination-bullet--active',
            renderBullet: (index, className) => (
                `<button class="${className}" type="button" aria-label="Show project ${index + 1}"></button>`
            ),
        },
        keyboard: true,
        mousewheel: {
            enabled: true,
            forceToAxis: true,
            releaseOnEdges: false,
        },
        // autoplay: {
        //     delay: 4000,
        //     disableOnInteraction: true,
        //     pauseOnMouseEnter: true,
        //     waitForTransition: true,
        // },
    });

};
