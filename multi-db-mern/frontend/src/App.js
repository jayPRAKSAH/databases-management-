import React from 'react';
import UserList from './components/UserList';
import ProductList from './components/ProductList';
import OrderList from './components/OrderList';
import './App.css';

export default function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>🗄️ Multi-Database MERN Manager</h1>
        <p>Managing Users, Products, and Orders across separate MongoDB databases</p>
      </header>
      
      <div className="container">
        <UserList />
        <ProductList />
        <OrderList />
      </div>
    </div>
  );
}
