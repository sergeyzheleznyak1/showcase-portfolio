const FAKE_PROGRESS = 0.82;
const FAKE_DURATION = 420;
const READY_DELAY = 80;
const EXIT_DURATION = 240;

const delay = (duration) => new Promise((resolve) => {
    window.setTimeout(resolve, duration);
});

const waitForDomReady = () => {
    if (document.readyState !== 'loading') {
        return Promise.resolve();
    }

    return new Promise((resolve) => {
        document.addEventListener('DOMContentLoaded', resolve, { once: true });
    });
};

const waitForCriticalImages = () => {
    const images = [
        ...document.querySelectorAll('img[fetchpriority="high"], img:not([loading="lazy"])'),
    ];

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
    waitForDomReady(),
    waitForCriticalImages(),
]);

const animateFakeProgress = (loader) => new Promise((resolve) => {
    const progressBar = loader.querySelector('.site-loader__bar');

    if (!progressBar) {
        resolve();
        return;
    }

    const startedAt = performance.now();

    const tick = (time) => {
        const progress = Math.min((time - startedAt) / FAKE_DURATION, 1);
        const easedProgress = 1 - (1 - progress) ** 3;
        const value = 0.08 + (FAKE_PROGRESS - 0.08) * easedProgress;

        progressBar.style.transform = `scaleX(${value.toFixed(3)})`;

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
        document.body.classList.remove('site--loading');
        return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    await Promise.all([
        prefersReducedMotion ? Promise.resolve() : animateFakeProgress(loader),
        waitForAssets(),
    ]);

    loader.classList.add('site-loader--ready');
    loader.querySelector('.site-loader__bar')?.style.removeProperty('transform');

    if (!prefersReducedMotion) {
        await delay(READY_DELAY);
    }

    loader.classList.add('site-loader--hidden');

    if (!prefersReducedMotion) {
        await delay(EXIT_DURATION);
    }

    document.body.classList.remove('site--loading');
    document.body.classList.add('site--loaded');
    loader.remove();
};
