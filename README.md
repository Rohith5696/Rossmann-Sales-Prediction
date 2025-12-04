# Food Delivery Web App (MERN Stack)

This is a full-stack **MERN food ordering platform** with:

- User **signup/login** with **JWT + bcrypt** based authentication  
- **Cart management** (add/remove items, update quantity)  
- **Order history** page for each logged-in user  
- **Real-time-like item updates** (items are re-fetched on interval / on focus to reflect latest availability & price)  
- Fully responsive UI using **React, Tailwind CSS, and Bootstrap**  
- **RESTful APIs** built with **Node.js, Express.js, MongoDB**  

> This project matches the description used in your resume and is structured as a typical MERN application.

## 🏗 Project Structure

```bash
mern_food_app/
├── backend/          # Node.js + Express + MongoDB API
└── frontend/         # React + Tailwind CSS + Bootstrap SPA
```

---

## ⚙️ Backend (Node.js, Express, MongoDB)

- Express REST API with routes for:
  - `/api/auth` – login/register
  - `/api/items` – menu item management + listing
  - `/api/orders` – create order + get order history
- Uses **JWT** for auth and **bcrypt** for password hashing.
- MongoDB models: **User**, **Item**, **Order**.

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

Create a `.env` file inside `backend/`:

```env
MONGO_URI=mongodb://localhost:27017/food_delivery_app
JWT_SECRET=supersecretjwtkey
PORT=5000
```

---

## 🎨 Frontend (React, Tailwind, Bootstrap)

- React single-page app with pages:
  - **Home** – show menu items & add to cart
  - **Login / Signup**
  - **Orders** – show order history
- Basic global state for:
  - logged-in user
  - cart
  - items list

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

By default, the frontend expects the backend at `http://localhost:5000`.

---

## 🚀 How to Run Full Stack

1. Start **backend**:

   ```bash
   cd backend
   npm run dev
   ```

2. Start **frontend** (in a new terminal):

   ```bash
   cd frontend
   npm run dev
   ```

3. Open the URL printed by the frontend dev server (usually `http://localhost:5173` or `http://localhost:3000`).

---

## 🔒 Features Mapped to Resume

- **JWT + bcrypt** → implemented in `backend/models/User.js` and `backend/routes/authRoutes.js`
- **Order history & cart** → implemented in `backend/models/Order.js` and frontend cart/order pages
- **Real-time item updates** → client periodically re-fetches `/api/items` and on page focus
- **Responsive UI** → React + Tailwind utility classes + some Bootstrap classes in components

This repo is ready to be pushed to GitHub and submitted as part of your application.
