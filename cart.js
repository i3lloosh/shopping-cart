const cartId = Symbol("cartId"); // for the unique ID

export class Cart {
  constructor() {
    this.cartId = Date.now(); // ID based on current time
    this.itemsSet = new Set(); // Create a Set to store unique item names
    this.itemsMap = new Map(); // Create a Map to store item details  item->(quantity & price)
  }

  addItem(item, quantity = 1) {
    const { name, price } = item;
    this.itemsSet.add(name); // Set{name}

    if (this.itemsMap.has(name)) {
      let data = this.itemsMap.get(name);
      this.itemsMap.set(name, {
        ...data,
        quantity: data.quantity + quantity,
      });
    } else {
      this.itemsMap.set(name, { quantity, price });
    }
  }

  removeItem(itemName) {
    this.itemsSet.delete(itemName);
    this.itemsMap.delete(itemName);
  }

  updateQuantity(itemName, q) {
    if (this.itemsMap.has(itemName)) {
      let data = this.itemsMap.get(itemName);
      this.itemsMap.set(itemName, { ...data, quantity: q });
    }
  }

  calculateTotal() {
    let total = 0;
    this.itemsMap.forEach(({ quantity, price }) => {
      total += quantity * price; // add (quantity × price)
    });
    return total;
  }

  getSummary() {
    let summary = `Cart ID: ${this.cartId}\nItems:\n`;
    this.itemsMap.forEach(({ quantity, price }, name) => {
      summary += `- ${name}: ${quantity} × $${price} = $${quantity * price}\n`;
    });
    summary += `\nTotal: $${this.calculateTotal()}`;
    return summary;
  }
}
