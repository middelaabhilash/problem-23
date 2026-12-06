# Product Listing API

This project is a small Express.js application that exposes product data through a simple API. It is built to demonstrate a basic MVC-style structure:

- `src/models` handles data access
- `src/controllers` handles HTTP logic
- `src/assets` stores the mock product list
- `index.js` boots the Express app

## Problem statement

Create a backend service that returns a list of products in JSON format when a client requests the home route. The app should:

- start an Express server on port 3000
- expose a `GET /` endpoint
- return the product data from `src/assets/products.js`
- follow a clean separation of concerns using the model-controller pattern

## What this app does

When you run the server, visiting `http://localhost:3000/` returns a JSON array of products such as backpacks and t-shirts. Each product includes information like:

- `id`
- `title`
- `price`
- `description`
- `category`
- `image`
- `rating`

## Project structure

```text
.
├── index.js
├── package.json
├── server.js
├── upload_project.js
├── src/
│   ├── assets/
│   │   └── products.js
│   ├── controllers/
│   │   └── product.controller.js
│   ├── models/
│   │   └── product.model.js
│   └── views/
│       └── index.html
└── README.md
```

## How to run

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
npm start
```

3. Open the app in a browser or use curl:

```bash
curl http://localhost:3000/
```

## Expected output

The root endpoint should return a response similar to:

```json
[
  {
    "id": 1,
    "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    "price": 109.95,
    "description": "Your perfect pack for everyday use and walks in the forest.",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
    "rating": { "rate": 3.9, "count": 120 }
  }
]
```

## Notes

- `server.js` is the standalone server entry file used to listen on port 3000.
- `upload_project.js` is a helper script used to zip and submit the project in coding challenge environments.
- The app is intentionally simple, making it a good starting point to understand Express + MVC basics.
