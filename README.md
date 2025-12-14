# Mini Marketplace

Test task for **Frontend Intern** position.

A small SPA application where users can view products, add them to cart and manage the cart state.

---

## Tech Stack

- **HTML5**
- **CSS3** (Flexbox, Grid, no UI frameworks)
- **Vanilla JavaScript** (product catalog)
- **React** (cart logic)
- **Vite**
- **localStorage** (cart persistence)

---

## Functionality

### Products (Vanilla JS)
- Fetch products from public API  
  https://fakestoreapi.com/products
- Display product image, title and price
- Add products to cart

### Cart (React)
- Add product to cart
- Increase / decrease product quantity
- Remove product from cart
- Display total items and total price
- Persist cart state using `localStorage`

---

## Architecture Notes

- Product catalog is implemented using **Vanilla JavaScript**, as required by the task
- Cart is implemented as a **separate React zone**
- Communication between Vanilla JS and React is done via **Custom Events**
- UI libraries (Bootstrap, Tailwind, etc.) are **not used**

---

## Time Spent

Approximately **1–2 hours**, including:
- layout
- logic implementation
- cart state management
- styling and responsiveness

---

## ⚠️ Challenges

- Separating Vanilla JS and React logic correctly
- Synchronizing cart state with `localStorage`
- Connecting Vanilla JS product list with React cart

---

## 📱 Responsiveness

- Desktop: Products and Cart are displayed in two columns
- Mobile: Sections are displayed one below another

---

## 🚀 Demo

_Not deployed_

---

## 👤 Author

**Oybek Fazlitdinov**
