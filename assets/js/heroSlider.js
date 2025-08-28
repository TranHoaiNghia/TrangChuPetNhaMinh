import config from './config.js';

export function initHeroSlider() {
  const screens = document.querySelectorAll('.screen');
  let index = 0;
  
  setInterval(() => {
    screens[index].classList.remove('active');
    index = (index + 1) % screens.length;
    screens[index].classList.add('active');
  }, config.slideInterval);
}
