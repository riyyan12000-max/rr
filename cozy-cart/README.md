# 🛍️ Cozy Cart – React Mini E-Commerce

A small shopping app built with React + Vite to practise core React concepts.

## Run it

```bash
npm install
npm run dev
```

Then open the link shown in the terminal (usually http://localhost:5173).

## Features
- Browse products, search by name, filter by category
- Add to cart, increase/decrease quantity, remove items
- Live cart count and total price
- Cart is saved in LocalStorage (survives refresh)

## React concepts used
| Concept | Where |
|---|---|
| Props | every component in `src/components` |
| Component composition | `App` > `Header`, `CategoryFilter`, `ProductList` > `ProductCard`, `Cart` > `CartItem` |
| List rendering | `.map()` in `ProductList`, `CategoryFilter`, `Cart` |
| Conditional rendering | cart badge, empty cart, "no products found", checkout footer |
| useState | `App.jsx` (cart, search, category, cartOpen, toast) |
| Lifting state up | all state lives in `App` and goes down as props |
| useEffect | tab title, auto-hiding message, Escape key (with cleanup) |
| Custom hook | `src/hooks/useLocalStorage.js` |
| LocalStorage | used inside the custom hook to save the cart |

## Folder structure
```
cozy-cart/
├─ index.html
├─ package.json
├─ vite.config.js
└─ src/
   ├─ main.jsx
   ├─ App.jsx
   ├─ index.css
   ├─ components/  (Header, CategoryFilter, ProductList, ProductCard, Cart, CartItem)
   ├─ hooks/       (useLocalStorage.js)
   ├─ data/        (products.js)
   └─ utils/       (money.js)
```

## Version 2 – real products
- Products and photos now load from the free DummyJSON API (internet needed).
- New: `useFetch` custom hook, loading skeletons, error + retry, sort, discounts,
  stock limits, product details pop-up with image gallery, free-shipping progress bar.
- The old `src/data/products.js` is no longer used.
