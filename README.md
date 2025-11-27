# Clothing Brand E-Commerce (MERN) — README

Project Overview

A full-stack e-commerce web application for a fictional clothing brand built with the MERN stack (MongoDB, Express, React, Node).
Features include user registration/login, product catalog (with categories, sizes and images), search & filter, pagination, shopping cart (works for guests and logged-in users), mock checkout, order persistence, and order confirmation emails via Nodemailer.

---

Highlights / Core Features

* User authentication (register/login) with bcrypt + JWT
* Product catalog with seeded demo products (20+)

  * Fields: `name`, `description`, `price`, `imageUrl`, `category` (Men/Women/Kids), `sizes` (S/M/L/XL)
* Search (name/description), filters (category, size, price range), and pagination (`?page=1&limit=10`)
* Shopping cart:

  * Add items (with size), update quantity, remove items
  * Cart persistence per user
  * Guest cart (saved in `localStorage`) and sync on login
* Checkout:

  * Mock checkout flow (no payment integration)
  * Orders saved in MongoDB with user ref, items, quantities/sizes, total, date
* Email on order completion using Nodemailer with summary, order ID, and date

---

Repo structure (important folders)

```
/backend
  /controllers
  /models
  /routes
  /middleware
  /seed
  sendEmail.js
  server.js
/frontend
  /src
    /components
    /pages
    /context
    /services
```

---

Prerequisites

* Node.js (v16+ recommended)
* npm or yarn
* MongoDB (local or Atlas)
* An email service account (Gmail, SendGrid, etc.) for Nodemailer

---

Environment variables (example `.env` for backend)

Create a `.env` file in `/backend` with:

```
PORT=5000
MONGO_URI=<your_mongo_connection_string>
JWT_SECRET=<your_jwt_secret>
JWT_EXPIRES_IN=7d
EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_USER=your-email@example.com
EMAIL_PASS=your-email-password
FROM_NAME="Clothing Brand"
FROM_EMAIL="no-reply@clothingbrand.com"
```

> Replace values with your own. For Gmail, `EMAIL_HOST=smtp.gmail.com` and consider using an App Password.

---

Installation & Run (Development)

Backend

1. Open terminal → `cd backend`
2. Install dependencies:

   ```
   npm install
   ```
3. Seed demo products (if seed script provided):

   ```
   node seed/products.js
   ```

   or if package.json has a seed script:

   ```
   npm run seed
   ```
4. Start backend:

   ```
   npm run dev
   ```

   or

   ```
   node server.js
   ```

Frontend

1. Open new terminal → `cd frontend`
2. Install dependencies:

   ```
   npm install
   ```
3. Start frontend (React dev server):

   ```
   npm start
   ```
4. App should be available at `http://localhost:3000` (default) and backend at `http://localhost:5000` (or your configured `PORT`).

---

API Endpoints (examples)

**Auth**

* `POST /api/auth/register` — register (`name`, `email`, `password`)
* `POST /api/auth/login` — login (`email`, `password`)

**Products**

* `GET /api/products` — list (supports query params: `page`, `limit`, `category`, `size`, `minPrice`, `maxPrice`, `search`)
* `GET /api/products/:id` — product details
* `POST /api/products/seed` — (optional) run seeds

**Cart / Orders**

* `POST /api/cart` — save/update cart (requires auth for user cart)
* `POST /api/orders/checkout` — create order (requires auth if you want orders tied to user)
* `GET /api/orders/:id` — get order by id

> Adjust routes to your implementation if names differ.

---

## Important Implementation Notes & Tips

* **Guest cart**: Store cart in `localStorage` when the user is not logged in. On login, send local cart to backend to merge with user cart.
* **Filtering & Pagination**: Implement filters together on the backend query using a single `filter` object and apply `.skip((page-1)*limit).limit(limit)` for pagination.
* **Security**:

  * Hash passwords with `bcrypt`.
  * Protect routes using JWT middleware that verifies tokens and attaches `req.user`.
  * Never commit `.env` or secrets to the repo.
* **Emails**: Send order confirmation AFTER saving order to DB. Include:

  * Order ID
  * Order date
  * Items details (name, size, quantity, price)
  * Total

---

Seed Data

* Ensure `/backend/seed/products.js` contains at least 20 demo products (T-shirts, jackets, jeans, dresses, hoodies, etc.). Each object should follow the product model structure.
* Run the seed script to populate `products` collection.

---

Testing

* Manually test:

  * Register / Login flows
  * Add to cart as guest and as logged in user
  * Merge cart on login
  * Filters + search + pagination working together
  * Checkout creates DB order and sends email
* Optionally add automated tests (Jest / Supertest for backend endpoints).

---

Deployment (quick tips)

* Backend: host on Heroku / Railway / Render. Set environment variables in platform dashboard. Use a managed MongoDB (Atlas).
* Frontend: build (`npm run build`) and host on Vercel/Netlify or serve via backend.
* Make sure to update the frontend `api` base URL to the deployed backend URL.

---

Troubleshooting

* `CORS` issues: enable `cors()` in Express and configure allowed origins (or use proxy in frontend dev env).
* Email failures: check SMTP credentials, port, and provider security settings (Gmail requires App Passwords or less-secure apps setting).
* MongoDB connection errors: verify `MONGO_URI` and network access (Atlas IP whitelist).

---

To Do / Improvements (optional)

* Add admin panel for product CRUD
* Image upload support (Cloudinary)
* Payment integration (Stripe)
* Improve UI/UX and responsive design
* Add order history page, user profiles

---

Contact

If you need help tailoring the README further (e.g., exact scripts from your `package.json`, or adding deployment steps for a specific platform), tell me and I will update the README for your repo.

---

Good luck — this is a solid project and meets the assignment's backend-focused requirements!
