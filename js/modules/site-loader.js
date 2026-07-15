const LOADER_DURATION = 920;
const READY_DELAY = 220;
const EXIT_DURATION = 360;

const delay = (duration) => new Promise((resolve) => {
    window.setTimeout(resolve, duration);
});

export const initSiteLoader = async () => {
    const loader = document.querySelector('.site-loader');

    if (!loader) {
        document.body.classList.remove('is-loading');
        return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
        await delay(LOADER_DURATION);
    }

    loader.classList.add('site-loader--ready');

    if (!prefersReducedMotion) {
        await delay(READY_DELAY);
    }

    loader.classList.add('site-loader--hidden');
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-loaded');

    if (!prefersReducedMotion) {
        await delay(EXIT_DURATION);
    }

    loader.remove();
};
