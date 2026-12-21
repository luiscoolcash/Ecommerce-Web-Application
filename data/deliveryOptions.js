//holding defualt values

export const deliveryOptions = [
  {
    id: "1",
    deliveryDays: 7,
    priceCents: 0,
  },
  {
    id: "2",
    deliveryDays: 3,
    priceCents: 499,
  },
  {
    id: "3",
    deliveryDays: 1,
    priceCents: 999,
  },
];

/*
    We want to find the full delivery option object that matches
    the deliveryOptionId stored in the cart item.

    Example:
      If cartItem.deliveryOptionId === "2",
      we want to find the object in deliveryOptions[] with id "2".
  */
export function getDeliveryOption(deliveryOptionId){
  let deliveryOption;
  deliveryOptions.forEach((option) => {
    if(option.id === deliveryOptionId){
      deliveryOption = option;
    }
  })

  return deliveryOption || deliveryOptions[0];
}
