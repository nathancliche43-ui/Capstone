Nathan Cliche

This is an application used for searching and buying products from the campus store.
was used during development to help structure the component architecture, generate initial prototype code, and troubleshoot CSS layout spacing. All generated code was reviewed, tested, and adapted by me.

To set it up, follow these instructions:

1. Clone the repository:
   ```bash
   git clone [Your GitHub Repository URL]
   cd [your-project-folder]
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open the local URL shown in your terminal (typically `http://localhost:5173`)

## Required Features Implemented
* **Product Listings & API Integration:**
  * Fetches 20 products asynchronously from `https://dummyjson.com` on mount using `useEffect` and `fetch`.
  * Dynamically renders product cards via `.map()` with unique keys using reusable `ProductList` and `ProductCard` components.
  * Each card displays an image, title, category badge, rating, formatted price, **Details** trigger, and **Add to Cart** button.
  * Includes visual feedback states for loading and network/API errors.
* **Product Details & Search:**
  * Selecting a product's image, title, or **Details** button opens a `ProductDetails` modal displaying a larger image, full description, rating, price, and an **Add to Cart** button.
  * Features a controlled search input in `Header` that filters products by title in real time (case-insensitively).
  * Displays a clear message when no products match the search query.
* **Shopping Cart:**
  * Allows adding items from both product cards and the product details modal.
  * Automatically increments item quantity rather than creating duplicate entries when adding an existing cart item.
  * Supports incrementing (`+`), decrementing (`-`), and removing items (`Remove`), automatically removing items if quantity reaches `0` to prevent zero or negative quantities.
  * Dynamically calculates and displays the total item count in the header and the cart subtotal using `.reduce()`.
  * Displays a helpful message when the cart is empty.
* **React Architecture & Responsive Design:**
  * Organized into focused, reusable components (`App`, `Header`, `ProductList`, `ProductCard`, `ProductDetails`, `Cart`, and `CartItem`).
  * Uses unidirectional data flow (`props` and callback props) and immutable state updates (`.map()`, `.filter()`, spread syntax).
  * Responsive desktop and mobile layout built with CSS Grid, Flexbox, and media queries.
