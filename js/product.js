let selectedProduct;
let selectedColour;
let selectedSize;
let currentImage = 0;

function getProductFromURL(){
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || PRODUCTS[0].id;
  return PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
}

function setMainImage(index){
  currentImage = index;
  const img = document.getElementById("mainProductImage");
  img.src = selectedProduct.images[index];
  document.querySelectorAll(".thumb-row button").forEach((b,i)=>b.classList.toggle("active", i===index));
}

function renderProduct(){
  selectedProduct = getProductFromURL();
  selectedColour = selectedProduct.colours[0];
  selectedSize = selectedProduct.sizes[0];

  document.title = `${selectedProduct.name} | SolaraJewelly`;
  document.getElementById("productCategory").textContent = selectedProduct.category;
  document.getElementById("productName").textContent = selectedProduct.name;
  document.getElementById("productPrice").textContent = formatMoney(selectedProduct.price);
  document.querySelector(".productDescription").textContent = selectedProduct.description;

  document.getElementById("thumbRow").innerHTML = selectedProduct.images.map((src,i)=>`
    <button type="button" onclick="setMainImage(${i})"><img src="${src}" alt="${selectedProduct.name} view ${i+1}"></button>
  `).join("");

  document.getElementById("colourOptions").innerHTML = selectedProduct.colours.map(colour=>`
    <button type="button" class="swatch ${colour === selectedColour ? "active" : ""}" data-colour="${colour}">${colour}</button>
  `).join("");

  document.getElementById("sizeOptions").innerHTML = selectedProduct.sizes.map(size=>`
    <button type="button" class="size-choice ${size === selectedSize ? "active" : ""}">${size}</button>
  `).join("");

  setMainImage(0);

  document.querySelectorAll(".swatch").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedColour = btn.dataset.colour;
      document.querySelectorAll(".swatch").forEach(b=>b.classList.remove("active"));
      btn.classList.add("active");
      // visual colour change: cycle images to make the page feel responsive
      const index = selectedProduct.colours.indexOf(selectedColour) % selectedProduct.images.length;
      setMainImage(index);
    });
  });

  document.querySelectorAll(".size-choice").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedSize = btn.textContent;
      document.querySelectorAll(".size-choice").forEach(b=>b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  document.getElementById("addProductToBag").addEventListener("click", () => {
    addToBag(selectedProduct, {colour:selectedColour, size:selectedSize});
  });

  const zoomWrap = document.getElementById("zoomWrap");
  const mainImage = document.getElementById("mainProductImage");
  zoomWrap.addEventListener("mousemove", e => {
    const rect = zoomWrap.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    mainImage.style.transformOrigin = `${x}% ${y}%`;
    mainImage.style.transform = "scale(1.85)";
  });
  zoomWrap.addEventListener("mouseleave", () => {
    mainImage.style.transformOrigin = "center";
    mainImage.style.transform = "scale(1)";
  });
}

document.addEventListener("DOMContentLoaded", renderProduct);
