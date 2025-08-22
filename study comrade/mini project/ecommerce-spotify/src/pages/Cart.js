import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity, clearCart } from '../store/cartSlice';
import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa';

const Cart = () => {
  const dispatch = useDispatch();
  const { items, total } = useSelector(state => state.cart);

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity < 1) return;
    dispatch(updateQuantity({ id, quantity: newQuantity }));
  };

  const handleRemoveItem = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <h2 className="section-title">Your Cart</h2>
        <p>Your cart is empty. Start shopping to add items!</p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 className="section-title">Your Cart</h2>
        <button className="btn" onClick={handleClearCart} style={{ backgroundColor: '#e22134' }}>
          Clear Cart
        </button>
      </div>
      
      {items.map(item => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt={item.title} className="cart-item-image" />
          <div className="cart-item-details">
            <h3 className="cart-item-title">{item.title}</h3>
            <p className="cart-item-artist">{item.artist}</p>
            <p className="cart-item-price">${item.price.toFixed(2)}</p>
          </div>
          
          <div className="quantity-controls">
            <button 
              className="quantity-btn" 
              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
            >
              <FaMinus />
            </button>
            <span className="quantity-value">{item.quantity}</span>
            <button 
              className="quantity-btn" 
              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
            >
              <FaPlus />
            </button>
          </div>
          
          <p className="cart-item-total">${(item.price * item.quantity).toFixed(2)}</p>
          
          <button 
            className="remove-btn" 
            onClick={() => handleRemoveItem(item.id)}
          >
            <FaTrash />
          </button>
        </div>
      ))}
      
      <div className="cart-total">
        <p>Total: ${total.toFixed(2)}</p>
        <button className="btn checkout-btn">Proceed to Checkout</button>
      </div>
    </div>
  );
};

export default Cart;