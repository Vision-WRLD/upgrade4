const formatMoney = value => `$${Number(value).toLocaleString()}`;

function getBag(){
  return JSON.parse(localStorage.getItem("solaraBag") || "[]");
}
function saveBag(bag){
  localStorage.setItem("solaraBag", JSON.stringify(bag));
  renderBag();
}
function addToBag(product, options = {}){
  const bag = getBag();
  const item = {
    key: `${product.id}-${Date.now()}`,
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.images[0],
    colour: options.colour || product.colours[0],
    size: options.size || product.sizes[0],
    qty: 1
  };
  bag.push(item);
  saveBag(bag);
  openBag();
}
function removeFromBag(key){
  saveBag(getBag().filter(item => item.key !== key));
}
function renderBag(){
  const bag = getBag();
  document.querySelectorAll(".bag-count").forEach(el => el.textContent = bag.length);
  document.querySelectorAll(".bag-items").forEach(container => {
    if(!bag.length){
      container.innerHTML = `<p class="product-meta">Your bag is empty.</p>`;
      return;
    }
    container.innerHTML = bag.map(item => `
      <div class="bag-item">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <strong>${item.name}</strong>
          <p class="product-meta">${item.colour} · ${item.size}</p>
          <p>${formatMoney(item.price)}</p>
        </div>
        <button class="remove-item" type="button" onclick="removeFromBag('${item.key}')">Remove</button>
      </div>
    `).join("");
  });
  const total = bag.reduce((sum,item)=>sum + item.price * item.qty,0);
  document.querySelectorAll(".bag-total").forEach(el => el.textContent = formatMoney(total));
}
function openBag(){
  const drawer = document.querySelector(".bag-drawer");
  if(drawer){drawer.classList.add("open");drawer.setAttribute("aria-hidden","false");}
}
function closeBag(){
  const drawer = document.querySelector(".bag-drawer");
  if(drawer){drawer.classList.remove("open");drawer.setAttribute("aria-hidden","true");}
}

document.addEventListener("DOMContentLoaded", () => {
  // diamond rain
  const rain = document.querySelector(".diamond-rain");
  if(rain){
    for(let i=0;i<42;i++){
      const d = document.createElement("span");
      d.style.left = Math.random()*100 + "vw";
      d.style.animationDuration = (9 + Math.random()*13) + "s";
      d.style.animationDelay = (-Math.random()*12) + "s";
      d.style.opacity = (.13 + Math.random()*.32).toFixed(2);
      d.style.width = d.style.height = (4 + Math.random()*7) + "px";
      rain.appendChild(d);
    }
  }

  document.querySelectorAll(".bag-button").forEach(btn => btn.addEventListener("click", openBag));
  document.querySelectorAll(".close-bag").forEach(btn => btn.addEventListener("click", closeBag));

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if(menuToggle && nav){
    menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, {threshold:.12});
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  renderBag();
});
