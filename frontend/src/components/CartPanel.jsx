import React from 'react';
import './CartPanel.css';

export default function CartPanel({ isOpen, onClose, cart, inventory, onUpdateQuantity, onRemove, onCheckout }) {
  if (!isOpen) return null;

  // Filter inventory to find items in cart
  const cartItems = inventory.filter(item => cart[item.id]).map(item => ({
    ...item,
    cartQty: cart[item.id]
  }));

  const totalItems = cartItems.reduce((sum, item) => sum + item.cartQty, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.cartQty), 0);

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>My Cart ({totalItems} items)</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>

        <div className="cart-content">
          {cartItems.length === 0 ? (
            <div className="cart-empty">Your cart is empty.</div>
          ) : (
            <>
              <table className="cart-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Type</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map(item => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>{item.containerType}</td>
                      <td>${item.price ? item.price.toFixed(2) : '0.00'}</td>
                      <td>
                        <button 
                          className="qty-btn" 
                          onClick={() => onUpdateQuantity(item.id, item.cartQty - 1)}
                          disabled={item.cartQty <= 1}
                        >
                          -
                        </button>
                        {item.cartQty}
                        <button 
                          className="qty-btn" 
                          onClick={() => onUpdateQuantity(item.id, item.cartQty + 1)}
                        >
                          +
                        </button>
                      </td>
                      <td>${(item.price * item.cartQty).toFixed(2)}</td>
                      <td>
                        <button 
                          className="btn-remove"
                          onClick={() => onRemove(item.id)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="cart-summary">
                <h3>Total: ${totalPrice.toFixed(2)}</h3>
              </div>
              <div className="cart-footer">
                <button className="btn-checkout" onClick={onCheckout}>
                  Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
