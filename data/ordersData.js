//export const orders = [];

export const orders = JSON.parse(localStorage.getItem("orders")) || [];

/*
  //Does the same as above without using ... || [];

  if (orders === null) {
    orders = [];
  }
*/ 

export function addOrder(order) {
  orders.unshift(order); //adds order to front of array instead of back

  saveToStorage();
}

function saveToStorage() {
  localStorage.setItem("orders", JSON.stringify(orders));
}

export function getOrder(orderId) {
  let matchingOrder;

  orders.forEach((order) => {
    if (order.id === orderId) {
      matchingOrder = order;
    }
  });

  return matchingOrder;
}
