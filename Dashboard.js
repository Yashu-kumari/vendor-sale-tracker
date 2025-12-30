import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const [sales, setSales] = useState([]);
  const [stats, setStats] = useState({ totalSales: 0, totalItems: 0, activeVendors: 0 });
  const [formData, setFormData] = useState({ vendor: '', product: '', amount: '', quantity: 1 });
  const [filter, setFilter] = useState('');
  const { api, logout } = useAuth();

  useEffect(() => {
    loadSales();
  }, []);

  const loadSales = async () => {
    try {
      const response = await api.getSales();
      setSales(response.data);
      updateStats(response.data);
    } catch (error) {
      console.error('Failed to load sales:', error);
    }
  };

  const updateStats = (salesData) => {
    const totalSales = salesData.reduce((sum, sale) => sum + sale.total, 0);
    const totalItems = salesData.reduce((sum, sale) => sum + sale.quantity, 0);
    const vendors = [...new Set(salesData.map(sale => sale.vendor))];
    setStats({ totalSales, totalItems, activeVendors: vendors.length });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.addSale(formData);
      setFormData({ vendor: '', product: '', amount: '', quantity: 1 });
      loadSales();
    } catch (error) {
      alert('Failed to add sale');
    }
  };

  const deleteSale = async (id) => {
    if (window.confirm('Delete this sale?')) {
      try {
        await api.deleteSale(id);
        loadSales();
      } catch (error) {
        alert('Failed to delete sale');
      }
    }
  };

  const filteredSales = sales.filter(sale => 
    sale.vendor.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="dashboard">
      <nav className="navbar">
        <h2>🛍️ Vendor Sale Tracker</h2>
        <div>
          <Link to="/analytics">Analytics</Link>
          <button onClick={logout}>Logout</button>
        </div>
      </nav>

      <div className="container">
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Sales</h3>
            <p>${stats.totalSales.toFixed(2)}</p>
          </div>
          <div className="stat-card">
            <h3>Total Items</h3>
            <p>{stats.totalItems}</p>
          </div>
          <div className="stat-card">
            <h3>Active Vendors</h3>
            <p>{stats.activeVendors}</p>
          </div>
        </div>

        <div className="main-content">
          <div className="form-section">
            <h2>Add New Sale</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Vendor Name"
                value={formData.vendor}
                onChange={(e) => setFormData({...formData, vendor: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="Product"
                value={formData.product}
                onChange={(e) => setFormData({...formData, product: e.target.value})}
                required
              />
              <input
                type="number"
                placeholder="Price per Unit"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: e.target.value})}
                required
              />
              <input
                type="number"
                placeholder="Quantity"
                value={formData.quantity}
                onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                required
              />
              <button type="submit">Add Sale</button>
            </form>
          </div>

          <div className="sales-section">
            <div className="section-header">
              <h2>Sales History</h2>
              <div>
                <input
                  type="text"
                  placeholder="Filter by vendor..."
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                />
                <button onClick={() => api.exportCSV()}>📊 CSV</button>
                <button onClick={() => api.exportPDF()}>📄 PDF</button>
              </div>
            </div>
            
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Vendor</th>
                  <th>Product</th>
                  <th>Qty</th>
                  <th>Unit Price</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredSales.map(sale => (
                  <tr key={sale._id}>
                    <td>{new Date(sale.date).toLocaleDateString()}</td>
                    <td>{sale.vendor}</td>
                    <td>{sale.product}</td>
                    <td>{sale.quantity}</td>
                    <td>${sale.amount.toFixed(2)}</td>
                    <td>${sale.total.toFixed(2)}</td>
                    <td>
                      <button onClick={() => deleteSale(sale._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;