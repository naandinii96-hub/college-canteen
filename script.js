
// Food menu data
const foodItems = [
  {
    id: 1,
    name: "Veg Burger",
    description: "Crispy veggie patty with fresh lettuce.",
    price: 60,
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    name: "Margherita Pizza",
    description: "Cheesy pizza with tomato and basil.",
    price: 120,
    tag: "Cheesy",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    name: "Masala Dosa",
    description: "Golden dosa served with chutney.",
    price: 80,
    tag: "South Indian",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 4,
    name: "French Fries",
    description: "Crunchy fries with a pinch of seasoning.",
    price: 50,
    tag: "Snack",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 5,
    name: "Veg Sandwich",
    description: "Toasted sandwich with veggies and cheese.",
    price: 70,
    tag: "Quick bite",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 6,
    name: "Cold Coffee",
    description: "Chilled, creamy coffee to refresh you.",
    price: 55,
    tag: "Chilled",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80"
  }
];

// Cart array stores selected food items
const cart = [];

// HTML elements
const foodList = document.getElementById("food-list");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalElement = document.getElementById("cart-total");
const cartCountElement = document.getElementById("cart-count");
const cartHeadingCountElement = document.getElementById("cart-heading-count");
const clearCartButton = document.getElementById("clear-cart");

// Display food items on the website
function displayFoodItems() {
  foodList.innerHTML = foodItems.map((food) => `
    <article class="food-card">

      <div class="food-image-wrap">
        <img
          class="food-image"
          src="${food.image}"
          alt="${food.name}"
          loading="lazy"
          onerror="this.src='https://placehold.co/600x400?text=Food+Item';"
        >

        <span class="food-tag">${food.tag}</span>
      </div>

      <div class="food-info">
        <h3>${food.name}</h3>

        <p class="food-description">
          ${food.description}
        </p>

        <div class="food-bottom">
          <span class="food-price">₹${food.price}</span>

          <button
            class="add-button"
            type="button"
            onclick="addToCart(${food.id})"
          >
            + Add to cart
          </button>
        </div>
      </div>

    </article>
  `).join("");
}

// Add food item to cart
function addToCart(foodId) {
  const food = foodItems.find((item) => item.id === foodId);

  const cartItem = cart.find((item) => item.id === foodId);

  if (cartItem) {
    // If item already exists, increase quantity
    cartItem.quantity += 1;
  } else {
    // Otherwise add it as a new cart item
    cart.push({
      ...food,
      quantity: 1
    });
  }

  updateCart();
}

// Change quantity of an item
function changeQuantity(foodId, change) {
  const cartItem = cart.find((item) => item.id === foodId);

  if (!cartItem) return;

  cartItem.quantity += change;

  // Remove item if quantity becomes zero
  if (cartItem.quantity <= 0) {
    removeFromCart(foodId);
    return;
  }

  updateCart();
}

// Remove one item completely from cart
function removeFromCart(foodId) {
  const itemIndex = cart.findIndex(
    (item) => item.id === foodId
  );

  if (itemIndex !== -1) {
    cart.splice(itemIndex, 1);
  }

  updateCart();
}

// Clear all items from cart
function clearCart() {
  cart.length = 0;
  updateCart();
}

// Update cart and calculate total bill
function updateCart() {

  // Calculate total number of food items
  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // Calculate total price
  const totalBill = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Update cart count
  cartCountElement.textContent = totalQuantity;

  cartHeadingCountElement.textContent =
    `(${totalQuantity})`;

  // Update total bill
  cartTotalElement.textContent = `₹${totalBill}`;

  // Show empty cart message
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart">
        <span>🛍️</span>
        <h3>Your cart is empty</h3>
        <p>Add something from the menu to get started.</p>
      </div>
    `;

    return;
  }

  // Display selected cart items
  cartItemsContainer.innerHTML = cart.map((item) => `
    <div class="cart-item">

      <div class="cart-item-details">
        <div class="cart-item-name">
          ${item.name}
        </div>

        <div class="cart-item-price">
          ₹${item.price} each · Subtotal:
          ₹${item.price * item.quantity}
        </div>
      </div>

      <div class="quantity-control">

        <button
          type="button"
          aria-label="Decrease ${item.name}"
          onclick="changeQuantity(${item.id}, -1)"
        >
          −
        </button>

        <span>${item.quantity}</span>

        <button
          type="button"
          aria-label="Increase ${item.name}"
          onclick="changeQuantity(${item.id}, 1)"
        >
          +
        </button>

      </div>

      <button
        class="remove-button"
        type="button"
        onclick="removeFromCart(${item.id})"
      >
        Remove
      </button>

    </div>
  `).join("");
}

// Clear cart button event
clearCartButton.addEventListener("click", clearCart);

// Initialize website
displayFoodItems();
updateCart();
