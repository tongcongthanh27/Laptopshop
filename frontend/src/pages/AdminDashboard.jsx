import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';
import { FiUsers, FiBox, FiList, FiPackage } from 'react-icons/fi';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('products');

  // Data states
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [newCatName, setNewCatName] = useState('');
  
  const [newProduct, setNewProduct] = useState({
    name: '', description: '', price: '', ram: '', cpu: '', quantity: '', categoryId: ''
  });
  const [newProductImages, setNewProductImages] = useState(null);

  // Edit states
  const [editingCategory, setEditingCategory] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    if (!user || user.role !== 'ADMIN') {
      navigate('/');
      return;
    }
    fetchAllData();
  }, [user, navigate]);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [prodRes, catRes, userRes, ordRes] = await Promise.all([
        api.get('/products'),
        api.get('/categories'),
        api.get('/users'),
        api.get('/orders')
      ]);
      setProducts(prodRes.data);
      setCategories(catRes.data);
      setUsers(userRes.data);
      setOrders(ordRes.data);
    } catch (error) {
      console.error('Error fetching admin data', error);
    } finally {
      setLoading(false);
    }
  };

  // --- Handlers ---
  const handleCreateCategory = async (e) => {
    e.preventDefault();
    try {
      await api.post('/categories', { name: newCatName });
      setNewCatName('');
      fetchAllData();
    } catch (err) { alert(err.response?.data || 'Failed to create category'); }
  };

  const handleDeleteCategory = async (id) => {
    try {
      await api.delete(`/categories/${id}`);
      fetchAllData();
    } catch (err) { alert('Cannot delete category in use'); }
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: newProduct.name,
        description: newProduct.description,
        price: parseFloat(newProduct.price),
        quantity: parseInt(newProduct.quantity, 10),
        ram: parseInt(newProduct.ram, 10),
        cpu: newProduct.cpu,
        category: { id: parseInt(newProduct.categoryId, 10) }
      };
      const res = await api.post('/products', payload);
      
      if (newProductImages && newProductImages.length > 0) {
        const formData = new FormData();
        for (let i = 0; i < newProductImages.length; i++) {
          formData.append('files', newProductImages[i]);
        }
        await api.post(`/products/${res.data.id}/images`, formData, { headers: { 'Content-Type': undefined }});
      }

      setNewProduct({ name: '', description: '', price: '', ram: '', cpu: '', quantity: '', categoryId: '' });
      setNewProductImages(null);
      const fileInput = document.getElementById('productImageInput');
      if (fileInput) fileInput.value = '';

      fetchAllData();
      alert('Product added successfully!');
    } catch (err) { alert('Failed to create product'); }
  };

  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: editingProduct.name,
        description: editingProduct.description,
        price: parseFloat(editingProduct.price),
        quantity: parseInt(editingProduct.quantity, 10),
        ram: parseInt(editingProduct.ram, 10),
        cpu: editingProduct.cpu,
        category: { id: parseInt(editingProduct.categoryId || editingProduct.category?.id, 10) }
      };
      await api.put(`/products/${editingProduct.id}`, payload);
      setEditingProduct(null);
      fetchAllData();
      alert('Product updated successfully!');
    } catch (err) { alert('Failed to update product'); }
  };

  const handleUpdateCategory = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/categories/${editingCategory.id}`, { name: editingCategory.name });
      setEditingCategory(null);
      fetchAllData();
    } catch (err) { alert('Failed to update category'); }
  };

  const handleDeleteProduct = async (id) => {
    try {
      await api.delete(`/products/${id}`);
      fetchAllData();
    } catch (err) { alert('Failed to delete product'); }
  };

  const handleToggleLock = async (id, currentStatus) => {
    try {
      await api.put(`/users/${id}/lock?lock=${!currentStatus}`);
      fetchAllData();
    } catch (err) { alert('Failed to update user lock status'); }
  };

  const handleOrderStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status?status=${status}`);
      fetchAllData();
    } catch (err) { alert('Failed to update order status'); }
  };

  if (loading) return <div className="loading-state">Loading Admin Dashboard...</div>;

  return (
    <div className="admin-container animate-fade-in">
      <h1 className="heading-gradient mb-30">Admin Dashboard</h1>
      
      <div className="admin-layout">
        <div className="admin-sidebar glass">
          <button className={`admin-tab ${activeTab === 'products' ? 'active' : ''}`} onClick={() => setActiveTab('products')}>
            <FiBox /> Products
          </button>
          <button className={`admin-tab ${activeTab === 'categories' ? 'active' : ''}`} onClick={() => setActiveTab('categories')}>
            <FiList /> Categories
          </button>
          <button className={`admin-tab ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
            <FiPackage /> Orders
          </button>
          <button className={`admin-tab ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
            <FiUsers /> Users
          </button>
        </div>

        <div className="admin-content glass-panel">
          {/* CATEGORIES TAB */}
          {activeTab === 'categories' && (
            <div>
              <h2>Manage Categories</h2>
              <form onSubmit={handleCreateCategory} className="admin-form mb-30">
                <input type="text" className="form-control" placeholder="Category Name" value={newCatName} onChange={e => setNewCatName(e.target.value)} required />
                <button type="submit" className="btn btn-primary">Add</button>
              </form>

              {editingCategory && (
                <form onSubmit={handleUpdateCategory} className="admin-form mb-30" style={{background: 'rgba(255,255,255,0.05)', padding: '15px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)'}}>
                  <h3>Edit Category</h3>
                  <input type="text" className="form-control" value={editingCategory.name} onChange={e => setEditingCategory({...editingCategory, name: e.target.value})} required />
                  <div style={{display: 'flex', gap: '10px'}}>
                    <button type="submit" className="btn btn-primary">Save Changes</button>
                    <button type="button" className="btn btn-outline" onClick={() => setEditingCategory(null)}>Cancel</button>
                  </div>
                </form>
              )}
              <table className="admin-table">
                <thead><tr><th>ID</th><th>Name</th><th>Actions</th></tr></thead>
                <tbody>
                  {categories.map(c => (
                    <tr key={c.id}>
                      <td>{c.id}</td><td>{c.name}</td>
                      <td>
                        <button className="btn btn-outline btn-sm" style={{marginRight: '10px'}} onClick={() => setEditingCategory(c)}>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDeleteCategory(c.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* PRODUCTS TAB */}
          {activeTab === 'products' && (
            <div>
              <h2>Manage Products</h2>
              <form onSubmit={handleCreateProduct} className="admin-form grid-form mb-30">
                <input type="text" className="form-control" placeholder="Name" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} required />
                <input type="number" className="form-control" placeholder="Price" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} required />
                <input type="number" className="form-control" placeholder="Quantity" value={newProduct.quantity} onChange={e => setNewProduct({...newProduct, quantity: e.target.value})} required />
                <input type="number" className="form-control" placeholder="RAM (GB)" value={newProduct.ram} onChange={e => setNewProduct({...newProduct, ram: e.target.value})} required />
                <input type="text" className="form-control" placeholder="CPU" value={newProduct.cpu} onChange={e => setNewProduct({...newProduct, cpu: e.target.value})} required />
                <select className="form-control" value={newProduct.categoryId} onChange={e => setNewProduct({...newProduct, categoryId: e.target.value})} required>
                  <option value="">Select Category</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <textarea className="form-control" style={{gridColumn: "1 / -1"}} placeholder="Description" value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})}></textarea>
                <div style={{gridColumn: "1 / -1"}}>
                  <label style={{display: 'block', marginBottom: '5px', fontSize: '0.9rem'}}>Product Images (Multiple)</label>
                  <input id="productImageInput" type="file" multiple accept="image/*" className="form-control" onChange={e => setNewProductImages(e.target.files)} />
                </div>
                <button type="submit" className="btn btn-primary" style={{gridColumn: "1 / -1"}}>Add Product</button>
              </form>

              {editingProduct && (
                <form onSubmit={handleUpdateProduct} className="admin-form grid-form mb-30" style={{background: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)'}}>
                  <h3 style={{gridColumn: '1 / -1'}}>Edit Product</h3>
                  <input type="text" className="form-control" placeholder="Name" value={editingProduct.name} onChange={e => setEditingProduct({...editingProduct, name: e.target.value})} required />
                  <input type="number" className="form-control" placeholder="Price" value={editingProduct.price} onChange={e => setEditingProduct({...editingProduct, price: e.target.value})} required />
                  <input type="number" className="form-control" placeholder="Quantity" value={editingProduct.quantity} onChange={e => setEditingProduct({...editingProduct, quantity: e.target.value})} required />
                  <input type="number" className="form-control" placeholder="RAM (GB)" value={editingProduct.ram} onChange={e => setEditingProduct({...editingProduct, ram: e.target.value})} required />
                  <input type="text" className="form-control" placeholder="CPU" value={editingProduct.cpu} onChange={e => setEditingProduct({...editingProduct, cpu: e.target.value})} required />
                  <select className="form-control" value={editingProduct.categoryId || editingProduct.category?.id || ''} onChange={e => setEditingProduct({...editingProduct, categoryId: e.target.value})} required>
                    <option value="">Select Category</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                  <textarea className="form-control" style={{gridColumn: "1 / -1"}} placeholder="Description" value={editingProduct.description} onChange={e => setEditingProduct({...editingProduct, description: e.target.value})}></textarea>
                  <div style={{gridColumn: '1 / -1', display: 'flex', gap: '10px'}}>
                    <button type="submit" className="btn btn-primary">Save Changes</button>
                    <button type="button" className="btn btn-outline" onClick={() => setEditingProduct(null)}>Cancel</button>
                  </div>
                </form>
              )}

              <table className="admin-table">
                <thead><tr><th>ID</th><th>Name</th><th>Stock</th><th>Price</th><th>Actions</th></tr></thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p.id}>
                      <td>{p.id}</td><td>{p.name}</td><td>{p.quantity}</td><td>${p.price}</td>
                      <td>
                        <button className="btn btn-outline btn-sm" style={{marginRight: '5px'}} onClick={() => window.open(`/product/${p.id}`, '_blank')}>View</button>
                        <button className="btn btn-outline btn-sm" style={{marginRight: '5px'}} onClick={() => setEditingProduct(p)}>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDeleteProduct(p.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* USERS TAB */}
          {activeTab === 'users' && (
            <div>
              <h2>Manage Users</h2>
              <table className="admin-table">
                <thead><tr><th>ID</th><th>Username</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id}>
                      <td>{u.id}</td><td>{u.username}</td><td>{u.email}</td><td>{u.role}</td>
                      <td>{u.locked ? <span className="text-danger">Locked</span> : <span className="text-success">Active</span>}</td>
                      <td>
                        <button className="btn btn-outline btn-sm" onClick={() => handleToggleLock(u.id, u.locked)}>
                          {u.locked ? 'Unlock' : 'Lock'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ORDERS TAB */}
          {activeTab === 'orders' && (
            <div>
              <h2>Manage Orders</h2>
              <table className="admin-table">
                <thead><tr><th>ID</th><th>User</th><th>Total</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o.id}>
                      <td>{o.id}</td><td>{o.user.username}</td><td>${o.totalAmount}</td>
                      <td><span className={`badge badge-${o.status === 'DELIVERED' ? 'success' : 'info'}`}>{o.status}</span></td>
                      <td>
                        <select 
                          className="form-control select-sm" 
                          value={o.status} 
                          onChange={(e) => handleOrderStatus(o.id, e.target.value)}
                        >
                          <option value="PENDING">PENDING</option>
                          <option value="CONFIRMED">CONFIRMED</option>
                          <option value="SHIPPING">SHIPPING</option>
                          <option value="DELIVERED">DELIVERED</option>
                          <option value="CANCELLED">CANCELLED</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
