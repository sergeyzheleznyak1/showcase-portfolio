import { initHeroFade } from './modules/hero-fade.js';
import { initFeaturedWorkSlider } from './modules/projects-slider.js';
import { initSiteLoader } from './modules/site-loader.js';

const syncCurrentYear = () => {
    const yearElement = document.querySelector('.footer__year');

    if (!yearElement) {
        return;
    }

    const currentYear = String(new Date().getFullYear());

    yearElement.dateTime = `${currentYear}-01-01`;
    yearElement.textContent = currentYear;
};

syncCurrentYear();
initSiteLoader();

const supportsScrollTimeline = typeof CSS !== 'undefined'
    && typeof CSS.supports === 'function'
    && CSS.supports('animation-timeline: scroll()');

if (!supportsScrollTimeline) {
    initHeroFade();
}

initFeaturedWorkSlider();
