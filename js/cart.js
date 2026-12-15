// cart.js - Thendral Organics shopping cart (all 6 bugs fixed)
const cart = [];

function addToCart(product) {
  // Bug 1 Fix: Use strict equality (===) instead of assignment (=)
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    // Bug 2 Fix: Increment and assign (+=) instead of evaluating without saving
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
  }
  renderCart();
}

function removeFromCart(id) {
  const index = cart.findIndex(item => item.id === id);
  // Bug 3 & 4 Fix: Guard against index === -1, and pass deleteCount = 1 to splice()
  if (index !== -1) {
    cart.splice(index, 1);
    renderCart();
  }
}

function getCartTotal() {
  let total = 0;
  // Bug 5 Fix: Use < cart.length instead of <= cart.length to avoid reading undefined
  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price * cart[i].qty;
  }
  return total;
}

function renderCart() {
  // Bug 6 Fix: Sum item quantities (qty) instead of counting unique array entries (cart.length)
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cart-count").textContent = totalItems;
  document.getElementById("cart-total").textContent = "₹" + getCartTotal().toFixed(2);
}