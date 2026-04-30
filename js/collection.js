let currentPage = 1;
const perPage = 6;

function readFilters(){
  return {
    category: document.getElementById("categoryFilter").value,
    colour: document.getElementById("colourFilter").value,
    price: document.getElementById("priceFilter").value,
    sort: document.getElementById("sortFilter").value
  };
}

function filterProducts(){
  const f = readFilters();
  let list = [...PRODUCTS];

  if(f.category !== "all") list = list.filter(p => p.category === f.category);
  if(f.colour !== "all") list = list.filter(p => p.colours.includes(f.colour));
  if(f.price !== "all"){
    const [min,max] = f.price.split("-").map(Number);
    list = list.filter(p => p.price >= min && p.price <= max);
  }

  if(f.sort === "low") list.sort((a,b)=>a.price-b.price);
  if(f.sort === "high") list.sort((a,b)=>b.price-a.price);
  if(f.sort === "name") list.sort((a,b)=>a.name.localeCompare(b.name));

  return list;
}

function renderProducts(){
  const grid = document.getElementById("productGrid");
  const count = document.getElementById("productCount");
  const pages = document.getElementById("pagination");
  const list = filterProducts();

  count.textContent = list.length;
  const totalPages = Math.max(1, Math.ceil(list.length / perPage));
  if(currentPage > totalPages) currentPage = totalPages;

  const visible = list.slice((currentPage-1)*perPage, currentPage*perPage);
  grid.innerHTML = visible.map(product => `
    <article class="product-card reveal visible">
      <a href="product.html?id=${product.id}" class="product-img-wrap">
        <img src="${product.images[0]}" alt="${product.name}">
      </a>
      <div class="product-info">
        <p class="product-meta">${product.category} · ${product.colours.join(", ")}</p>
        <h3>${product.name}</h3>
        <p class="product-price">${formatMoney(product.price)}</p>
        <div class="card-actions">
          <a class="small-btn" href="product.html?id=${product.id}">View</a>
          <button class="small-btn gold" type="button" onclick='addToBag(PRODUCTS.find(p=>p.id==="${product.id}"))'>Quick Add</button>
        </div>
      </div>
    </article>
  `).join("");

  pages.innerHTML = Array.from({length:totalPages}, (_,i)=>`
    <button class="page-btn ${currentPage===i+1 ? "active" : ""}" type="button" onclick="currentPage=${i+1};renderProducts();window.scrollTo({top:0,behavior:'smooth'});">${i+1}</button>
  `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  ["categoryFilter","colourFilter","priceFilter","sortFilter"].forEach(id => {
    document.getElementById(id).addEventListener("change", () => {currentPage=1;renderProducts();});
  });
  document.getElementById("clearFilters").addEventListener("click", () => {
    document.getElementById("categoryFilter").value = "all";
    document.getElementById("colourFilter").value = "all";
    document.getElementById("priceFilter").value = "all";
    document.getElementById("sortFilter").value = "featured";
    currentPage = 1;
    renderProducts();
  });
  renderProducts();
});
