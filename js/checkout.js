function renderCheckout(){
  const bag = getBag();
  const area = document.getElementById("checkoutItems");
  const subtotal = bag.reduce((sum,item)=>sum + item.price * item.qty,0);

  if(!bag.length){
    area.innerHTML = `<p class="product-meta">Your bag is empty. Visit the collection to add jewellery.</p>`;
  } else {
    area.innerHTML = bag.map(item => `
      <div class="checkout-product">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <strong>${item.name}</strong>
          <p class="product-meta">${item.colour} · ${item.size}</p>
        </div>
        <strong>${formatMoney(item.price)}</strong>
      </div>
    `).join("");
  }

  document.getElementById("checkoutSubtotal").textContent = formatMoney(subtotal);
  document.getElementById("checkoutTotal").textContent = formatMoney(subtotal);
}

document.addEventListener("DOMContentLoaded", () => {
  renderCheckout();
  document.getElementById("checkoutForm").addEventListener("submit", e => {
    e.preventDefault();
    document.getElementById("successMessage").style.display = "block";
    localStorage.removeItem("solaraBag");
    renderBag();
    renderCheckout();
  });
});
