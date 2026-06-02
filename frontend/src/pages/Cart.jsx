import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';
import { FiTrash2, FiMinus, FiPlus, FiCreditCard } from 'react-icons/fi';
import './Cart.css';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchCart();
  }, [user, navigate]);

  const fetchCart = async () => {
    try {
      const res = await api.get('/cart');
      setCartItems(res.data);
    } catch (error) {
      console.error('Failed to fetch cart', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (id, newQuantity) => {
    if (newQuantity < 1) return;
    try {
      await api.put(`/cart/update/${id}`, { quantity: newQuantity });
      fetchCart();
    } catch (error) {
      console.error('Failed to update cart', error);
    }
  };

  const handleRemove = async (id) => {
    try {
      await api.delete(`/cart/remove/${id}`);
      fetchCart();
    } catch (error) {
      console.error('Failed to remove from cart', error);
    }
  };

  const handleCheckout = async () => {
    try {
      await api.post('/orders');
      alert('Order placed successfully!');
      navigate('/orders');
    } catch (error) {
      console.error('Checkout failed', error);
      alert(error.response?.data || 'Checkout failed. Please check stock availability.');
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  };

  if (loading) return <div className="loading-state">Loading cart...</div>;

  return (
    <div className="cart-container animate-fade-in">
      <h1 className="heading-gradient mb-30">Your Shopping Cart</h1>
      
      {cartItems.length === 0 ? (
        <div className="empty-state glass">
          <h2>Your cart is empty</h2>
          <p className="mt-10 mb-20 text-muted">Looks like you haven't added anything to your cart yet.</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>Continue Shopping</button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item glass">
                <div className="cart-item-img-wrapper">
                  <img 
                    src={item.product.images?.[0]?.imageUrl || 'https://via.placeholder.com/150'} 
                    alt={item.product.name} 
                    className="cart-item-img" 
                  />
                </div>
                <div className="cart-item-details">
                  <h3 className="cart-item-title">{item.product.name}</h3>
                  <div className="cart-item-price">${item.product.price?.toLocaleString()}</div>
                </div>
                <div className="cart-item-actions">
                  <div className="quantity-selector">
                    <button className="qty-btn" onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}>
                      <FiMinus />
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}>
                      <FiPlus />
                    </button>
                  </div>
                  <button className="btn btn-danger icon-btn" onClick={() => handleRemove(item.id)}>
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="cart-summary glass-panel">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Items ({cartItems.length}):</span>
              <span>${calculateTotal().toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="summary-row total-row">
              <span>Total:</span>
              <span className="total-amount">${calculateTotal().toLocaleString()}</span>
            </div>
            
            <button className="btn btn-primary checkout-btn" onClick={handleCheckout}>
              <FiCreditCard /> Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
