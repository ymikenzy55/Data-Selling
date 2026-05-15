import { useState } from 'react';
import { FaSave } from 'react-icons/fa';
import toast from 'react-hot-toast';
import './AdminSettings.css';

const AdminSettings = () => {
  const adminData = JSON.parse(localStorage.getItem('adminData') || '{}');
  
  const [settings, setSettings] = useState({
    companyName: 'First Class Data Bundles',
    email: 'info@firstclassdata.com',
    phone: '+233 XX XXX XXXX',
    address: 'Accra, Ghana',
    paystackPublicKey: '',
    smsApiKey: '',
    adminPhoneNumber: ''
  });

  const handleChange = (e) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would save to backend
    toast.success('Settings saved successfully');
  };

  return (
    <div className="admin-settings">
      <div className="page-header">
        <h2>Settings</h2>
      </div>

      <div className="settings-container">
        {/* Profile Section */}
        <div className="settings-section">
          <h3>Admin Profile</h3>
          <div className="profile-info">
            <div className="info-row">
              <span>Username:</span>
              <strong>{adminData.username}</strong>
            </div>
            <div className="info-row">
              <span>Email:</span>
              <strong>{adminData.email}</strong>
            </div>
            <div className="info-row">
              <span>Role:</span>
              <strong className="role-badge">{adminData.role}</strong>
            </div>
          </div>
        </div>

        {/* Company Settings */}
        <div className="settings-section">
          <h3>Company Information</h3>
          <form onSubmit={handleSubmit} className="settings-form">
            <div className="form-group">
              <label>Company Name</label>
              <input
                type="text"
                name="companyName"
                className="input"
                value={settings.companyName}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                className="input"
                value={settings.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                name="phone"
                className="input"
                value={settings.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Address</label>
              <input
                type="text"
                name="address"
                className="input"
                value={settings.address}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-primary">
              <FaSave /> Save Changes
            </button>
          </form>
        </div>

        {/* API Configuration */}
        <div className="settings-section">
          <h3>API Configuration</h3>
          <form onSubmit={handleSubmit} className="settings-form">
            <div className="form-group">
              <label>Paystack Public Key</label>
              <input
                type="text"
                name="paystackPublicKey"
                className="input"
                placeholder="pk_test_..."
                value={settings.paystackPublicKey}
                onChange={handleChange}
              />
              <small className="input-hint">
                Get your Paystack keys from your dashboard
              </small>
            </div>

            <div className="form-group">
              <label>SMS API Key</label>
              <input
                type="text"
                name="smsApiKey"
                className="input"
                placeholder="Your SMS API key"
                value={settings.smsApiKey}
                onChange={handleChange}
              />
              <small className="input-hint">
                For admin notifications on new orders
              </small>
            </div>

            <div className="form-group">
              <label>Admin Phone Number</label>
              <input
                type="tel"
                name="adminPhoneNumber"
                className="input"
                placeholder="+233XXXXXXXXX"
                value={settings.adminPhoneNumber}
                onChange={handleChange}
              />
              <small className="input-hint">
                Phone number to receive SMS notifications
              </small>
            </div>

            <button type="submit" className="btn btn-primary">
              <FaSave /> Save API Settings
            </button>
          </form>
        </div>

        {/* Instructions */}
        <div className="settings-section info-section">
          <h3>Setup Instructions</h3>
          <div className="instructions">
            <h4>1. Paystack Setup</h4>
            <p>Create a Paystack account at <a href="https://paystack.com" target="_blank" rel="noopener noreferrer">paystack.com</a></p>
            <p>Get your API keys from Settings → API Keys & Webhooks</p>
            <p>Add webhook URL: <code>https://yourdomain.com/api/payment/webhook</code></p>

            <h4>2. SMS Notifications</h4>
            <p>Configure your SMS provider API key above</p>
            <p>Supported providers: Africa's Talking, Twilio, etc.</p>
            <p>Admin will receive instant SMS when orders are placed</p>

            <h4>3. Environment Variables</h4>
            <p>Update your backend .env file with:</p>
            <ul>
              <li>PAYSTACK_SECRET_KEY</li>
              <li>SMS_API_KEY</li>
              <li>ADMIN_PHONE_NUMBER</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
