import { dealsPart1 } from "./data-part1.js";
import { dealsPart2 } from "./data-part2.js";
import { list, deal, missing, rows } from "./views.js";
const deals = [...dealsPart1, ...dealsPart2];
const state = { query: "", filters: {category: "", store: "", discount: ""}, sort: "discount" };
const app = document.getElementById("app");
function render() {
  window.__shotReady = false;
  const route = location.hash.slice(1) || "/";
  if (route === "/") {
    app.innerHTML = list(deals, state);
    const refresh = () => { document.getElementById("results").innerHTML = rows(deals, state.query, state.filters, state.sort); };
    document.getElementById("search").addEventListener("input", e => { state.query = e.target.value; refresh(); });
    for (const key of ["category", "store", "discount"]) document.getElementById(key).addEventListener("change", e => { state.filters[key] = e.target.value; refresh(); });
    document.getElementById("sort").addEventListener("change", e => { state.sort = e.target.value; refresh(); });
  } else {
    let id = ""; try { id = decodeURIComponent(route.startsWith("/deal/") ? route.slice(6) : ""); } catch {}
    const found = deals.find(d => d.id === id);
    app.innerHTML = found ? deal(found) : missing();
  }
  requestAnimationFrame(() => { window.__shotReady = true; });
}
window.addEventListener("hashchange", render);
render();
