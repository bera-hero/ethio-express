// ======== CART SYSTEM ========
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save cart to localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// Add product to cart
function addToCart(name, price) {
  const item = cart.find(p => p.name === name);
  if (item) {
    item.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  alert(`${name} added to cart.`);
  saveCart();
}

// Update cart modal display
function updateCartDisplay() {
  const list = document.getElementById("cartItems");
  const total = document.getElementById("cartTotal");
  list.innerHTML = "";
  let totalPrice = 0;

  if (cart.length === 0) {
    list.innerHTML = "<li>Your cart is empty.</li>";
  } else {
    cart.forEach((item, index) => {
      totalPrice += item.price * item.qty;
      const li = document.createElement("li");
      li.innerHTML = `${item.name} x${item.qty} - $${(item.price * item.qty).toFixed(2)}
      <button onclick="removeItem(${index})">X</button>`;
      list.appendChild(li);
    });
  }

  total.innerText = totalPrice.toFixed(2);
  document.getElementById("cartModal").style.display = "flex";
  saveCart();
}

// Remove item from cart
function removeItem(index) {
  cart.splice(index, 1);
  updateCartDisplay();
}

// Clear entire cart
function clearCart() {
  cart = [];
  updateCartDisplay();
}

// Update cart count in navbar
function updateCartCount() {
  const count = cart.reduce((acc, item) => acc + item.qty, 0);
  document.getElementById("cartCount").innerText = count;
}

// ======== CHECKOUT SYSTEM ========
function showCheckoutForm() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  document.getElementById("checkoutForm").style.display = "block";
}

function submitCheckout() {
  const name = document.getElementById("shipName").value.trim();
  const address = document.getElementById("shipAddress").value.trim();
  const city = document.getElementById("shipCity").value.trim();
  const zip = document.getElementById("shipZip").value.trim();
  const card = document.getElementById("cardNumber").value.trim();
  const expiry = document.getElementById("cardExpiry").value.trim();
  const cvc = document.getElementById("cardCVC").value.trim();

  if (!name || !address || !city || !zip || !card || !expiry || !cvc) {
    alert("Please fill in all fields.");
    return;
  }

  if (card.length !== 16 || isNaN(card)) {
    alert("Invalid card number.");
    return;
  }
  if (!/^\d{2}\/\d{2}$/.test(expiry)) {
    alert("Invalid expiry date format. Use MM/YY.");
    return;
  }
  if (cvc.length !== 3 || isNaN(cvc)) {
    alert("Invalid CVC.");
    return;
  }

  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  alert(`Thank you, ${name}! Your order of $${totalPrice.toFixed(2)} has been placed.`);

  cart = [];
  updateCartDisplay();
  document.getElementById("checkoutForm").style.display = "none";

  // Clear form inputs
  document.getElementById("shipName").value = "";
  document.getElementById("shipAddress").value = "";
  document.getElementById("shipCity").value = "";
  document.getElementById("shipZip").value = "";
  document.getElementById("cardNumber").value = "";
  document.getElementById("cardExpiry").value = "";
  document.getElementById("cardCVC").value = "";
}

// ======== UI CONTROL ========
const loginModal = document.getElementById("loginModal");
const registerModal = document.getElementById("registerModal");
const cartModal = document.getElementById("cartModal");

document.getElementById("loginBtn").onclick = () => loginModal.style.display = "flex";
document.getElementById("registerBtn").onclick = () => registerModal.style.display = "flex";
document.getElementById("closeLogin").onclick = () => loginModal.style.display = "none";
document.getElementById("closeRegister").onclick = () => registerModal.style.display = "none";
document.getElementById("cartBtn").onclick = () => updateCartDisplay();
document.getElementById("closeCart").onclick = () => cartModal.style.display = "none";

window.onclick = (e) => {
  if (e.target === loginModal) loginModal.style.display = "none";
  if (e.target === registerModal) registerModal.style.display = "none";
  if (e.target === cartModal) cartModal.style.display = "none";
};

// ======== SHOP NOW BUTTON ========
document.getElementById("shopNow").onclick = () => {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
};
document.getElementById("shopAudio").onclick = () => {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
};

// ======== INITIAL LOAD ========
updateCartCount();

// ======== SESSION CONTROL ========
window.addEventListener("load", () => {
  if (typeof isSessionActive === "function" && isSessionActive()) {
    document.getElementById("loginBtn").style.display = "none";
    document.getElementById("registerBtn").style.display = "none";
    document.getElementById("logoutBtn").style.display = "inline-block";
  } else {
    document.getElementById("logoutBtn").style.display = "none";
  }
});
