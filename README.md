<div align="center">

# 🗄️ Multi-Database MERN Manager

### A Modern Full-Stack Application Demonstrating Multiple MongoDB Database Management

[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)

[Features](#-key-features) • [Installation](#-getting-started) • [Usage](#-api-endpoints) • [Documentation](#-project-structure) • [Contributing](#-contributing)

</div>

---

## 📋 Project Overview

A comprehensive **MERN stack** application that demonstrates advanced database management by utilizing **multiple MongoDB databases** within a single project. This application manages three distinct databases with complete separation of concerns:

- **🧑 usersDB** - User management and authentication
- **📦 productsDB** - Product catalog and inventory
- **🛒 ordersDB** - Order processing and tracking

Each database operates independently with its own connection, models, and API endpoints, showcasing real-world scalability patterns.

## 🎯 Key Features

### Backend Capabilities

- ✅ **Multiple Database Connections** - Separate MongoDB instances for Users, Products, and Orders
- ✅ **Mongoose ODM** - Individual connection management for each database
- ✅ **RESTful API** - Clean and intuitive endpoint structure
- ✅ **Error Handling** - Comprehensive try-catch blocks and error responses
- ✅ **CORS Enabled** - Secure cross-origin resource sharing
- ✅ **Auto-Restart** - Development server with Nodemon

### Frontend Features

- ✅ **Modern React UI** - Component-based architecture
- ✅ **Real-Time Updates** - Instant data synchronization
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **Form Validation** - Client-side input validation
- ✅ **Beautiful UI** - Gradient themes and smooth animations
- ✅ **CRUD Operations** - Create, Read, and Delete functionality

### Architecture

- ✅ **Separation of Concerns** - Modular code organization
- ✅ **Scalable Structure** - Easy to extend and maintain
- ✅ **Best Practices** - Following industry standards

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
cd multi-db-mern/backend
npm install
```

This will install:

- express
- mongoose
- cors
- nodemon

#### 3️⃣ Install Frontend Dependencies

```bash
cd multi-db-mern/frontend
npm install
```

This will install:

- react
- react-dom
- axios
- and other React dependencies

#### 4️⃣ Start the Backend Server

```bash
cd multi-db-mern/backend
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
cd multi-db-mern/frontend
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
const usersDB = mongoose.createConnection("mongodb://localhost:27017/usersDB");
const productsDB = mongoose.createConnection(
  "mongodb://localhost:27017/productsDB"
);
const ordersDB = mongoose.createConnection(
  "mongodb://localhost:27017/ordersDB"
);
```

### 2. Database-Specific Models

Each model is bound to its specific database connection:

```javascript
// userModel.js
const usersDB = require("../db/usersDB");
module.exports = usersDB.model("User", userSchema);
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

## 🎨 Screenshots

<div align="center">

### Application Interface

![Multi-DB Manager](https://via.placeholder.com/800x500/667eea/ffffff?text=Multi-Database+MERN+Manager)

_Beautiful gradient UI with real-time data management_

</div>

## 🔄 Project Roadmap

### Current Features ✅

- [x] Multiple MongoDB database connections
- [x] RESTful API with Express.js
- [x] React frontend with modern UI
- [x] CRUD operations (Create, Read, Delete)
- [x] Real-time data synchronization
- [x] Error handling and validation

### Upcoming Features 🚀

- [ ] **Update (PUT) operations** - Edit existing records
- [ ] **JWT Authentication** - Secure user sessions
- [ ] **Data Validation** - Joi/express-validator integration
- [ ] **Database Relations** - Cross-database references
- [ ] **Pagination** - Handle large datasets efficiently
- [ ] **Search & Filter** - Advanced query capabilities
- [ ] **Loading States** - Better UX with spinners
- [ ] **Unit Tests** - Jest and React Testing Library
- [ ] **Docker Support** - Containerization
- [ ] **Cloud Deployment** - MongoDB Atlas, Render, Vercel

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

### How to Contribute

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing code structure
- Write meaningful commit messages
- Add comments for complex logic
- Test your changes thoroughly
- Update documentation as needed

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Jay Prakash**

- GitHub: [@jayPRAKSAH](https://github.com/jayPRAKSAH)
- LinkedIn: [Connect with me](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Guide](https://mongoosejs.com/docs/guide.html)
- [React Documentation](https://react.dev/)
- [Express.js](https://expressjs.com/)

## 📞 Support

If you have any questions or run into issues, please:

- 🐛 [Open an issue](https://github.com/jayPRAKSAH/databases-management-/issues)
- 💬 [Start a discussion](https://github.com/jayPRAKSAH/databases-management-/discussions)

---

<div align="center">

**⭐ Star this repo if you find it helpful!**

Made with ❤️ for the Developer Community

[![GitHub followers](https://img.shields.io/github/followers/jayPRAKSAH?style=social)](https://github.com/jayPRAKSAH)
[![GitHub stars](https://img.shields.io/github/stars/jayPRAKSAH/databases-management-?style=social)](https://github.com/jayPRAKSAH/databases-management-)

</div>
