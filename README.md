# 📈 Trade | MERN Stack Stock Trading Dashboard

### A Zerodha-Inspired Full-Stack Trading Platform

**Trade** is a full-stack stock trading simulation platform inspired by Zerodha, developed using **MongoDB, Express.js, React.js, and Node.js (MERN Stack)**.

The project demonstrates how a modern trading dashboard works by integrating frontend interfaces, backend REST APIs, database operations, user authentication, and order management.

It was developed as a hands-on learning project to strengthen my understanding of full-stack web development, API integration, database management, authentication, and error handling.

> **Disclaimer:** This is an educational project inspired by Zerodha. It is not affiliated with Zerodha and does not execute real stock market trades.

## 🚀 Key Features

### 🔐 User Authentication
- User registration and login
- JWT-based authentication
- Cookie-based session handling
- Protected backend routes
- User-specific order and holdings management

### 📊 Interactive Trading Dashboard
- Stock watchlist
- Holdings overview
- Positions display
- Portfolio value calculations
- Profit and loss tracking
- Stock price visualization using charts

### 💰 Stock Trading Simulation
- Buy and sell stocks
- Specify quantity and trading price
- Maintain trading order records
- Update holdings after buying or selling
- View previously placed orders

### 📋 Order Management
- View order history
- Edit existing orders
- Cancel orders
- Retrieve individual order details
- Manage orders associated with authenticated users

### 🛡️ Validation and Error Handling
- Client-side form validation
- Server-side Joi schema validation
- Centralized Express error-handling middleware
- Custom 404 Not Found pages
- Backend error messages displayed on the frontend
- MongoDB ObjectId validation
- Protected API endpoints

## 🛠️ Technology Stack

**Frontend**
- React.js
- React Router
- Axios
- HTML5 and CSS3
- React Context API
- Bootstrap

**Backend**
- Node.js
- Express.js
- REST APIs
- JWT Authentication
- Joi Validation

**Database**
- MongoDB Atlas
- Mongoose ODM

## 📁 Project Structure

The project is organized into three main directories:

**1. `Backend/`**

Handles:
- REST API endpoints
- Authentication and authorization
- MongoDB database connections
- Mongoose models
- Joi validation
- Error-handling middleware
- Trading and order-management logic

**2. `dashboard/`**

Contains the authenticated trading dashboard, including:
- Watchlist
- Holdings
- Orders
- Positions
- Funds
- Buy and sell action windows
- Order editing
- Error and navigation components

**3. `frontend/`**

Contains the public-facing website, including:
- Landing page
- Login
- Signup
- User authentication forms

## 🎯 Project Objective

The main objective of this project is to apply full-stack development concepts to a practical application.

Through this project, I have worked on:

- Connecting React applications with Express APIs
- Designing MongoDB schemas and relationships
- Implementing authentication and protected routes
- Managing application state
- Building reusable React components
- Validating user input on both frontend and backend
- Handling asynchronous operations and API errors
- Organizing a multi-folder MERN-stack application

## 🔮 Future Improvements

- Improve trading transaction consistency
- Add more detailed portfolio analytics
- Enhance dashboard responsiveness
- Integrate live market data
- Implement additional automated tests
- Deploy the complete application

## 👨‍💻 Developer

**Rupesh Pandit**

Built as a personal full-stack development project to explore practical MERN-stack application development.

---

⭐ If you find this project interesting, feel free to explore the code and share feedback.
