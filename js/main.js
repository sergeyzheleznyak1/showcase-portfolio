import { initHeroFade } from './modules/hero-fade.js';
import { initFeaturedWorkSlider } from './modules/projects-slider.js';
import { initSiteLoader } from './modules/site-loader.js';

initSiteLoader();
initHeroFade();

if (window.Swiper) {
    initFeaturedWorkSlider(window.Swiper);
}
