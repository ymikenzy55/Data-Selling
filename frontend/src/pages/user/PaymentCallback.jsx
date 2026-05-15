import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FaCheckCircle, FaTimesCircle, FaSpinner } from 'react-icons/fa';
import api from '../../config/api';
import './PaymentCallback.css';

const PaymentCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('verifying'); // verifying, success, failed
  const [orderDetails, setOrderDetails] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    verifyPayment();
  }, []);

  const verifyPayment = async () => {
    const reference = searchParams.get('reference');

    if (!reference) {
      setStatus('failed');
      setError('No payment reference found');
      return;
    }

    try {
      const response = await api.post('/payment/verify', { reference });
      
      if (response.data.status === 'success') {
        setStatus('success');
        setOrderDetails(response.data.data.order);
      } else {
        setStatus('failed');
        setError('Payment verification failed');
      }
    } catch (error) {
      setStatus('failed');
      setError(error.response?.data?.message || 'Payment verification failed');
    }
  };

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <div className="payment-callback">
      <div className="callback-container">
        <div className="callback-card">
          {status === 'verifying' && (
            <div className="status-content">
              <FaSpinner className="status-icon verifying" />
              <h2>Verifying Payment...</h2>
              <p>Please wait while we confirm your payment</p>
            </div>
          )}

          {status === 'success' && orderDetails && (
            <div className="status-content">
              <FaCheckCircle className="status-icon success" />
              <h2>Payment Successful!</h2>
              <p>Your data bundle will be delivered shortly</p>

              <div className="receipt">
                <h3>Order Receipt</h3>
                <div className="receipt-row">
                  <span>Order Number:</span>
                  <strong>{orderDetails.orderNumber}</strong>
                </div>
                <div className="receipt-row">
                  <span>Network:</span>
                  <strong>{orderDetails.network}</strong>
                </div>
                <div className="receipt-row">
                  <span>Data Size:</span>
                  <strong>{orderDetails.dataSize}</strong>
                </div>
                <div className="receipt-row">
                  <span>Recipient:</span>
                  <strong>{orderDetails.recipientNumber}</strong>
                </div>
                <div className="receipt-row total">
                  <span>Amount Paid:</span>
                  <strong>₵{orderDetails.price.toFixed(2)}</strong>
                </div>
              </div>

              <div className="success-message">
                <p>✅ Admin has been notified of your purchase</p>
                <p>📱 Data will be sent to {orderDetails.recipientNumber}</p>
              </div>

              <button onClick={handleGoHome} className="btn btn-primary">
                Back to Home
              </button>
            </div>
          )}

          {status === 'failed' && (
            <div className="status-content">
              <FaTimesCircle className="status-icon failed" />
              <h2>Payment Failed</h2>
              <p>{error || 'Something went wrong with your payment'}</p>
              <button onClick={handleGoHome} className="btn btn-primary">
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentCallback;
