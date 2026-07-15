const PIXEL_COUNT = 9;
const MIN_SIZE = 2;
const MAX_SIZE = 5;
const MAX_SPEED = 0.55;
const MAX_ACCELERATION = 0.018;
const DIRECTION_CHANGE_CHANCE = 0.018;

const randomBetween = (min, max) => min + Math.random() * (max - min);
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const createPixel = (container) => {
    const element = document.createElement('span');
    const size = Math.round(randomBetween(MIN_SIZE, MAX_SIZE));

    element.className = 'pixel-field__pixel';
    element.style.setProperty('--pixel-size', `${size}px`);
    element.style.setProperty('--pixel-opacity', randomBetween(0.35, 0.72).toFixed(2));
    container.append(element);

    return {
        element,
        x: randomBetween(0, window.innerWidth),
        y: randomBetween(0, window.innerHeight),
        speedX: randomBetween(-MAX_SPEED, MAX_SPEED),
        speedY: randomBetween(-MAX_SPEED, MAX_SPEED),
        accelerationX: randomBetween(-MAX_ACCELERATION, MAX_ACCELERATION),
        accelerationY: randomBetween(-MAX_ACCELERATION, MAX_ACCELERATION),
    };
};

const nudgePixel = (pixel) => {
    if (Math.random() > DIRECTION_CHANGE_CHANCE) {
        return;
    }

    pixel.accelerationX = randomBetween(-MAX_ACCELERATION, MAX_ACCELERATION);
    pixel.accelerationY = randomBetween(-MAX_ACCELERATION, MAX_ACCELERATION);
};

const movePixel = (pixel) => {
    nudgePixel(pixel);

    pixel.speedX = clamp(pixel.speedX + pixel.accelerationX, -MAX_SPEED, MAX_SPEED);
    pixel.speedY = clamp(pixel.speedY + pixel.accelerationY, -MAX_SPEED, MAX_SPEED);
    pixel.x += pixel.speedX;
    pixel.y += pixel.speedY;

    if (pixel.x < -8) pixel.x = window.innerWidth + 8;
    if (pixel.x > window.innerWidth + 8) pixel.x = -8;
    if (pixel.y < -8) pixel.y = window.innerHeight + 8;
    if (pixel.y > window.innerHeight + 8) pixel.y = -8;

    pixel.element.style.transform = `translate3d(${pixel.x}px, ${pixel.y}px, 0)`;
};

export const initPixelField = () => {
    const container = document.querySelector('.pixel-field');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!container || prefersReducedMotion.matches) {
        container?.remove();
        return;
    }

    const pixels = Array.from({ length: PIXEL_COUNT }, () => createPixel(container));
    let frameId = null;
    let isDestroyed = false;

    const tick = () => {
        frameId = null;

        if (isDestroyed || document.hidden || prefersReducedMotion.matches) {
            return;
        }

        pixels.forEach(movePixel);
        frameId = window.requestAnimationFrame(tick);
    };

    const start = () => {
        if (frameId === null && !isDestroyed && !document.hidden && !prefersReducedMotion.matches) {
            frameId = window.requestAnimationFrame(tick);
        }
    };

    const stop = () => {
        if (frameId !== null) {
            window.cancelAnimationFrame(frameId);
            frameId = null;
        }
    };

    const handleVisibilityChange = () => {
        if (document.hidden) {
            stop();
            return;
        }

        start();
    };

    const handleMotionPreferenceChange = (event) => {
        if (event.matches) {
            isDestroyed = true;
            stop();
            document.removeEventListener('visibilitychange', handleVisibilityChange);
            prefersReducedMotion.removeEventListener('change', handleMotionPreferenceChange);
            container.remove();
            return;
        }

        start();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    prefersReducedMotion.addEventListener('change', handleMotionPreferenceChange);
    start();
};
