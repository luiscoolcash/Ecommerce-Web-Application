import { addToCart, cart, loadFromStorage } from "../../data/cart.js";

describe("test suite: add to cart", () => {
  it("adds an exisiting product to the cart", () => {
    const productId = "e43638ce-6aa0-4b85-b27f-e1d07eb678c6";

    spyOn(localStorage, "setItem");

    spyOn(localStorage, "getItem").and.callFake((key) => {
      if (key === "cart") {
        return JSON.stringify([
          {
            productId: productId,
            quantity: 1,
            deliveryOptionId: "1",
          },
        ]);
      }
      return null;
    });
    loadFromStorage();

    document.querySelector("#test-fixtures").innerHTML = `
      <select class="js-quantity-selector-${productId}">
        <option value="2" selected>2</option>
      </select>
      <div class="js-added-to-cart-${productId}"></div>
    `;

    addToCart(productId);
    expect(cart.length).toBe(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual(productId);
    expect(cart[0].quantity).toEqual(3);
  });

  afterEach(() => {
    document.querySelector("#test-fixtures").innerHTML = "";
  });

  it("adds a new product to the cart", () => {
    spyOn(localStorage, "setItem");

    spyOn(localStorage, "getItem").and.callFake((key) => {
      if (key === "cart") return JSON.stringify([]);
      return null;
    });

    loadFromStorage();

    const productId = "e43638ce-6aa0-4b85-b27f-e1d07eb678c6";

    document.querySelector("#test-fixtures").innerHTML = `
      <select class="js-quantity-selector-${productId}">
        <option value="1" selected>1</option>
      </select>
      <div class="js-added-to-cart-${productId}"></div>
    `;

    addToCart(productId);
    expect(cart.length).toBe(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual(productId);
    expect(cart[0].quantity).toEqual(1);
  });
});
