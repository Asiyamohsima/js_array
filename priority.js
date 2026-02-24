const orders = [
  { id: 1, total: 250 },
   { id: 2, total: 80 },
   { id: 3, total: 150 }
 ];
const updatedOrders=orders.map(order=>({
    ...order,
    priority:order.total>=200
}));
  console.log(updatedOrders);