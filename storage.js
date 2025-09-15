//save cart data to the localStorage
export const saveCart = (cart) => {
  const data = []; //empty array for item strings
  cart.itemsMap.forEach((item, name) => {
    data.push(`${name}|${item.quantity}|${item.price}`); // name|quantity|price
  });
  localStorage.setItem("myCart", data.join(";")); // save array to the localStorage joined with ; name|quantity|price; name|quantity|price;
};

// load cart data from localStorage
export const loadCart = (cart) => {
  const raw = localStorage.getItem("myCart");
  if (!raw) return;

  const items = raw.split(";");
  items.forEach((itemStr) => {
    const [name, quantity, price] = itemStr.split("|");
    cart.itemsMap.set(name, {
      quantity: +quantity,
      price: +price,
    });
  });
};
