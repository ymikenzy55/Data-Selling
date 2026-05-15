import { useState, useEffect } from 'react';
import { FaMoneyBillWave, FaShoppingCart, FaCheckCircle, FaClock, FaChartLine } from 'react-icons/fa';
import api from '../../config/api';
import toast from 'react-hot-toast';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [ordersByNetwork, setOrdersByNetwork] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await api.get('/admin/dashboard');
      setStats(response.data.data.stats);
      setRecentOrders(response.data.data.recentOrders);
      setOrdersByNetwork(response.data.data.ordersByNetwork);
    } catch (error) {
      toast.error('Failed to load dashboard data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return `₵${amount.toFixed(2)}`;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      successful: 'badge-success',
      pending: 'badge-warning',
      failed: 'badge-error'
    };
    return `badge ${statusClasses[status] || 'badge-default'}`;
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h2>Dashboard Overview</h2>
        <button className="btn btn-primary" onClick={fetchDashboardData}>
          Refresh
        </button>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card revenue">
          <div className="stat-icon">
            <FaMoneyBillWave />
          </div>
          <div className="stat-content">
            <h3>Total Revenue</h3>
            <p className="stat-value">{formatCurrency(stats?.totalRevenue || 0)}</p>
            <span className="stat-label">
              Today: {formatCurrency(stats?.todayRevenue || 0)}
            </span>
          </div>
        </div>

        <div className="stat-card orders">
          <div className="stat-icon">
            <FaShoppingCart />
          </div>
          <div className="stat-content">
            <h3>Total Orders</h3>
            <p className="stat-value">{stats?.totalOrders || 0}</p>
            <span className="stat-label">
              Today: {stats?.todayOrders || 0}
            </span>
          </div>
        </div>

        <div className="stat-card successful">
          <div className="stat-icon">
            <FaCheckCircle />
          </div>
          <div className="stat-content">
            <h3>Successful Orders</h3>
            <p className="stat-value">{stats?.successfulOrders || 0}</p>
            <span className="stat-label">
              This month: {stats?.monthOrders || 0}
            </span>
          </div>
        </div>

        <div className="stat-card pending">
          <div className="stat-icon">
            <FaClock />
          </div>
          <div className="stat-content">
            <h3>Pending Delivery</h3>
            <p className="stat-value">{stats?.pendingOrders || 0}</p>
            <span className="stat-label">
              Requires attention
            </span>
          </div>
        </div>
      </div>

      {/* Network Performance */}
      <div className="dashboard-section">
        <h3>Network Performance</h3>
        <div className="network-stats">
          {ordersByNetwork.map((network) => (
            <div key={network._id} className="network-stat-card">
              <h4>{network._id}</h4>
              <div className="network-stat-row">
                <span>Orders:</span>
                <strong>{network.count}</strong>
              </div>
              <div className="network-stat-row">
                <span>Revenue:</span>
                <strong>{formatCurrency(network.revenue)}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Orders */}
      <div className="dashboard-section">
        <h3>Recent Orders</h3>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Order #</th>
                <th>Network</th>
                <th>Data Size</th>
                <th>Recipient</th>
                <th>Amount</th>
                <th>Payment</th>
                <th>Delivery</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order._id}>
                  <td>{order.orderNumber}</td>
                  <td>
                    <span className="network-badge">{order.network}</span>
                  </td>
                  <td>{order.dataSize}</td>
                  <td>{order.recipientNumber}</td>
                  <td>{formatCurrency(order.price)}</td>
                  <td>
                    <span className={getStatusBadge(order.paymentStatus)}>
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td>
                    <span className={getStatusBadge(order.deliveryStatus)}>
                      {order.deliveryStatus}
                    </span>
                  </td>
                  <td>{formatDate(order.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
