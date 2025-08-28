import { initHeroSlider } from './heroSlider.js';
import { initTabs } from './tabs.js';
import { initTypingEffect } from './typingEffect.js';
import { initVideo } from './videoHandler.js';

// Initialize all features
document.addEventListener('DOMContentLoaded', () => {
  initVideo(); // Khởi tạo video trước
  initHeroSlider();
  initTabs();
  initTypingEffect();
});
