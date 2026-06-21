# 🛍 MyStore - Full Stack E-commerce Website

## 📖 Project Overview

MyStore is a full-stack e-commerce web application developed as part of the **CodeAlpha Web Development Internship**. It allows users to browse products, register, log in securely, manage a shopping cart, and place orders. The project follows a client-server architecture using Express.js for the backend and MongoDB for data storage.

---

## ✨ Features

### 👤 User Authentication

* User Registration
* Secure Login
* Password Encryption using Bcrypt
* JWT Authentication
* Logout Functionality

### 🛒 Shopping

* Browse Products
* Product Search
* Add to Cart
* Remove from Cart
* Clear Cart
* Checkout

### 📦 Orders

* Place Orders
* Orders Stored in MongoDB
* User-specific Order History
* Protected Order Routes

### 📱 User Interface

* Responsive Design
* Professional Navigation Bar
* Product Cards
* Search Functionality
* Footer with Contact Information

---

## 🛠 Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Authentication

* JWT (JSON Web Token)
* Bcrypt.js

### Development Tools

* VS Code
* Postman
* Git
* GitHub

---

## 📂 Project Structure

```
MyStore/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── server.js
│
├── frontend/
│   ├── css/
│   ├── js/
│   ├── images/
│   ├── index.html
│   ├── products.html
│   ├── cart.html
│   ├── login.html
│   └── register.html
│
├── package.json
├── package-lock.json
└── README.md
```

---

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/muzammilsarfraz/CodeAlpha_SimpleEcommerceStore.git
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure MongoDB

Create a `.env` file and add:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=3000
```

### 4. Start the server

```bash
npm run dev
```

### 5. Open the frontend

Run the frontend using **Live Server** in VS Code.

---

## 📸 Project Features

* User Registration
* User Login
* Product Listing
* Product Search
* Shopping Cart
* Order Processing
* MongoDB Database
* JWT Authentication
* Responsive UI

---

## 🎯 Future Improvements

* Product Categories
* Wishlist
* Payment Gateway Integration
* Admin Dashboard
* Product Reviews
* Order Tracking

---

## 👨‍💻 Developer

**Muhammad Muzammil Sarfraz**

* GitHub: https://github.com/muzammilsarfraz
* LinkedIn: https://linkedin.com/in/muzammil-sarfraz-55800o0
* Email: muzammilsarfraz558@gmail.com

---

## 📜 License

This project was developed for learning purposes as part of the **CodeAlpha Web Development Internship**.
