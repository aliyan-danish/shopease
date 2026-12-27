# ShopEase

A responsive e-commerce web application built with React.

## Features
- Browse products from a public API
- Search, filter by category and sort by price or rating
- Product details page
- Shopping cart with quantity controls, saved across refreshes
- Demo checkout form with validation
- Loading and error states

## Technologies
React, React Router, Context API, Vite, CSS

## API
[DummyJSON Products API](https://dummyjson.com/docs/products)

## Run locally
Requires Node.js 22 or later.

```bash
npm install
npm run dev
```
Then open http://localhost:5173

## Project structure
```
src/
  components/  Navbar, ProductCard, SearchFilter, Status
  context/     CartContext
  pages/       Home, ProductDetails, Cart, NotFound
```
