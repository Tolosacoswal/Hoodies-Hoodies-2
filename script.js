let cart = JSON.parse(localStorage.getItem('cart_v1')||'[]');

const products = [
  { id: 1, name: "Hoodie 1", price: 80000, image: "imagenes/imagen-1.jpg", sku: "HH001" },
  { id: 2, name: "Hoodie 2", price: 85000, image: "imagenes/imagen-2.jpg", sku: "HH002" },
  { id: 3, name: "Hoodie 3", price: 75000, image: "imagenes/imagen-3.jpg", sku: "HH003" }
];

function saveCart(){
  localStorage.setItem('cart_v1', JSON.stringify(cart));
}

// Renderizar productos
function renderProducts(filterText = '') {
  const productList = document.getElementById("product-list");
  productList.innerHTML = "";
  const filtered = products.filter(p => p.name.toLowerCase().includes(filterText.toLowerCase()) || p.sku.toLowerCase().includes(filterText.toLowerCase()));
  filtered.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p class="price">$${p.price.toLocaleString()}</p>
      <button class="add-btn">Agregar al carrito</button>
    `;
    card.querySelector('.add-btn').addEventListener('click', () => addToCart(p.id));
    productList.appendChild(card);
  });
}

// Agregar producto al carrito
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  saveCart();
  renderCart();
}

// Renderizar carrito
function renderCart() {
  const cartList = document.getElementById("cart-list");
  const cartTotal = document.getElementById("cart-total");
  cartList.innerHTML = "";

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - $${item.price.toLocaleString()}`;
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "❌";
    removeBtn.style.marginLeft = "10px";
    removeBtn.onclick = () => removeFromCart(index);
    li.appendChild(removeBtn);
    cartList.appendChild(li);
  });

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = `Total: $${total.toLocaleString()}`;
}

// Eliminar del carrito
function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

// Checkout simulado
document.getElementById('checkout-btn').addEventListener('click', () => {
  if(cart.length === 0) return alert('El carrito está vacío');
  // Simulación: mostrar resumen y vaciar carrito
  const total = cart.reduce((s,i)=>s+i.price,0);
  alert(`Compra simulada. Total: $${total.toLocaleString()}. Gracias por probar.`);
  cart = [];
  saveCart();
  renderCart();
});

// Buscador en tiempo real
const searchInput = document.getElementById('search-input');
searchInput.addEventListener('input', (e) => {
  renderProducts(e.target.value);
});

// Inicial
renderProducts();
renderCart();
