import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaSearch } from 'react-icons/fa';
import api from '../../config/api';
import toast from 'react-hot-toast';
import './BundlesPage.css';

const BundlesPage = () => {
  const { network } = useParams();
  const navigate = useNavigate();
  const [bundles, setBundles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBundle, setSelectedBundle] = useState(null);
  const [recipientNumber, setRecipientNumber] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [processing, setProcessing] = useState(false);

  const networkColors = {
    mtn: { primary: '#FFCC00', secondary: '#000' },
    telecel: { primary: '#E30613', secondary: '#fff' },
    airteltigo: { primary: '#1e3a8a', secondary: '#fff' }
  };

  const currentNetwork = network.toLowerCase();
  const colors = networkColors[currentNetwork] || networkColors.mtn;

  useEffect(() => {
    fetchBundles();
  }, [network]);

  const fetchBundles = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/bundles/network/${network}`);
      setBundles(response.data.data.bundles);
    } catch (error) {
      toast.error('Failed to load bundles');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleBundleSelect = (bundle) => {
    setSelectedBundle(bundle);
  };

  const handlePurchase = async (e) => {
    e.preventDefault();

    if (!selectedBundle) {
      toast.error('Please select a bundle');
      return;
    }

    if (!recipientNumber || recipientNumber.length !== 10) {
      toast.error('Please enter a valid 10-digit phone number');
      return;
    }

    try {
      setProcessing(true);

      // Create order
      const orderResponse = await api.post('/orders', {
        bundleId: selectedBundle._id,
        recipientNumber,
        customerEmail: customerEmail || undefined
      });

      const order = orderResponse.data.data.order;

      // Initialize payment
      const paymentResponse = await api.post('/payment/initialize', {
        orderId: order.id
      });

      // Redirect to Paystack
      window.location.href = paymentResponse.data.data.authorizationUrl;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to process order');
      console.error(error);
    } finally {
      setProcessing(false);
    }
  };

  const formatPrice = (price) => {
    return `₵${price.toFixed(2)}`;
  };

  return (
    <div className="bundles-page">
      {/* Header */}
      <header className="header" style={{ backgroundColor: colors.primary }}>
        <div className="container">
          <div className="header-content">
            <button 
              className="back-btn" 
              onClick={() => navigate('/')}
              style={{ color: colors.secondary }}
            >
              <FaArrowLeft /> Back
            </button>
            <h1 className="logo" style={{ color: colors.secondary }}>
              First Class Data Bundles
            </h1>
            <div style={{ width: '80px' }}></div>
          </div>
        </div>
      </header>

      <div className="bundles-container">
        <div className="container">
          <div className="bundles-layout">
            {/* Left Side - Network Logo & Bundles */}
            <div className="bundles-section">
              <div 
                className="network-display" 
                style={{ backgroundColor: colors.primary }}
              >
                <div className="network-logo-large">
                  {currentNetwork === 'mtn' && (
                    <div className="mtn-logo-large">
                      <span className="mtn-text-large">MTN</span>
                    </div>
                  )}
                  {currentNetwork === 'telecel' && (
                    <span className="network-text-large" style={{ color: colors.secondary }}>
                      Telecel
                    </span>
                  )}
                  {currentNetwork === 'airteltigo' && (
                    <div className="airteltigo-logo-large">
                      <span className="airteltigo-text-large">◐ airteltigo</span>
                      <span className="airteltigo-tagline-large">life is simple</span>
                    </div>
                  )}
                </div>
                <div className="search-icon">
                  <FaSearch />
                </div>
              </div>

              <h2 className="section-title" style={{ color: colors.primary }}>
                {network.toUpperCase()}
              </h2>
              <p className="price-range">
                {formatPrice(bundles[0]?.price || 4)} – {formatPrice(bundles[bundles.length - 1]?.price || 345)}
              </p>

              {loading ? (
                <div className="loading">
                  <div className="spinner"></div>
                </div>
              ) : (
                <>
                  <div className="data-size-label">DATA SIZE</div>
                  <div className="bundles-grid">
                    {bundles.map((bundle) => (
                      <button
                        key={bundle._id}
                        className={`bundle-btn ${selectedBundle?._id === bundle._id ? 'selected' : ''}`}
                        onClick={() => handleBundleSelect(bundle)}
                        style={{
                          borderColor: selectedBundle?._id === bundle._id ? colors.primary : '#d1d5db',
                          backgroundColor: selectedBundle?._id === bundle._id ? `${colors.primary}15` : 'white'
                        }}
                      >
                        {bundle.dataSize}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Right Side - Purchase Form */}
            <div className="purchase-section">
              <form onSubmit={handlePurchase} className="purchase-form">
                <div className="form-group">
                  <label htmlFor="phone">Beneficiary Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    className="input"
                    placeholder="enter number here"
                    value={recipientNumber}
                    onChange={(e) => setRecipientNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    required
                  />
                  <small className="input-hint">Enter 10-digit phone number</small>
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email (Optional)</label>
                  <input
                    type="email"
                    id="email"
                    className="input"
                    placeholder="your@email.com"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                  />
                </div>

                {selectedBundle && (
                  <div className="order-summary">
                    <h3>Order Summary</h3>
                    <div className="summary-row">
                      <span>Network:</span>
                      <strong>{network.toUpperCase()}</strong>
                    </div>
                    <div className="summary-row">
                      <span>Data Size:</span>
                      <strong>{selectedBundle.dataSize}</strong>
                    </div>
                    <div className="summary-row">
                      <span>Validity:</span>
                      <strong>{selectedBundle.validity}</strong>
                    </div>
                    <div className="summary-row total">
                      <span>Total:</span>
                      <strong>{formatPrice(selectedBundle.price)}</strong>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary buy-btn"
                  disabled={!selectedBundle || processing}
                  style={{
                    backgroundColor: selectedBundle && !processing ? colors.primary : '#9ca3af',
                    color: colors.secondary
                  }}
                >
                  {processing ? 'Processing...' : 'BUY'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BundlesPage;
