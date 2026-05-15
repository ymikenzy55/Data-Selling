import { useState, useEffect } from 'react';
import { FaFilter, FaEye } from 'react-icons/fa';
import api from '../../config/api';
import toast from 'react-hot-toast';
import './AdminOrders.css';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    network: ''
  });
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [deliveryStatus, setDeliveryStatus] = useState('');
  const [deliveryNote, setDeliveryNote] = useState('');

  useEffect(() => {
    fetchOrders();
  }, [filters]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filters.status) params.append('status', filters.status);
      if (filters.network) params.append('network', filters.network);

      const response = await api.get(`/orders?${params.toString()}`);
      setOrders(response.data.data.orders);
    } catch (error) {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setDeliveryStatus(order.deliveryStatus);
    setDeliveryNote(order.deliveryNote || '');
    setShowModal(true);
  };

  const handleUpdateStatus = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/orders/${selectedOrder._id}/status`, {
        deliveryStatus,
        deliveryNote
      });
      
      toast.success('Order status updated successfully');
      fetchOrders();
      setShowModal(false);
    } catch (error) {
      toast.error('Failed to update order status');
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
      failed: 'badge-error',
      processing: 'badge-info',
      delivered: 'badge-success'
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
    <div className="admin-orders">
      <div className="page-header">
        <h2>Orders Management</h2>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="filter-group">
          <label>
            <FaFilter /> Payment Status
          </label>
          <select
            name="status"
            className="input"
            value={filters.status}
            onChange={handleFilterChange}
          >
            <option value="">All</option>
            <option value="successful">Successful</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Network</label>
          <select
            name="network"
            className="input"
            value={filters.network}
            onChange={handleFilterChange}
          >
            <option value="">All Networks</option>
            <option value="MTN">MTN</option>
            <option value="Telecel">Telecel</option>
            <option value="AirtelTigo">AirtelTigo</option>
          </select>
        </div>

        <button className="btn btn-secondary" onClick={() => setFilters({ status: '', network: '' })}>
          Clear Filters
        </button>
      </div>

      {/* Orders Table */}
      <div className="orders-section">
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
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan="9" style={{ textAlign: 'center', padding: '2rem' }}>
                    No orders found
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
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
                    <td>
                      <button
                        className="btn-icon btn-view"
                        onClick={() => handleViewOrder(order)}
                        title="View Details"
                      >
                        <FaEye />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Details Modal */}
      {showModal && selectedOrder && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Order Details</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>

            <div className="order-details">
              <div className="detail-row">
                <span>Order Number:</span>
                <strong>{selectedOrder.orderNumber}</strong>
              </div>
              <div className="detail-row">
                <span>Network:</span>
                <strong>{selectedOrder.network}</strong>
              </div>
              <div className="detail-row">
                <span>Data Size:</span>
                <strong>{selectedOrder.dataSize}</strong>
              </div>
              <div className="detail-row">
                <span>Recipient Number:</span>
                <strong>{selectedOrder.recipientNumber}</strong>
              </div>
              <div className="detail-row">
                <span>Amount:</span>
                <strong>{formatCurrency(selectedOrder.price)}</strong>
              </div>
              <div className="detail-row">
                <span>Payment Status:</span>
                <span className={getStatusBadge(selectedOrder.paymentStatus)}>
                  {selectedOrder.paymentStatus}
                </span>
              </div>
              <div className="detail-row">
                <span>Payment Reference:</span>
                <strong>{selectedOrder.paymentReference}</strong>
              </div>
              <div className="detail-row">
                <span>Order Date:</span>
                <strong>{formatDate(selectedOrder.createdAt)}</strong>
              </div>
            </div>

            <form onSubmit={handleUpdateStatus} className="modal-form">
              <div className="form-group">
                <label>Delivery Status</label>
                <select
                  className="input"
                  value={deliveryStatus}
                  onChange={(e) => setDeliveryStatus(e.target.value)}
                >
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="delivered">Delivered</option>
                  <option value="failed">Failed</option>
                </select>
              </div>

              <div className="form-group">
                <label>Delivery Note</label>
                <textarea
                  className="input"
                  rows="3"
                  placeholder="Add a note about the delivery..."
                  value={deliveryNote}
                  onChange={(e) => setDeliveryNote(e.target.value)}
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Update Status
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
