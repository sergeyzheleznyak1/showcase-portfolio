const SWIPER_SRC = 'js/libs/swiper-bundle.min.js?v=12';
let swiperLoadPromise;

const loadSwiper = () => {
    if (window.Swiper) {
        return Promise.resolve(window.Swiper);
    }

    if (swiperLoadPromise) {
        return swiperLoadPromise;
    }

    swiperLoadPromise = new Promise((resolve, reject) => {
        const script = document.createElement('script');

        script.src = SWIPER_SRC;
        script.async = true;
        script.onload = () => {
            if (window.Swiper) {
                resolve(window.Swiper);
                return;
            }

            reject(new Error('Swiper loaded without exposing window.Swiper'));
        };
        script.onerror = () => reject(new Error('Failed to load Swiper'));

        document.head.append(script);
    });

    return swiperLoadPromise;
};

const initSwiper = (featuredWork, Swiper) => {
    featuredWork.classList.add('featured-work--ready');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    new Swiper(featuredWork, {
        slidesPerView: 'auto',
        centeredSlides: true,
        rewind: false,
        watchOverflow: true,
        spaceBetween: 0,
        roundLengths: true,
        speed: prefersReducedMotion ? 0 : 420,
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
            bulletClass: 'featured-work__pagination-button',
            bulletActiveClass: 'featured-work__pagination-button--active',
            renderBullet: (index, className) => (
                `<button class="${className}" type="button" aria-label="Show project ${index + 1}"></button>`
            ),
        },
        keyboard: {
            enabled: true,
            onlyInViewport: true,
        },
        mousewheel: {
            enabled: true,
            forceToAxis: true,
            releaseOnEdges: false,
        },
    });
};

export const initFeaturedWorkSlider = () => {
    const featuredWork = document.querySelector('.featured-work');

    if (!featuredWork) {
        return;
    }

    const setup = () => {
        loadSwiper()
            .then((Swiper) => initSwiper(featuredWork, Swiper))
            .catch(() => {
                featuredWork.classList.remove('featured-work--ready');
            });
    };

    if (!('IntersectionObserver' in window)) {
        setup();
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) {
            return;
        }

        observer.disconnect();
        setup();
    }, {
        rootMargin: '600px 0px',
    });

    observer.observe(featuredWork);
};
