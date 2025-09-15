import { Cart } from "./cart.js";
import { items } from "./items.js";
import { saveCart, loadCart } from "./storage.js";

const cart = new Cart();
loadCart(cart); // reload previous cart

cart.addItem(items[0], 2); // 2 Laptops
cart.addItem(items[2], 1); // 1
cart.addItem(items[5], 20);
cart.updateQuantity("PC", 5);

cart.updateQuantity("Laptop", 3); // update to 3

saveCart(cart);

// Display
document.getElementById("cart-summary").innerText = cart.getSummary();
