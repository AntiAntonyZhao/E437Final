import React, { useState } from 'react';

function LiquorCard({ item, onAddToCart }) {
  const [qty, setQty] = useState(1);
  const { id, name, containerType, abv, quantity, price, image, volume } = item;

  const handleDecrement = () => {
    if (qty > 1) setQty(qty - 1);
  };

  const handleIncrement = () => {
    if (qty < quantity) {
      setQty(qty + 1);
    }
  };

  const handleInputChange = (e) => {
    const val = parseInt(e.target.value, 10);
    if (!isNaN(val) && val >= 1) {
      if (val <= quantity) {
        setQty(val);
      } else {
        setQty(quantity);
      }
    }
  };

  return (
    <div className="liquor-card">  
      {image && (
        <img
          src={image}
          alt={name}
          className="liquor-card__img"
        />
      )}
      <div className="liquor-card__info">
        <h3 className="liquor-card__name">{name}</h3>
        <p>ABV: {abv}%</p>
        <p>Price: ${price ? price.toFixed(2) : '0.00'}</p>
        <p>Qty: {quantity}</p>
      </div>
      
      <div className="liquor-card__controls">
        <div className="qty-selector">
          <button 
            className="qty-btn" 
            onClick={handleDecrement}
            disabled={qty <= 1}
          >
            -
          </button>
          <input 
            type="number" 
            className="qty-input" 
            value={qty} 
            onChange={handleInputChange}
            min="1"
            max={quantity}
          />
          <button 
            className="qty-btn" 
            onClick={handleIncrement}
            disabled={qty >= quantity}
          >
            +
          </button>
        </div>
        <button 
          className="btn-add-cart"
          onClick={() => onAddToCart(item, qty)}
          disabled={quantity === 0}
        >
          {quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}

export default function LiquorList({ items = [], filter, onAddToCart }) {
  
   const displayed = filter //argument filter for sidebar tabs
    ? items.filter(item => item.containerType.toLowerCase() === filter.toLowerCase())
    : items;

  if (displayed.length === 0) return <p>No items to display.</p>;

  return (
    <section className="liquor-grid">
      {displayed.map((item) => (
        <LiquorCard 
          key={item.id} 
          item={item} 
          onAddToCart={onAddToCart} 
        />
      ))}
    </section>
  );
}
