import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  const [userId, setUserId] = useState('');
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState('');

  const fetchOrders = async () => {
    try {
      const response = await axios.get('http://localhost:5000/orders');
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/orders', { 
        userId, 
        productId,
        quantity: parseInt(quantity)
      });
      setUserId('');
      setProductId('');
      setQuantity('');
      fetchOrders();
    } catch (error) {
      console.error('Error adding order:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/orders/${id}`);
      fetchOrders();
    } catch (error) {
      console.error('Error deleting order:', error);
    }
  };

  return (
    <div className="section">
      <h2>🛒 Orders Database</h2>
      
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>User ID:</label>
            <input
              type="text"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder="Enter user ID"
              required
            />
          </div>
          <div className="form-group">
            <label>Product ID:</label>
            <input
              type="text"
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              placeholder="Enter product ID"
              required
            />
          </div>
          <div className="form-group">
            <label>Quantity:</label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="Enter quantity"
              min="1"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">Add Order</button>
        </form>
      </div>

      <div className="items-list">
        {orders.length === 0 ? (
          <div className="no-items">No orders found. Add your first order!</div>
        ) : (
          orders.map(order => (
            <div key={order._id} className="item-card">
              <div className="item-info">
                <p><strong>User ID:</strong> {order.userId}</p>
                <p><strong>Product ID:</strong> {order.productId}</p>
                <p><strong>Quantity:</strong> {order.quantity}</p>
              </div>
              <button 
                className="btn btn-danger" 
                onClick={() => handleDelete(order._id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
