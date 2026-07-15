const FAKE_PROGRESS = 0.82;
const FAKE_DURATION = 820;
const READY_DELAY = 220;
const EXIT_DURATION = 360;
const PROGRESS_PROPERTY = '--loader-progress';

const delay = (duration) => new Promise((resolve) => {
    window.setTimeout(resolve, duration);
});

const waitForPageLoad = () => {
    if (document.readyState === 'complete') {
        return Promise.resolve();
    }

    return new Promise((resolve) => {
        window.addEventListener('load', resolve, { once: true });
    });
};

const waitForFonts = () => {
    if (!document.fonts?.ready) {
        return Promise.resolve();
    }

    return document.fonts.ready;
};

const waitForImages = () => {
    const images = [...document.images];

    return Promise.allSettled(images.map((image) => {
        if (image.complete && image.naturalWidth > 0) {
            return Promise.resolve();
        }

        if (image.decode) {
            return image.decode();
        }

        return new Promise((resolve) => {
            image.addEventListener('load', resolve, { once: true });
            image.addEventListener('error', resolve, { once: true });
        });
    }));
};

const waitForAssets = () => Promise.allSettled([
    waitForPageLoad(),
    waitForFonts(),
    waitForImages(),
]);

const animateFakeProgress = (loader) => new Promise((resolve) => {
    const startedAt = performance.now();

    const tick = (time) => {
        const progress = Math.min((time - startedAt) / FAKE_DURATION, 1);
        const easedProgress = 1 - (1 - progress) ** 3;
        const value = 0.08 + (FAKE_PROGRESS - 0.08) * easedProgress;

        loader.style.setProperty(PROGRESS_PROPERTY, value.toFixed(3));

        if (progress < 1) {
            window.requestAnimationFrame(tick);
            return;
        }

        resolve();
    };

    window.requestAnimationFrame(tick);
});

export const initSiteLoader = async () => {
    const loader = document.querySelector('.site-loader');

    if (!loader) {
        document.body.classList.remove('is-loading');
        return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    await Promise.all([
        prefersReducedMotion ? Promise.resolve() : animateFakeProgress(loader),
        waitForAssets(),
    ]);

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
