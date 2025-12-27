# 🗄️ Multi-Database MERN Manager

A comprehensive MERN stack application demonstrating how to manage **multiple MongoDB databases** in a single project. This project shows users, products, and orders stored in separate databases with full CRUD operations.

## 📋 Project Overview

This application manages three separate MongoDB databases:
- **usersDB** - Store user information
- **productsDB** - Store product catalog
- **ordersDB** - Store order transactions

## 🎯 Key Features

✅ Multiple MongoDB database connections in one project  
✅ Separate Mongoose connections for each database  
✅ Full CRUD operations (Create, Read, Delete)  
✅ RESTful API with Express.js  
✅ React frontend with modern UI  
✅ Real-time data synchronization  
✅ Clean and organized code structure  

## 🛠️ Technologies Used

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-origin resource sharing
- **Nodemon** - Auto-restart server

### Frontend
- **React** - UI library
- **Axios** - HTTP client
- **CSS3** - Styling

## 📁 Project Structure

```
multi-db-mern/
│
├── backend/
│   ├── server.js                 # Main server file
│   ├── package.json              # Backend dependencies
│   ├── db/
│   │   ├── usersDB.js           # Users database connection
│   │   ├── productsDB.js        # Products database connection
│   │   └── ordersDB.js          # Orders database connection
│   ├── models/
│   │   ├── userModel.js         # User schema and model
│   │   ├── productModel.js      # Product schema and model
│   │   └── orderModel.js        # Order schema and model
│   └── routes/
│       ├── userRoutes.js        # User API routes
│       ├── productRoutes.js     # Product API routes
│       └── orderRoutes.js       # Order API routes
│
└── frontend/
    ├── package.json              # Frontend dependencies
    ├── public/
    │   └── index.html           # HTML template
    └── src/
        ├── index.js             # React entry point
        ├── index.css            # Global styles
        ├── App.js               # Main App component
        ├── App.css              # App styles
        └── components/
            ├── UserList.js      # Users management component
            ├── ProductList.js   # Products management component
            └── OrderList.js     # Orders management component
```

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v14 or higher)
- **MongoDB** (v4.4 or higher)
- **npm** or **yarn**

### Installation Steps

#### 1️⃣ Start MongoDB Server

```bash
# Start MongoDB service
mongod
```

Or if using MongoDB as a service:
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

#### 2️⃣ Install Backend Dependencies

```bash
cd backend
npm install
```

This will install:
- express
- mongoose
- cors
- nodemon

#### 3️⃣ Install Frontend Dependencies

```bash
cd frontend
npm install
```

This will install:
- react
- react-dom
- axios
- and other React dependencies

#### 4️⃣ Start the Backend Server

```bash
cd backend
npm start
```

The backend server will start on `http://localhost:5000`

You should see:
```
🚀 Server running on port 5000
📡 API available at http://localhost:5000
✅ Connected to usersDB
✅ Connected to productsDB
✅ Connected to ordersDB
```

#### 5️⃣ Start the Frontend Development Server

Open a new terminal:

```bash
cd frontend
npm start
```

The React app will open automatically at `http://localhost:3000`

## 📡 API Endpoints

### Users API (usersDB)
- `GET /users` - Get all users
- `POST /users` - Create a new user
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com"
  }
  ```
- `DELETE /users/:id` - Delete a user

### Products API (productsDB)
- `GET /products` - Get all products
- `POST /products` - Create a new product
  ```json
  {
    "name": "Laptop",
    "price": 999.99
  }
  ```
- `DELETE /products/:id` - Delete a product

### Orders API (ordersDB)
- `GET /orders` - Get all orders
- `POST /orders` - Create a new order
  ```json
  {
    "userId": "user_id_here",
    "productId": "product_id_here",
    "quantity": 2
  }
  ```
- `DELETE /orders/:id` - Delete an order

## 🎓 Key Learnings

### 1. Multiple Database Connections
Instead of using `mongoose.connect()`, we use `mongoose.createConnection()` to create separate connections:

```javascript
const usersDB = mongoose.createConnection('mongodb://localhost:27017/usersDB');
const productsDB = mongoose.createConnection('mongodb://localhost:27017/productsDB');
const ordersDB = mongoose.createConnection('mongodb://localhost:27017/ordersDB');
```

### 2. Database-Specific Models
Each model is bound to its specific database connection:

```javascript
// userModel.js
const usersDB = require('../db/usersDB');
module.exports = usersDB.model('User', userSchema);
```

### 3. Separation of Concerns
- **DB Layer** - Database connections
- **Model Layer** - Data schemas
- **Route Layer** - API endpoints
- **Frontend** - User interface

## 🧪 Testing the Application

1. **Add a User**
   - Enter name and email
   - Click "Add User"
   - User appears in the list

2. **Add a Product**
   - Enter product name and price
   - Click "Add Product"
   - Product appears in the list

3. **Create an Order**
   - Copy a User ID from the Users section
   - Copy a Product ID from the Products section
   - Enter both IDs and quantity
   - Click "Add Order"

4. **Delete Items**
   - Click the "Delete" button on any item to remove it

## 🔍 Verifying Multiple Databases

You can verify that three separate databases were created:

```bash
# Connect to MongoDB shell
mongosh

# Show all databases
show dbs

# You should see:
# usersDB
# productsDB
# ordersDB

# Check collections in each database
use usersDB
show collections  # Should show: users

use productsDB
show collections  # Should show: products

use ordersDB
show collections  # Should show: orders
```

## 🎨 UI Features

- **Modern gradient header**
- **Card-based layout**
- **Responsive design**
- **Form validation**
- **Real-time updates**
- **Hover effects and animations**
- **Clean, professional styling**

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Make sure MongoDB is running with `mongod` command

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** Change the port in `backend/server.js` or kill the process using port 5000

### CORS Error
```
Access to XMLHttpRequest has been blocked by CORS policy
```
**Solution:** Make sure the backend has `app.use(cors())` middleware

## 📚 Further Enhancements

Here are some ideas to extend this project:

- [ ] Add Update (PUT) operations
- [ ] Implement authentication with JWT
- [ ] Add data validation with Joi or express-validator
- [ ] Create relationships between collections
- [ ] Add pagination for large datasets
- [ ] Implement search and filter functionality
- [ ] Add loading states and error handling
- [ ] Deploy to cloud (MongoDB Atlas, Heroku, Vercel)
- [ ] Add unit and integration tests

## 🤝 Contributing

Feel free to fork this project and add your own features!

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as a learning project to demonstrate multi-database management in MERN stack.

---

**Happy Coding! 🚀**
