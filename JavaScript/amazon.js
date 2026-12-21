/* 
    ! This uses the "products" array from the data file to
    ! create the html then generate it onto the web
*/
import { cart } from "../data/cart-class.js";
import { products, loadProductsFetch } from "../data/products.js";
import { renderAmazonHeader } from "./shared/amazonHeader.js";

//waits for data in function, then load the page
// “Wait until products are loaded, THEN render”
loadProductsFetch().then(() => {
  renderProductsGrid();
});


renderAmazonHeader();

//read search from URL
const url = new URL(window.location.href);
const searchText = url.searchParams.get("search");
console.log(searchText);

function renderProductsGrid() {
  let productsHTML = "";

  //if there is no search, show all products
  let filteredProducts = products;

  //if there is a search, show related products
  if (searchText) {
    //creates a new array filled with elements that pass a specific test
    filteredProducts = products.filter((product) => {
      return (
        product.name.toLowerCase().includes(searchText.toLowerCase()) ||
        product.keywords.some((keyword) => {
          return keyword.includes(searchText.toLowerCase()); //.some will allow partial searchs
        })
      );
    });
  }

  //generate the html for each product
  filteredProducts.forEach((product) => {
    productsHTML += `
        <div class="product-container">
          <div class="product-image-container">
            <img
              class="product-image"
              src="${product.image}"
            />
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img
              class="product-rating-stars"
              src="${product.getStarsUrl()}"
            />
            <div class="product-rating-count link-primary">${
              product.rating.count
            }</div>
          </div>
          
          <!--- .toFixed(2) adjust the decimal points by any # --->
          <div class="product-price">
            ${product.getPrice()}
          </div>

          <div class="product-quantity-container">
            <select class="js-quantity-selector-${product.id}">
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          ${product.extraInfoHTML()}

          <div class="product-spacer"></div>

          <div class="added-to-cart js-added-to-cart-${product.id} ">
            <img src="images/icons/checkmark.png" />
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart" data-product-id="${
            product.id
          }">
            Add to Cart
          </button>
        </div>   
  `;
  });

  //put the html into the website
  document.querySelector(".js-products-grid").innerHTML = productsHTML;

  //loop for each each button we click and add an event listener to each one
  document.querySelectorAll(".js-add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
      const productId = button.dataset.productId; //gets the products own ID
      cart.addToCart(productId); //imported function
      renderAmazonHeader(); //updates the header with correct cart quantity
      //testing
      console.log(cart);
    });
  });
}
