import { initHeroFade } from './modules/hero-fade.js';
import { initFeaturedWorkSlider } from './modules/projects-slider.js';
import { initSiteLoader } from './modules/site-loader.js';

initSiteLoader();

const supportsScrollTimeline = typeof CSS !== 'undefined'
    && typeof CSS.supports === 'function'
    && CSS.supports('animation-timeline: scroll()');

if (!supportsScrollTimeline) {
    initHeroFade();
}

if (window.Swiper) {
    initFeaturedWorkSlider(window.Swiper);
}
