import { homeModuleRender } from './homeModule.js';
import { addItem, menuRender } from './menuModule.js';
import { aboutRender } from './aboutModule.js';
import koobide from './stuff/koobide.webp';
import zereahkPolo from './stuff/zereahkPolo.webp';
import ghormeSabzi from './stuff/ghormeSabzi.jpg';
import gheymeh from './stuff/gheymeh.jpg';
import './styles.css';

const homeBtn = document.getElementById('home-btn');
const menuBtn = document.getElementById('menu-btn');
const aboutBtn = document.getElementById('about-btn');

addItem('Koobide', 'Grilled ground beef and onion kebab.', 12, koobide);
addItem(
  'Zereshk Polo',
  'Saffron rice with barberries, served with chicken.',
  14,
  zereahkPolo
);
addItem(
  'Ghorme Sabzi',
  'Herb stew with kidney beans and lamb.',
  13,
  ghormeSabzi
);
addItem(
  'Gheymeh',
  'Split pea and lamb stew with crispy potato topping.',
  13,
  gheymeh
);

const navBtns = [homeBtn, menuBtn, aboutBtn];
function setActive(btn) {
  navBtns.forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
}

homeBtn.addEventListener('click', () => {
  homeModuleRender();
  setActive(homeBtn);
});
menuBtn.addEventListener('click', () => {
  menuRender();
  setActive(menuBtn);
});
aboutBtn.addEventListener('click', () => {
  aboutRender();
  setActive(aboutBtn);
});
