import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { loadStripe } from '@stripe/stripe-js';
import { useBookings } from '../context/BookingContext';
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  Divider,
  Paper,
  Tab,
  Tabs,
  Typography,
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import CreditCardOutlinedIcon from '@mui/icons-material/CreditCardOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

// ─── Stripe ────────────────────────────────────────────────────────────────
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_placeholder');

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontFamily: '"DM Sans", sans-serif',
      fontSize: '16px',
      color: '#0A1628',
      '::placeholder': { color: '#9BA5B4' },
      iconColor: '#C8922A',
    },
    invalid: { color: '#C62828', iconColor: '#C62828' },
  },
};

const StripeForm = ({ amount, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setError('');

    const cardElement = elements.getElement(CardElement);

    // In production: create a PaymentIntent on your server, then confirmCardPayment
    // For demo purposes, we simulate the flow:
    const { error: stripeError } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
    });

    if (stripeError) {
      setError(stripeError.message);
      setLoading(false);
    } else {
      // Simulate server confirmation
      setTimeout(() => {
        setLoading(false);
        onSuccess();
      }, 1500);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      <Typography variant="body2" fontWeight={600} color="text.secondary" sx={{ mb: 1.5, textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: '0.75rem' }}>
        {t('payment.cardDetails')}
      </Typography>

      <Box
        sx={{
          border: '1.5px solid',
          borderColor: 'divider',
          borderRadius: 2.5,
          p: 2,
          mb: 3,
          bgcolor: '#FAFAF9',
          transition: 'border-color 0.2s',
          '&:focus-within': { borderColor: 'primary.main', borderWidth: 2 },
        }}
      >
        <CardElement options={CARD_ELEMENT_OPTIONS} />
      </Box>

      {/* Test card hint */}
      <Box
        sx={{
          bgcolor: 'rgba(200,146,42,0.06)',
          border: '1px solid rgba(200,146,42,0.2)',
          borderRadius: 2,
          p: 1.5,
          mb: 3,
        }}
      >
        <Typography variant="caption" color="text.secondary">
          🧪 <strong>Test card:</strong> 4242 4242 4242 4242 · Any future date · Any CVC
        </Typography>
      </Box>

      <Button
        type="submit"
        fullWidth
        variant="contained"
        color="primary"
        size="large"
        disabled={!stripe || loading}
        startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <LockOutlinedIcon />}
        sx={{ py: 1.6, fontWeight: 600, fontSize: '1rem' }}
      >
        {loading ? t('payment.processing') : `${t('payment.pay')} — $${amount}`}
      </Button>
    </Box>
  );
};

// ─── Success Screen ─────────────────────────────────────────────────────────
const SuccessScreen = ({ onBack }) => {
  const { t } = useTranslation();
  return (
    <Box sx={{ textAlign: 'center', py: 4 }}>
      <Box
        sx={{
          width: 80,
          height: 80,
          borderRadius: '50%',
          bgcolor: 'rgba(46,125,82,0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mx: 'auto',
          mb: 3,
        }}
      >
        <CheckCircleOutlineIcon sx={{ fontSize: 44, color: 'success.main' }} />
      </Box>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        {t('payment.success')}
      </Typography>
      <Button variant="outlined" onClick={onBack} sx={{ mt: 3 }}>
        {t('common.back')}
      </Button>
    </Box>
  );
};

// ─── Main Page ──────────────────────────────────────────────────────────────
const SERVICE_PRICES = {
  cleaning: 49,
  plumbing: 79,
  electrical: 89,
  painting: 99,
  gardening: 59,
  moving: 149,
};

const PaymentPage = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const { addBooking } = useBookings();

  const serviceKey = location.state?.service || 'cleaning';
  const amount = SERVICE_PRICES[serviceKey] || 49;

  const [tab, setTab] = useState(0);
  const [success, setSuccess] = useState(false);
  const [paypalCancel, setPaypalCancel] = useState(false);

  const confirmBooking = (paymentMethod) => {
    addBooking({
      serviceKey,
      amount,
      currency: 'USD',
      paymentMethod,
    });
    setSuccess(true);
  };

  const paypalOptions = {
    clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID || 'test',
    currency: 'USD',
    intent: 'capture',
  };

  return (
    <Box
      sx={{
        minHeight: 'calc(100vh - 64px)',
        bgcolor: 'background.default',
        py: { xs: 4, md: 8 },
        px: 2,
      }}
    >
      <Container maxWidth="sm">
        {/* Back button */}
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(-1)}
          sx={{ mb: 3, color: 'text.secondary' }}
        >
          {t('common.back')}
        </Button>

        {/* Order summary card */}
        <Card sx={{ mb: 3 }}>
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="body2" color="text.secondary" fontWeight={500}>
                {t('payment.service')}
              </Typography>
              <Chip
                label={t(`services.${serviceKey}`)}
                size="small"
                sx={{ bgcolor: '#F0EDE8', fontWeight: 600 }}
              />
            </Box>
            <Divider sx={{ mb: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography fontWeight={600}>{t('payment.amount')}</Typography>
              <Typography
                sx={{
                  fontFamily: '"Cormorant Garamond", serif',
                  fontSize: '1.8rem',
                  fontWeight: 700,
                  color: 'secondary.main',
                }}
              >
                ${amount}
              </Typography>
            </Box>
          </CardContent>
        </Card>

        {/* Payment card */}
        <Paper
          elevation={0}
          sx={{
            borderRadius: 4,
            border: '1px solid',
            borderColor: 'divider',
            overflow: 'hidden',
            boxShadow: '0 8px 40px rgba(10,22,40,0.1)',
          }}
        >
          {/* Header */}
          <Box sx={{ bgcolor: '#0A1628', p: 3, color: '#fff' }}>
            <Typography
              variant="h5"
              sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 700 }}
            >
              {t('payment.title')}
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', mt: 0.5 }}>
              {t('payment.subtitle')}
            </Typography>
          </Box>

          <Box sx={{ p: { xs: 2.5, sm: 4 } }}>
            {success ? (
              <SuccessScreen onBack={() => navigate('/')} />
            ) : (
              <>
                {paypalCancel && (
                  <Alert severity="info" sx={{ mb: 3 }} onClose={() => setPaypalCancel(false)}>
                    {t('payment.cancel')}
                  </Alert>
                )}

                {/* Tabs */}
                <Tabs
                  value={tab}
                  onChange={(_, v) => setTab(v)}
                  sx={{
                    mb: 3,
                    '& .MuiTabs-indicator': { bgcolor: 'secondary.main', height: 3 },
                    '& .MuiTab-root': { fontWeight: 600, textTransform: 'none', fontSize: '0.95rem' },
                  }}
                >
                  <Tab
                    icon={<CreditCardOutlinedIcon fontSize="small" />}
                    iconPosition="start"
                    label={t('payment.payWithStripe')}
                  />
                  <Tab
                    icon={
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path fill="#003087" d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944 2.79A.859.859 0 0 1 5.79 2h6.816c2.48 0 4.27.85 4.97 2.4.307.689.394 1.4.262 2.174-.028.175-.065.343-.11.506a6.02 6.02 0 0 1-.052.188l-.007.028c-.55 2.33-2.44 3.85-5.47 3.85H9.8a.86.86 0 0 0-.848.726L7.94 20.6a.641.641 0 0 1-.635.54l-.23-.003z"/>
                        <path fill="#009CDE" d="M19.245 8.27c-.028.175-.065.343-.11.506-1.07 4.52-4.76 6.09-9.45 6.09h-.88a1.07 1.07 0 0 0-1.058.908l-1.06 6.71a.56.56 0 0 0 .554.647h3.89a.748.748 0 0 0 .74-.632l.03-.163.588-3.72.038-.204a.748.748 0 0 1 .74-.633h.466c3.02 0 5.39-1.23 6.08-4.77.29-1.48.14-2.72-.61-3.59a2.98 2.98 0 0 0-.957-.65l.007-.028z"/>
                      </svg>
                    }
                    iconPosition="start"
                    label={t('payment.payWithPaypal')}
                  />
                </Tabs>

                {/* Stripe Tab */}
                {tab === 0 && (
                  <Elements stripe={stripePromise}>
                    <StripeForm amount={amount} onSuccess={() => confirmBooking('Stripe')} />
                  </Elements>
                )}

                {/* PayPal Tab */}
                {tab === 1 && (
                  <PayPalScriptProvider options={paypalOptions}>
                    <Box sx={{ mt: 1 }}>
                      <PayPalButtons
                        style={{ layout: 'vertical', color: 'blue', shape: 'rect', label: 'pay' }}
                        createOrder={(_, actions) =>
                          actions.order.create({
                            purchase_units: [{ amount: { value: String(amount) } }],
                          })
                        }
                        onApprove={(_, actions) =>
                          actions.order.capture().then(() => confirmBooking('PayPal'))
                        }
                        onCancel={() => setPaypalCancel(true)}
                        onError={() => setPaypalCancel(true)}
                      />
                    </Box>
                  </PayPalScriptProvider>
                )}

                {/* Security note */}
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    mt: 3,
                    justifyContent: 'center',
                  }}
                >
                  <LockOutlinedIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                  <Typography variant="caption" color="text.secondary">
                    {t('payment.secure')}
                  </Typography>
                </Box>
              </>
            )}
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default PaymentPage;
