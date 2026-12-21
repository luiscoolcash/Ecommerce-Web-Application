import { cart } from "../../data/cart-class.js";
import { renderOrderSummary } from "../../JavaScript/checkout/orderSummary.js";
import { loadProducts, loadProductsFetch } from "../../data/products.js";

describe("test suite: renderOrderSummary", () => {
  const productId1 = "e43638ce-6aa0-4b85-b27f-e1d07eb678c6";
  const productId2 = "15b6fc6f-327a-4ec4-896f-486349e85a3d";

  //makes sures the products loads first
  beforeAll((done) => {
    loadProductsFetch().then(() => {
      done();
    });
  });

  //creates a mock before each test is tested
  beforeEach(() => {
    //create mock
    spyOn(localStorage, "setItem");

    document.querySelector(".js-test-container").innerHTML = `
      <div class="js-order-summary"></div>
      <div class="js-checkout-quantity"></div>
      <div class="js-payment-summary"></div>
    `;

    cart.cartItems = [
      {
        productId: productId1,
        quantity: 2,
        deliveryOptionId: "3",
      },
      {
        productId: productId2,
        quantity: 1,
        deliveryOptionId: "2",
      },
    ];

    renderOrderSummary();
  });

  //cleans up the html after each test is completed
  afterEach(() => {
    document.querySelector(".js-test-container").innerHTML = ""; //clean up the html we genreated
  });

  //testing
  it("displays the cart", () => {
    //test mock
    expect(document.querySelectorAll(".js-cart-item-container").length).toEqual(
      2
    );

    expect(
      document.querySelector(`.js-product-quantity-${productId1}`).innerText
    ).toContain("Quantity: 2"); //checks if it contains this string

    expect(
      document.querySelector(`.js-product-quantity-${productId2}`).innerText
    ).toContain("Quantity: 1"); //checks if it contains this string
  });

  it("removes a product", () => {
    //test mock
    document.querySelector(`.js-delete-link-${productId1}`).click(); //clicks delete on first product

    //after deleting there should be only one item in the cart
    expect(document.querySelectorAll(".js-cart-item-container").length).toEqual(
      1
    );

    expect(
      document.querySelector(`.js-cart-item-container-${productId1}`)
    ).toBeNull();

    expect(
      document.querySelector(`.js-cart-item-container-${productId2}`)
    ).not.toBeNull(null);

    expect(cart.cartItems.length).toEqual(1); //after delete cart length should be 1
    expect(cart.cartItems[0].productId).toEqual(productId2); //after delete the first product should be product2
  });
});
