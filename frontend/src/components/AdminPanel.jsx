import React, { useState, useEffect } from 'react';
import './AdminPanel.css';

export default function AdminPanel({ isOpen, onClose }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [inventory, setInventory] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    containerType: 'bottle',
    abv: '',
    quantity: '',
    price: ''
  });
  const [mode, setMode] = useState('list'); // 'list', 'add', 'edit'
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      fetchInventory();
    }
  }, [isAuthenticated]);

  const fetchInventory = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/inventory');
      const data = await response.json();
      setInventory(data);
    } catch (err) {
      console.error('Error fetching inventory:', err);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8000/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = await response.json();
      
      if (data.success) {
        setIsAuthenticated(true);
        setError('');
        setPassword('');
      } else {
        setError('Invalid password');
      }
    } catch (err) {
      setError('Login failed');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8000/api/admin/inventory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          containerType: formData.containerType,
          abv: parseFloat(formData.abv),
          quantity: parseInt(formData.quantity),
          price: parseFloat(formData.price)
        })
      });
      const data = await response.json();
      
      if (data.success) {
        setMessage('Product added successfully!');
        resetForm();
        fetchInventory();
        setMode('list');
      } else {
        setMessage('Error: ' + data.message);
      }
    } catch (err) {
      setMessage('Error adding product');
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:8000/api/admin/inventory/${selectedItem.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          containerType: formData.containerType,
          abv: parseFloat(formData.abv),
          quantity: parseInt(formData.quantity),
          price: parseFloat(formData.price)
        })
      });
      const data = await response.json();
      
      if (data.success) {
        setMessage('Product updated successfully!');
        resetForm();
        fetchInventory();
        setMode('list');
      } else {
        setMessage('Error: ' + data.message);
      }
    } catch (err) {
      setMessage('Error updating product');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    
    try {
      const response = await fetch(`http://localhost:8000/api/admin/inventory/${id}`, {
        method: 'DELETE'
      });
      const data = await response.json();
      
      if (data.success) {
        setMessage('Product deleted successfully!');
        fetchInventory();
      } else {
        setMessage('Error: ' + data.message);
      }
    } catch (err) {
      setMessage('Error deleting product');
    }
  };

  const startEdit = (item) => {
    setSelectedItem(item);
    setFormData({
      name: item.name,
      containerType: item.containerType,
      abv: item.abv,
      quantity: item.quantity,
      price: item.price
    });
    setMode('edit');
    setMessage('');
  };

  const resetForm = () => {
    setFormData({
      name: '',
      containerType: 'bottle',
      abv: '',
      quantity: '',
      price: ''
    });
    setSelectedItem(null);
  };

  const cancelForm = () => {
    resetForm();
    setMode('list');
    setMessage('');
  };

  if (!isOpen) return null;

  return (
    <div className="admin-overlay" onClick={onClose}>
      <div className="admin-panel" onClick={(e) => e.stopPropagation()}>
        <div className="admin-header">
          <h2>Admin Functions</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>

        {!isAuthenticated ? (
          <div className="admin-login">
            <h3>Admin Login</h3>
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label>Password:</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  autoFocus
                />
              </div>
              {error && <p className="error-message">{error}</p>}
              <button type="submit" className="btn btn-primary">Login</button>
            </form>
          </div>
        ) : (
          <div className="admin-content">
            {message && (
              <div className="message-banner">
                {message}
                <button onClick={() => setMessage('')}>&times;</button>
              </div>
            )}

            {mode === 'list' && (
              <>
                <div className="admin-actions">
                  <button 
                    className="btn btn-success" 
                    onClick={() => { setMode('add'); setMessage(''); }}
                  >
                    + Add New Product
                  </button>
                </div>

                <div className="inventory-table">
                  <table>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Type</th>
                        <th>ABV</th>
                        <th>Price</th>
                        <th>Qty</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inventory.map(item => (
                        <tr key={item.id}>
                          <td>{item.id}</td>
                          <td>{item.name}</td>
                          <td>{item.containerType}</td>
                          <td>{item.abv}%</td>
                          <td>${item.price ? item.price.toFixed(2) : '0.00'}</td>
                          <td>{item.quantity}</td>
                          <td>
                            <button 
                              className="btn btn-sm btn-edit"
                              onClick={() => startEdit(item)}
                            >
                              Edit
                            </button>
                            <button 
                              className="btn btn-sm btn-delete"
                              onClick={() => handleDelete(item.id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {(mode === 'add' || mode === 'edit') && (
              <div className="admin-form">
                <h3>{mode === 'add' ? 'Add New Product' : 'Edit Product'}</h3>
                <form onSubmit={mode === 'add' ? handleAdd : handleUpdate}>
                  <div className="form-group">
                    <label>Product Name:</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Container Type:</label>
                    <select
                      name="containerType"
                      value={formData.containerType}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="bottle">Bottle</option>
                      <option value="can">Can</option>
                      <option value="pack">Pack</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>ABV (%):</label>
                    <input
                      type="number"
                      step="0.1"
                      name="abv"
                      value={formData.abv}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Price ($):</label>
                    <input
                      type="number"
                      step="0.01"
                      name="price"
                      value={formData.price}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Quantity:</label>
                    <input
                      type="number"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                      {mode === 'add' ? 'Add Product' : 'Update Product'}
                    </button>
                    <button 
                      type="button" 
                      className="btn btn-secondary"
                      onClick={cancelForm}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
