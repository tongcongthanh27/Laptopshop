import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';
import { FiXCircle, FiPackage, FiTruck, FiCheckCircle, FiClock } from 'react-icons/fi';
import './OrderHistory.css';

const parseDate = (dateVal) => {
  if (!dateVal) return new Date();
  if (Array.isArray(dateVal)) {
    const [year, month, day, hour = 0, minute = 0, second = 0] = dateVal;
    return new Date(year, month - 1, day, hour, minute, second);
  }
  return new Date(dateVal);
};

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchOrders();
  }, [user, navigate]);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders');
      setOrders(res.data.sort((a, b) => parseDate(b.createdAt) - parseDate(a.createdAt)));
    } catch (error) {
      console.error('Failed to fetch orders', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelOrder = async (orderId) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      try {
        await api.delete(`/orders/${orderId}`);
        fetchOrders();
      } catch (error) {
        alert(error.response?.data || 'Cannot cancel order');
      }
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'PENDING': return <FiClock className="text-warning" />;
      case 'CONFIRMED': return <FiPackage className="text-info" />;
      case 'SHIPPING': return <FiTruck className="text-primary" />;
      case 'DELIVERED': return <FiCheckCircle className="text-success" />;
      case 'CANCELLED': return <FiXCircle className="text-danger" />;
      default: return null;
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'PENDING': return 'badge-warning';
      case 'CONFIRMED': return 'badge-info';
      case 'SHIPPING': return 'badge-primary';
      case 'DELIVERED': return 'badge-success';
      case 'CANCELLED': return 'badge-danger';
      default: return '';
    }
  };

  if (loading) return <div className="loading-state">Loading your orders...</div>;

  return (
    <div className="orders-container animate-fade-in">
      <h1 className="heading-gradient mb-30">Your Order History</h1>
      
      {orders.length === 0 ? (
        <div className="empty-state glass">
          <p>You haven't placed any orders yet.</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map(order => (
            <div key={order.id} className="order-card glass">
              <div className="order-header">
                <div className="order-info">
                  <h3>Order #{order.id}</h3>
                  <span className="order-date">{parseDate(order.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="order-status-wrapper">
                  <span className={`badge ${getStatusBadgeClass(order.status)}`}>
                    {getStatusIcon(order.status)} {order.status}
                  </span>
                </div>
              </div>
              
              <div className="order-items-list">
                {order.items.map(item => (
                  <div key={item.id} className="order-item-row">
                    <img 
                      src={item.product.images?.[0]?.imageUrl || 'https://via.placeholder.com/50'} 
                      alt={item.product.name} 
                      className="order-item-img" 
                    />
                    <div className="order-item-details">
                      <h4>{item.product.name}</h4>
                      <span>Qty: {item.quantity}</span>
                    </div>
                    <div className="order-item-price">
                      ${(item.price * item.quantity).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="order-footer">
                <div className="order-total">
                  Total: <span>${order.totalAmount.toLocaleString()}</span>
                </div>
                
                {(order.status === 'PENDING' || order.status === 'CONFIRMED') && (
                  <button 
                    className="btn btn-outline cancel-btn"
                    onClick={() => handleCancelOrder(order.id)}
                  >
                    Cancel Order
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistory;
