const inventory = [
   { item: "Pen", quantity: 10 },
   { item: "Notebook", quantity: 5 },
  { item: "Pencil", quantity: 8 }
 ];
 const updatedInventory=inventory.map(product=>({
    ...product,
    quantity: product.quantity + 1
 }));
 console.log(updatedInventory);