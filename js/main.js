import { initHeroFade } from './modules/hero-fade.js';
import { initPixelField } from './modules/pixel-field.js';
import { initFeaturedWorkSlider } from './modules/projects-slider.js';
import { initSiteLoader } from './modules/site-loader.js';

initSiteLoader();
initPixelField();
initHeroFade();

if (window.Swiper) {
    initFeaturedWorkSlider(window.Swiper);
}
