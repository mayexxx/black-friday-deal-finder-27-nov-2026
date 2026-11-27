import { dealsPart1 } from './data-part1.js';
import { dealsPart2 } from './data-part2.js';
import { renderList, renderDetail } from './views.js';

const deals = [...dealsPart1, ...dealsPart2];
const app = document.querySelector('#app');

function route() {
  const match = location.hash.match(/^#\/deal\/(.+)$/);
  if (match) {
    const deal = deals.find(item => item.id === decodeURIComponent(match[1]));
    renderDetail(app, deal);
  } else {
    renderList(app, deals);
  }
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
