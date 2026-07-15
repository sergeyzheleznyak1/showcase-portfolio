const FADE_LEAD = 160;
const OPACITY_PROPERTY = '--hero-opacity';

const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max);
const smoothstep = (value) => value * value * (3 - 2 * value);

export const initHeroFade = () => {
    const hero = document.querySelector('.hero');
    const featuredWork = document.querySelector('.featured-work');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!hero || !featuredWork) {
        return;
    }

    let isUpdateScheduled = false;

    const update = () => {
        isUpdateScheduled = false;

        if (prefersReducedMotion.matches) {
            hero.style.removeProperty(OPACITY_PROPERTY);
            return;
        }

        const heroRect = hero.getBoundingClientRect();
        const featuredWorkRect = featuredWork.getBoundingClientRect();
        const fadeDistance = Math.max(heroRect.height + FADE_LEAD, 1);
        const progress = clamp((heroRect.bottom + FADE_LEAD - featuredWorkRect.top) / fadeDistance);
        const opacity = 1 - smoothstep(progress);

        hero.style.setProperty(OPACITY_PROPERTY, opacity.toFixed(3));
    };

    const scheduleUpdate = () => {
        if (!isUpdateScheduled) {
            isUpdateScheduled = true;
            window.requestAnimationFrame(update);
        }
    };

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    prefersReducedMotion.addEventListener('change', scheduleUpdate);

    scheduleUpdate();
};
