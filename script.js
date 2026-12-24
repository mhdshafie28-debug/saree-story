// ---------- Product data ----------
const products = [
  { id: 1, name: "Book Cover", price: 650, image: "book.svg",
    description: "Fabric cover that protects your textbooks and diaries." },
  { id: 2, name: "Saree Gift Box", price: 450, image: "wrap.svg",
    description: "Fabric-covered box you can reuse instead of gift paper." },
  { id: 3, name: "Zip Pouch", price: 800, image: "pouch.svg",
    description: "Handy pouch for pens, coins or cosmetics." },
  { id: 4, name: "Tote Bag", price: 1800, image: "tote.svg",
    description: "Strong lined bag for shopping or class." }
];

// The cart stores items like { id: 1, quantity: 2 }
let cart = [];

// ---------- Show products ----------
function showProducts() {
  const list = document.getElementById("product-list");
  products.forEach(function (p) {
    list.innerHTML += `
      <article class="card">
        <img src="${p.image.replace('.svg', '.jpg')}" alt="${p.name}"
             onerror="this.onerror=null; this.src='${p.image}'">
        <div class="card-body">
          <h3>${p.name}</h3>
          <p>${p.description}</p>
          <p class="price">Rs. ${p.price}</p>
          <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </article>`;
  });
}

// ---------- Cart actions ----------
function addToCart(id) {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.quantity++;
  } else {
    cart.push({ id: id, quantity: 1 });
  }
  document.getElementById("order-message").textContent = "";
  showCart();
  showToast(products.find(p => p.id === id).name + " added to cart!");
}

// ---------- Small pop-up message ----------
let toastTimer;
function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2000);
}

function changeQuantity(id, value) {
  const item = cart.find(i => i.id === id);
  const quantity = parseInt(value, 10);
  item.quantity = quantity >= 1 ? quantity : 1; // never below 1
  showCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  showCart();
}

// ---------- Show cart and total ----------
function showCart() {
  const box = document.getElementById("cart-items");
  let total = 0;
  let count = 0;
  box.innerHTML = cart.length === 0 ? "<p>Your cart is empty.</p>" : "";

  cart.forEach(function (item) {
    const p = products.find(product => product.id === item.id);
    const subtotal = p.price * item.quantity;
    total += subtotal;
    count += item.quantity;

    box.innerHTML += `
      <div class="cart-row">
        <strong>${p.name}</strong>
        <label>Qty <input type="number" min="1" value="${item.quantity}"
               onchange="changeQuantity(${p.id}, this.value)"></label>
        <span>Rs. ${subtotal}</span>
        <button class="remove" onclick="removeFromCart(${p.id})">Remove</button>
      </div>`;
  });

  document.getElementById("cart-total").textContent = total;
  document.getElementById("cart-count").textContent = count;
}

// ---------- Form validation ----------
// Shows an error under a field and returns true if the field is valid
function check(fieldId, isValid, errorText) {
  const value = document.getElementById(fieldId).value.trim();
  const ok = isValid(value);
  document.getElementById(fieldId + "-error").textContent = ok ? "" : errorText;
  return ok;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

document.getElementById("order-form").addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page reloading
  const message = document.getElementById("order-message");
  message.textContent = "";

  const results = [
    check("name", v => v.length >= 3, "Enter your full name."),
    check("email", v => emailPattern.test(v), "Enter a valid email."),
    check("phone", v => /^\d{10}$/.test(v), "Enter a 10-digit phone number."),
    check("address", v => v.length >= 10, "Enter your full address.")
  ];

  if (cart.length === 0) {
    message.textContent = "Please add a product to your cart first.";
  } else if (results.every(Boolean)) {
    const total = document.getElementById("cart-total").textContent;
    message.textContent = "Thank you! Your order of Rs. " + total + " has been placed.";
    cart = [];
    showCart();
    this.reset();
  }
});

document.getElementById("contact-form").addEventListener("submit", function (event) {
  event.preventDefault();
  const message = document.getElementById("contact-message");
  message.textContent = "";

  const results = [
    check("c-name", v => v.length >= 3, "Enter your name."),
    check("c-email", v => emailPattern.test(v), "Enter a valid email."),
    check("c-message", v => v.length >= 10, "Write at least 10 characters.")
  ];

  if (results.every(Boolean)) {
    message.textContent = "Thanks! Your message has been received.";
    this.reset();
  }
});

// ---------- Start ----------
showProducts();
showCart();

// ---------- Highlight the current navigation link ----------
function highlightLink() {
  let current = "home";
  document.querySelectorAll("section").forEach(function (section) {
    if (section.getBoundingClientRect().top <= 150) {
      current = section.id;
    }
  });
  // At the very bottom of the page, highlight the last link
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
    current = "contact";
  }
  document.querySelectorAll("nav a").forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}

window.addEventListener("scroll", highlightLink);
highlightLink();

// ---------- Fade boxes in while scrolling ----------
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
});
document.querySelectorAll("section:not(.hero)").forEach(function (section) {
  section.classList.add("reveal");
  observer.observe(section);
});
