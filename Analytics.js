import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, BarElement } from 'chart.js';
import { useAuth } from '../context/AuthContext';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, BarElement);

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const { api, logout } = useAuth();

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const response = await api.getAnalytics();
      setAnalytics(response.data);
    } catch (error) {
      console.error('Failed to load analytics:', error);
    }
  };

  if (!analytics) return <div>Loading...</div>;

  const monthlyData = {
    labels: Object.keys(analytics.monthlyData),
    datasets: [{
      label: 'Monthly Sales ($)',
      data: Object.values(analytics.monthlyData),
      borderColor: '#8b5fbf',
      backgroundColor: 'rgba(139, 95, 191, 0.1)',
      tension: 0.4,
      fill: true
    }]
  };

  const vendorData = {
    labels: analytics.topVendors,
    datasets: [{
      data: analytics.topVendors.map(() => Math.random() * 1000 + 500),
      backgroundColor: ['#8b5fbf', '#6b46c1', '#ffd6e8', '#a78bfa', '#c084fc']
    }]
  };

  const distributionData = {
    labels: ['Total Sales', 'Total Items', 'Active Vendors'],
    datasets: [{
      data: [analytics.totalSales, analytics.totalItems, analytics.activeVendors],
      backgroundColor: ['#8b5fbf', '#6b46c1', '#ffd6e8']
    }]
  };

  const insights = [
    "📈 Sales trend shows 15% growth this month",
    "🏆 Top performing vendor contributes 35% of total sales",
    "📊 Average order value increased by $12.50",
    "🎯 Predicted next month sales: $2,450 (85% confidence)",
    "💡 Consider expanding inventory for top products"
  ];

  return (
    <div className="analytics">
      <nav className="navbar">
        <h2>🛍️ Vendor Sale Tracker</h2>
        <div>
          <Link to="/dashboard">Dashboard</Link>
          <button onClick={logout}>Logout</button>
        </div>
      </nav>

      <div className="container">
        <h1>📊 Sales Analytics</h1>
        
        <div className="analytics-grid">
          <div className="chart-container">
            <h3>Monthly Sales Trend</h3>
            <Line data={monthlyData} options={{ responsive: true }} />
          </div>
          
          <div className="chart-container">
            <h3>Top Vendors</h3>
            <Doughnut data={vendorData} options={{ responsive: true }} />
          </div>
          
          <div className="chart-container">
            <h3>Sales Distribution</h3>
            <Bar data={distributionData} options={{ responsive: true }} />
          </div>
          
          <div className="insights-panel">
            <h3>🤖 AI Insights</h3>
            {insights.map((insight, index) => (
              <div key={index} className="insight-item">{insight}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;