// =====================
// Variables globales
// =====================
const imageInput = document.getElementById("imageInput");
const titleInput = document.getElementById("titleInput");
const priceInput = document.getElementById("priceInput");
const addImageBtn = document.getElementById("addImageBtn");
const galeria = document.getElementById("galeria");

let carrito = []; // aquí guardamos los productos

// =====================
// Agregar nueva tarjeta
// =====================
addImageBtn.addEventListener("click", () => {
  const imageUrl = imageInput.value.trim();
  const title = titleInput.value.trim();
  const price = priceInput.value.trim();

  if (imageUrl !== "" && title !== "" && price !== "") {
    const col = document.createElement("div");
    col.classList.add("col-sm-6", "col-md-4");

    col.innerHTML = 
    col.innerHTML = 
      <div class="card product-card h-100 border border-secondary">
        <img src="${imageUrl}" class="card-img-top" alt="${title}" />
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${title}</h5>
          <p class="card-text">Precio: <strong class="precio">${price}</strong></p>
          <div class="mt-auto d-flex gap-2 pt-2">
            <button type="button" class="btn btn-success select-btn">Agregar</button>
            <button type="button" class="btn btn-outline-secondary deselect-btn">Retirar</button>
          </div>
        </div>
      </div>;
    galeria.appendChild(col);

    // conectar botones de la tarjeta nueva
    col.querySelector(".select-btn").addEventListener("click", () => {
      addToCart(title, price, imageUrl);
    });

    col.querySelector(".deselect-btn").addEventListener("click", () => {
      removeFromCart(title);
    });

    // limpiar inputs
    imageInput.value = "";
    titleInput.value = "";
    priceInput.value = "";
  } else {
    alert("Por favor completa todos los campos.");
  }
});

// =====================
// Funciones del carrito
// =====================
function addToCart(title, price, imageUrl) {
  if (!carrito.some(item => item.title === title)) {
    const product = { title, price, imageUrl };
    carrito.push(product);
    renderCart();
  }
}

function removeFromCart(title) {
  carrito = carrito.filter(item => item.title !== title);
  renderCart();
}

function renderCart() {
  cartList.innerHTML = "";
  carrito.forEach(item => {
    const li = document.createElement("li");
    li.classList.add("list-group-item", "d-flex", "justify-content-between", "align-items-center");
    li.innerHTML = 
      <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
        <div>
          <strong>${item.title}</strong><br />
          <small>${item.price}</small>
        </div>
        <button class="btn btn-sm btn-danger">X</button>
      </div>;
    li.querySelector("button").addEventListener("click", () => {
      removeFromCart(item.title);
    });
    cartList.appendChild(li);
  });
  cartCount.textContent = carrito.length;
}

// =====================
// Conectar productos existentes
// =====================
document.querySelectorAll(".product-card").forEach(card => {
  const title = card.querySelector(".card-title").textContent;
  const price = card.querySelector(".precio").textContent;
  const imageUrl = card.querySelector("img").src;

  card.querySelector(".select-btn").addEventListener("click", () => {
    addToCart(title, price, imageUrl);
  });

  card.querySelector(".deselect-btn").addEventListener("click", () => {
    removeFromCart(title);
  });
});
const cartList = document.getElementById("cartList");
const cartCount = document.getElementById("cartCount");
const payBtn = document.getElementById("payBtn");

let cart = [];
function addToCart(product) {
  cart.push(product);
  renderCart();
}

// Renderizar carrito
function renderCart() {
  cartList.innerHTML = "";
  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.innerHTML = `
      ${item}
      <button class="btn btn-sm btn-danger" onclick="removeFromCart(${index})">❌</button>
    `;
    cartList.appendChild(li);
  });

  cartCount.textContent = cart.length;
  payBtn.disabled = cart.length === 0;
}

// Quitar producto del carrito
function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}

// Pagar
payBtn.addEventListener("click", () => {
  if (cart.length === 0) return;
  alert("✅ Gracias por tu compra 🎉");
  cart = [];
  renderCart();
});

// ⚡ Ejemplo: productos de prueba
addToCart("Reloj Casio");
addToCart("Tenis con flores");