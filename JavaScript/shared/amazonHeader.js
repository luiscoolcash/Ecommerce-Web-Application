import { cart } from "../../data/cart-class.js";



export function renderAmazonHeader() {
  const header = `
      <div class="amazon-header-left-section">
        <a href="amazon.html" class="header-link">
          <img class="amazon-logo" src="images/amazon-logo-white.png" />
          <img
            class="amazon-mobile-logo"
            src="images/amazon-mobile-logo-white.png"
          />
        </a>
      </div>

      <div class="amazon-header-middle-section">
        <input
          class="search-bar js-search-bar"
          type="text"
          placeholder="Search"
          onkeydown=""
        />

        <button class="search-button js-search-button">
          <img class="search-icon" src="images/icons/search-icon.png" />
        </button>
      </div>

      <div class="amazon-header-right-section">
        <a class="orders-link header-link" href="orders.html">
          <span class="returns-text">Returns</span>
          <span class="orders-text">& Orders</span>
        </a>

        <a class="cart-link header-link" href="checkout.html">
          <img class="cart-icon" src="images/icons/cart-icon.png" />
          <div class="cart-quantity js-cart-quantity"></div>
          <div class="cart-text">Cart</div>
        </a>
      </div>
    `;
  document.querySelector(".js-amazon-header").innerHTML = header;

  //load in the cart quantity onto the header
  const cartQuantityElement = ".js-cart-quantity";
  cart.updateHeaderCartQuantity(cartQuantityElement);

  // Handle click on search button
  document.querySelector(".js-search-button").addEventListener("click", () => {
    searchProducts();
  });

  // Handle Enter key
  document
    .querySelector(".js-search-bar")
    .addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        searchProducts();
      }
    });

  // * re direct page to amazon.html with its custom search
  function searchProducts() {
    const searchInput = document.querySelector(".js-search-bar").value;
    //console.log(searchInput);

    // * converts special chars in a string into a format thats safe to put inside a URL
    // * Ex: if user types shirt & pants -> shirt%20%26%20pants | %20 = space | %26 = ?
    const encodedSearchText = encodeURIComponent(searchInput);

    window.location.href = `amazon.html?search=${encodedSearchText}`;
  }
}
