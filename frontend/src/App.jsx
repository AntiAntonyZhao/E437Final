import React, { useState, useEffect } from 'react';
import Header from './components/Header.jsx';
import Sidebar from './components/Sidebar.jsx';
import Bottles from './components/Bottles.jsx';
import Cans    from './components/Cans.jsx';
import Packs   from './components/Packs.jsx';
import LiquorList from './components/LiquorList.jsx';
import AdminPanel from './components/AdminPanel.jsx';
import CartPanel from './components/CartPanel.jsx';
import { liquorList } from './components/LiquorData.js';
import './App.css';
const API_BASE = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8000';

export default function App() {
  const sections = ["Bottles","Cans","Packs"];
  const [selected, setSelected] = useState(sections[0]);
  const [sidebarOpen, setSidebarOpen] = useState(true); //sidebar is open and bottle section is selected by default on boot.
  const [adminPanelOpen, setAdminPanelOpen] = useState(false); 
  const [cartPanelOpen, setCartPanelOpen] = useState(false);
  const [inventory, setInventory] = useState([]);
  const [cart, setCart] = useState({}); // { itemId: quantity }

  const fetchInventory = () => {
    fetch(`${API_BASE}/api/inventory`)
      .then(res => res.json())
      .then(data => {
        // merge each API item with its local metadata
        const enriched = data.map(item => ({
          ...item,
          ...(liquorList[item.id] || {})   // spread in image & volume if present
        }));
        setInventory(enriched);
      })
      .catch(err => console.error('Fetch error:', err));
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleAddToCart = (item, qty = 1) => {
    setCart(prev => ({
      ...prev,
      [item.id]: (prev[item.id] || 0) + qty
    }));
    alert(`Added ${qty} ${item.name}(s) to cart!`);
  };

  const handleUpdateCartQuantity = (id, newQty) => {
    if (newQty < 1) return;
    setCart(prev => ({
      ...prev,
      [id]: newQty
    }));
  };

  const handleRemoveFromCart = (id) => {
    setCart(prev => {
      const newCart = { ...prev };
      delete newCart[id];
      return newCart;
    });
  };

  const handleCheckout = async () => {
    const cartItems = inventory.filter(item => cart[item.id]);
    
    try {
      const updates = cartItems.map(item => {
        const newQuantity = Math.max(0, item.quantity - cart[item.id]);
        
        return fetch(`${API_BASE}/api/admin/inventory/${item.id}`,  {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: item.name,
            containerType: item.containerType,
            abv: item.abv,
            quantity: newQuantity,
            price: item.price
          })
        });
      });

      const responses = await Promise.all(updates);
      const allOk = responses.every(r => r.ok);
      
      if (allOk) {
        alert("Checkout successful! Our employee will bring your alcohol to you soon!");
        setCart({});
        setCartPanelOpen(false);
        fetchInventory();
      } else {
        alert("Some items could not be updated. Please try again.");
        fetchInventory();
      }

    } catch (error) {
      console.error("Checkout failed", error);
      alert("Checkout failed. Please try again.");
    }
  };

  // pick which panel to render
  let Content;
  switch (selected) {
    case 'Bottles': Content = Bottles; break;
    case 'Cans':    Content = Cans;    break;
    case 'Packs':   Content = Packs;   break;
  }

  return (
    <>
      <Header
        title="Liquor Store Inventory System"
        onToggleSidebar={() => setSidebarOpen(o => !o)}
        onAdminClick={() => setAdminPanelOpen(true)}
        onCartClick={() => setCartPanelOpen(true)}
      />

      

      <Sidebar
        open={sidebarOpen}
        sections={sections}
        selected={selected}
        onSelect={setSelected}
      />

      {/* push the content over when sidebar is open */}
      <div className={`main-area ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <h2>{selected}</h2>
        <Content 
          items={inventory} 
          onAddToCart={handleAddToCart} 
        />
      </div>

      <AdminPanel 
        isOpen={adminPanelOpen}
        onClose={() => setAdminPanelOpen(false)}
      />

      <CartPanel
        isOpen={cartPanelOpen}
        onClose={() => setCartPanelOpen(false)}
        cart={cart}
        inventory={inventory}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemove={handleRemoveFromCart}
        onCheckout={handleCheckout}
      />

    </>
  );
}
