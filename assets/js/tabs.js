import { tabData } from './config.js';

export function initTabs() {
  const tabs = document.querySelectorAll('.tab');
  const tabImg = document.getElementById('tab-img');
  const tabText = document.getElementById('tab-text');
  
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      const data = tabData[tab.dataset.tab];
      tabImg.src = data.img;
      tabText.innerHTML = `<h3>${data.title}</h3><p>${data.desc}</p>`;
    });
  });
}
