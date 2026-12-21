import { orders } from "../data/ordersData.js";
import { getProduct, loadProductsFetch } from "../data/products.js";
import { formatCurrency } from "../JavaScript/utils/money.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import { cart } from "../data/cart-class.js";
import { renderAmazonHeader } from "./shared/amazonHeader.js";

console.log(orders);

renderAmazonHeader();


//we need to put all the code inside this function
//because we need to wait for the products to load in first
//in order to use them
async function loadPage() {
  await loadProductsFetch(); //wait for the products to load first

  //next step
  
  let ordersHTML = "";

  orders.forEach((order) => {
    //gets the date of when order was placed
    let orderDate = dayjs(order.orderTime).format("MMMM D");

    let productsHTML = "";

    order.products.forEach((productDetails) => {
      //load in the correct products using getProduct()

      const product = getProduct(productDetails.productId);

      //gets the estimated delivery date for each product in order
      let estimatedDeliveryDate = dayjs(
        productDetails.estimatedDeliveryTime
      ).format("dddd, MMMM D");

      productsHTML += `
      <div class="product-image-container">
          <img src="${product.image}" />
        </div>

        <div class="product-details">
          <div class="product-name">
            ${product.name}
          </div>
          <div class="product-delivery-date">Arriving on: ${estimatedDeliveryDate}</div>
          <div class="product-quantity">Quantity: ${productDetails.quantity}</div>
          <button class="
              buy-again-button 
              button-primary 
              js-buy-again-button"
              data-product-id="${productDetails.productId}"
              >
                <img class="buy-again-icon" src="images/icons/buy-again.png" />
                <span class="buy-again-message">Buy it again</span>
          </button>
        </div>

        <div class="product-actions">
          <a href="tracking.html?orderID=${order.id}&productID=${productDetails.productId}">
            <button class="track-package-button button-secondary">
              Track package
            </button>
          </a>
      </div>
    `;
    });

    ordersHTML += `
    <div class="order-container">
      <div class="order-header">
        <div class="order-header-left-section">
          <div class="order-date">
            <div class="order-header-label">Order Placed:</div>
            <div>${orderDate}</div>
          </div>
          <div class="order-total">
            <div class="order-header-label">Total:</div>
            <div>$${formatCurrency(order.totalCostCents)}</div>
          </div>
        </div>

        <div class="order-header-right-section">
          <div class="order-header-label">Order ID:</div>
          <div>${order.id}</div>
        </div>
    </div> 
    
    <div class="order-details-grid">
      ${productsHTML}
    </div>
    </div>
  `;
  });

  document.querySelector(".js-orders-grid").innerHTML = ordersHTML;

  document.querySelectorAll(".js-buy-again-button").forEach((button) => {
    button.addEventListener("click", () => {
      const productId = button.dataset.productId;
      console.log(`Order: ${productId} added to cart`);

      cart.buyAgain(productId);
      renderAmazonHeader();
    });
  });
}
loadPage();
