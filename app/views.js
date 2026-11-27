const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const money = value => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
const discount = deal => Math.round((1 - deal.price / deal.was) * 100);
const verdict = deal => {
  const percent = discount(deal);
  return percent >= 50 ? 'Standout - true low' : percent >= 35 ? 'Strong deal' : percent >= 25 ? 'Solid deal' : 'Modest - check history';
};
const options = (values, all) => `<option value="">${all}</option>${values.map(value => `<option value="${escapeHTML(value)}">${escapeHTML(value)}</option>`).join('')}`;

export function renderList(root, deals) {
  const categories = [...new Set(deals.map(deal => deal.category))].sort();
  const stores = [...new Set(deals.map(deal => deal.store))].sort();
  root.innerHTML = `<div class="page">
    <section class="hero"><div><p class="eyebrow">The Friday edit / 2026</p><h1>Good deals.<br><em>Less digging.</em></h1><p class="intro">Find your next worthwhile buy in our collection of ${deals.length} Black Friday offers.</p></div><div class="seal"><strong>${deals.length}</strong><span>Deals<br>to explore</span></div></section>
    <section class="finder" aria-labelledby="finder-title"><div class="section-heading"><div><p class="eyebrow">The deal finder</p><h2 id="finder-title">Make the list yours.</h2></div><p class="aside">Search, filter, compare.</p></div>
      <div class="filters"><label class="search">Search<input id="search" type="search" placeholder="Product, store or category"></label><label>Category<select id="category">${options(categories, 'All categories')}</select></label><label>Store<select id="store">${options(stores, 'All stores')}</select></label><label>Minimum discount<select id="minimum"><option value="0">Any discount</option><option value="25">25% or more</option><option value="35">35% or more</option><option value="50">50% or more</option></select></label><label>Sort by<select id="sort"><option value="discount">Biggest discount</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="title">Name: A to Z</option></select></label></div>
    </section><section class="deals-section"><div class="section-heading list-heading"><h2>The deals</h2><p class="aside">Prices in USD</p></div><div id="deals" aria-live="polite"></div></section>
    <footer>Deal Hound <span>✳</span> <small>THE FRIDAY EDIT / 2026</small></footer></div>`;
  const controls = ['search', 'category', 'store', 'minimum', 'sort'].map(id => root.querySelector(`#${id}`));
  const update = () => {
    const [search, category, store, minimum, sort] = controls.map(control => control.value);
    const query = search.trim().toLowerCase();
    const filtered = deals.filter(deal => (!query || `${deal.title} ${deal.store} ${deal.category}`.toLowerCase().includes(query)) && (!category || deal.category === category) && (!store || deal.store === store) && discount(deal) >= Number(minimum));
    filtered.sort((a, b) => sort === 'price-low' ? a.price - b.price : sort === 'price-high' ? b.price - a.price : sort === 'title' ? a.title.localeCompare(b.title) : discount(b) - discount(a));
    root.querySelector('#deals').innerHTML = filtered.length ? filtered.map(deal => `<a class="deal-row" href="#/deal/${encodeURIComponent(deal.id)}"><div class="deal-copy"><p class="eyebrow">${escapeHTML(deal.category)} / ${escapeHTML(deal.store)}</p><h3>${escapeHTML(deal.title)}</h3><span class="verdict">${verdict(deal)}</span></div><div class="row-price"><strong>${money(deal.price)}</strong><span>Was <s>${money(deal.was)}</s></span><b>${discount(deal)}% off · Save ${money(deal.was - deal.price)}</b></div><span class="arrow" aria-hidden="true">↗</span></a>`).join('') : '<p class="empty">No deals match your filters. Try widening your search.</p>';
  };
  controls.forEach(control => control.addEventListener(control.tagName === 'INPUT' ? 'input' : 'change', update));
  update();
}

export function renderDetail(root, deal) {
  if (!deal) {
    root.innerHTML = '<div class="page detail-page"><a class="back" href="#/">← All deals</a><h1>Deal not found.</h1></div>';
    return;
  }
  const checked = new Date(deal.checked).toISOString().replace('T', ' ').replace('.000Z', ' UTC');
  root.innerHTML = `<div class="page detail-page"><a class="back" href="#/">← All deals</a><article class="detail-card"><p class="eyebrow">${escapeHTML(deal.category)} / ${escapeHTML(deal.store)}</p><h1>${escapeHTML(deal.title)}</h1><span class="verdict">${verdict(deal)}</span><div class="detail-price"><strong>${money(deal.price)}</strong><span>Was <s>${money(deal.was)}</s></span><b>${discount(deal)}% off · Save ${money(deal.was - deal.price)}</b></div>${deal.note ? `<p class="note">${escapeHTML(deal.note)}</p>` : ''}<a class="visit" href="${escapeHTML(deal.url)}" target="_blank" rel="noopener noreferrer">Visit ${escapeHTML(deal.store)} ↗</a><div class="metadata"><p>Checked <strong>${escapeHTML(checked)}</strong></p><p>Source <strong>${escapeHTML(deal.source)}</strong></p></div></article></div>`;
}
