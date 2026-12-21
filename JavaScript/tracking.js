import { getOrder } from "../data/ordersData.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import { getProduct, loadProductsFetch } from "../data/products.js";
import { cart } from "../data/cart-class.js";
import { renderAmazonHeader } from "./shared/amazonHeader.js";

renderAmazonHeader();

const url = new URL(window.location.href);

const orderId = url.searchParams.get("orderID");
const productId = url.searchParams.get("productID");

async function loadPage() {
  await loadProductsFetch();


  let matchingOrder = getOrder(orderId);
  console.log(`Order: `, matchingOrder);

  //find the correct product in the order object and save its delivery date
  let matchingOrderProduct;
  matchingOrder.products.forEach((product) => {
    if (product.productId === productId) {
      matchingOrderProduct = product;
    }
  });
  let productDeliveryDate = dayjs(
    matchingOrderProduct.estimatedDeliveryTime
  ).format("dddd, MMMM D");

  let product = getProduct(productId);
  console.log(product);

  //progress bar
  const currentTime = dayjs().valueOf();
  const orderTime = dayjs(matchingOrder.orderTime).valueOf();
  const deliveryTime = dayjs(
    matchingOrderProduct.estimatedDeliveryTime
  ).valueOf();

  //save the width value for the progess bar, dont let it past 100%
  const percentProgress = Math.min(
    Math.max(((currentTime - orderTime) / (deliveryTime - orderTime)) * 100, 0),
    100
  );
  console.log(`${percentProgress.toFixed(2)}%`);

  //green status text
  const isPreparing = percentProgress < 50;
  const isShipped = percentProgress >= 50 && percentProgress < 100;
  const isDelivered = percentProgress >= 100;

  const trackingHTML = `
  <a class="back-to-orders-link link-primary" href="orders.html">
    View all orders
  </a>

  <div class="delivery-date">Arriving on ${productDeliveryDate}</div>

  <div class="product-info">
    ${product.name}
  </div>

  <div class="product-info">Quantity: ${matchingOrderProduct.quantity}</div>

  <img
    class="product-image"
    src="${product.image}"
  />

  <div class="progress-labels-container">
    <div class="progress-label ${
      isPreparing ? "current-status" : ""
    }">Preparing</div>
    <div class="progress-label ${
      isShipped ? "current-status" : ""
    }">Shipped</div>
    <div class="progress-label ${
      isDelivered ? "current-status" : ""
    }">Delivered</div>
  </div>

  <div class="progress-bar-container">
    <div class="progress-bar" style="width: ${percentProgress}%;"></div>
  </div>
`;

  document.querySelector(".js-order-tracking").innerHTML = trackingHTML;
}
loadPage();
