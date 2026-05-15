import { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import api from '../../config/api';
import toast from 'react-hot-toast';
import './AdminBundles.css';

const AdminBundles = () => {
  const [bundles, setBundles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingBundle, setEditingBundle] = useState(null);
  const [formData, setFormData] = useState({
    network: 'MTN',
    dataSize: '',
    price: '',
    validity: '30 days',
    description: ''
  });

  useEffect(() => {
    fetchBundles();
  }, []);

  const fetchBundles = async () => {
    try {
      setLoading(true);
      const response = await api.get('/bundles');
      setBundles(response.data.data.bundles);
    } catch (error) {
      toast.error('Failed to load bundles');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (bundle = null) => {
    if (bundle) {
      setEditingBundle(bundle);
      setFormData({
        network: bundle.network,
        dataSize: bundle.dataSize,
        price: bundle.price,
        validity: bundle.validity,
        description: bundle.description || ''
      });
    } else {
      setEditingBundle(null);
      setFormData({
        network: 'MTN',
        dataSize: '',
        price: '',
        validity: '30 days',
        description: ''
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingBundle(null);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingBundle) {
        await api.put(`/bundles/${editingBundle._id}`, formData);
        toast.success('Bundle updated successfully');
      } else {
        await api.post('/bundles', formData);
        toast.success('Bundle created successfully');
      }
      
      fetchBundles();
      handleCloseModal();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this bundle?')) {
      return;
    }

    try {
      await api.delete(`/bundles/${id}`);
      toast.success('Bundle deleted successfully');
      fetchBundles();
    } catch (error) {
      toast.error('Failed to delete bundle');
    }
  };

  const groupedBundles = bundles.reduce((acc, bundle) => {
    if (!acc[bundle.network]) {
      acc[bundle.network] = [];
    }
    acc[bundle.network].push(bundle);
    return acc;
  }, {});

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="admin-bundles">
      <div className="page-header">
        <h2>Manage Bundles</h2>
        <button className="btn btn-primary" onClick={() => handleOpenModal()}>
          <FaPlus /> Add Bundle
        </button>
      </div>

      {Object.keys(groupedBundles).map((network) => (
        <div key={network} className="network-section">
          <h3>{network}</h3>
          <div className="bundles-table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Data Size</th>
                  <th>Price</th>
                  <th>Validity</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {groupedBundles[network].map((bundle) => (
                  <tr key={bundle._id}>
                    <td>{bundle.dataSize}</td>
                    <td>₵{bundle.price.toFixed(2)}</td>
                    <td>{bundle.validity}</td>
                    <td>
                      <span className={`badge ${bundle.isActive ? 'badge-success' : 'badge-error'}`}>
                        {bundle.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn-icon btn-edit"
                          onClick={() => handleOpenModal(bundle)}
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                        <button
                          className="btn-icon btn-delete"
                          onClick={() => handleDelete(bundle._id)}
                          title="Delete"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingBundle ? 'Edit Bundle' : 'Add New Bundle'}</h3>
              <button className="modal-close" onClick={handleCloseModal}>×</button>
            </div>

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label>Network *</label>
                <select
                  name="network"
                  className="input"
                  value={formData.network}
                  onChange={handleChange}
                  required
                >
                  <option value="MTN">MTN</option>
                  <option value="Telecel">Telecel</option>
                  <option value="AirtelTigo">AirtelTigo</option>
                </select>
              </div>

              <div className="form-group">
                <label>Data Size *</label>
                <input
                  type="text"
                  name="dataSize"
                  className="input"
                  placeholder="e.g., 1GB, 5GB"
                  value={formData.dataSize}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Price (₵) *</label>
                <input
                  type="number"
                  name="price"
                  className="input"
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Validity</label>
                <input
                  type="text"
                  name="validity"
                  className="input"
                  placeholder="e.g., 30 days"
                  value={formData.validity}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  className="input"
                  rows="3"
                  placeholder="Optional description"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingBundle ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBundles;
