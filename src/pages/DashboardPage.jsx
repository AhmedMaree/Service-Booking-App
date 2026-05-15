import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingContext';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Grid,
  Typography,
} from '@mui/material';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';

const DashboardPage = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { bookings } = useBookings();
  const navigate = useNavigate();

  const initials = user?.displayName
    ? user.displayName.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
    : user?.email?.[0]?.toUpperCase() || '?';

  const provider = user?.providerData?.[0]?.providerId === 'google.com' ? 'Google' : 'Email';

  const formatDate = (date) =>
    new Intl.DateTimeFormat(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(date));

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: 'calc(100vh - 64px)', py: { xs: 4, md: 6 } }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 5 }}>
          <DashboardOutlinedIcon sx={{ color: 'secondary.main', fontSize: 28 }} />
          <Typography variant="h4" fontWeight={700}>
            {t('dashboard.title')}
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {/* Profile Card */}
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent sx={{ p: 4, textAlign: 'center' }}>
                <Avatar
                  src={user?.photoURL}
                  sx={{
                    width: 80,
                    height: 80,
                    mx: 'auto',
                    mb: 2,
                    bgcolor: 'primary.main',
                    fontSize: '1.8rem',
                    fontWeight: 700,
                    border: '3px solid',
                    borderColor: 'secondary.main',
                  }}
                >
                  {initials}
                </Avatar>
                <Typography variant="h6" fontWeight={700}>
                  {user?.displayName || t('dashboard.welcome')}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {user?.email}
                </Typography>
                <Chip
                  label={provider}
                  size="small"
                  sx={{
                    bgcolor: provider === 'Google' ? '#E8F0FE' : '#E8F5E9',
                    color: provider === 'Google' ? '#1565C0' : '#2E7D32',
                    fontWeight: 600,
                  }}
                />

                <Divider sx={{ my: 3 }} />

                <Box sx={{ textAlign: 'left' }}>
                  <Typography variant="body2" color="text.secondary" fontWeight={600} sx={{ mb: 1.5, textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '0.1em' }}>
                    {t('dashboard.account')}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                    <EmailOutlinedIcon fontSize="small" color="action" />
                    <Typography variant="body2" noWrap>{user?.email}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <AccountCircleOutlinedIcon fontSize="small" color="action" />
                    <Typography variant="body2">{provider}</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Bookings */}
          <Grid item xs={12} md={8}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  {t('dashboard.bookings')}
                </Typography>
                <Divider sx={{ mb: 3 }} />

                {bookings.length > 0 ? (
                  <Box sx={{ display: 'grid', gap: 2 }}>
                    {bookings.map((booking) => (
                      <Card
                        key={booking.id}
                        variant="outlined"
                        sx={{
                          boxShadow: 'none',
                          borderColor: 'divider',
                          bgcolor: '#FAFAF9',
                        }}
                      >
                        <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
                          <Box
                            sx={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'flex-start',
                              gap: 2,
                              mb: 2,
                            }}
                          >
                            <Box>
                              <Typography variant="h6" fontWeight={700}>
                                {t(`services.${booking.serviceKey}`)}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {t(`services.${booking.serviceKey}_desc`)}
                              </Typography>
                            </Box>
                            <Chip
                              label={booking.status}
                              color="success"
                              size="small"
                              sx={{ textTransform: 'capitalize', fontWeight: 600 }}
                            />
                          </Box>

                          <Divider sx={{ mb: 2 }} />

                          <Grid container spacing={2}>
                            <Grid item xs={12} sm={4}>
                              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                                <EventAvailableOutlinedIcon fontSize="small" color="action" />
                                <Typography variant="body2">
                                  {formatDate(booking.createdAt)}
                                </Typography>
                              </Box>
                            </Grid>
                            <Grid item xs={12} sm={4}>
                              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                                <PaymentsOutlinedIcon fontSize="small" color="action" />
                                <Typography variant="body2">
                                  {booking.paymentMethod}
                                </Typography>
                              </Box>
                            </Grid>
                            <Grid item xs={12} sm={4}>
                              <Typography
                                variant="body2"
                                fontWeight={700}
                                color="secondary.main"
                                sx={{ textAlign: { xs: 'left', sm: 'right' } }}
                              >
                                ${booking.amount} {booking.currency}
                              </Typography>
                            </Grid>
                          </Grid>
                        </CardContent>
                      </Card>
                    ))}

                    <Button
                      variant="outlined"
                      color="secondary"
                      onClick={() => navigate('/')}
                      sx={{ justifySelf: 'flex-start', mt: 1 }}
                    >
                      {t('dashboard.browseServices')}
                    </Button>
                  </Box>
                ) : (
                  <Box
                    sx={{
                      textAlign: 'center',
                      py: 8,
                      px: 3,
                      borderRadius: 3,
                      border: '2px dashed',
                      borderColor: 'divider',
                      bgcolor: '#FAFAF9',
                    }}
                  >
                    <Box
                      sx={{
                        width: 64,
                        height: 64,
                        borderRadius: '50%',
                        bgcolor: 'rgba(200,146,42,0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mx: 'auto',
                        mb: 2,
                      }}
                    >
                      <AddCircleOutlineIcon sx={{ fontSize: 30, color: 'secondary.main' }} />
                    </Box>
                    <Typography variant="h6" fontWeight={600} gutterBottom>
                      {t('dashboard.noBookings')}
                    </Typography>
                    <Button
                      variant="contained"
                      color="secondary"
                      onClick={() => navigate('/')}
                      sx={{ mt: 2 }}
                    >
                      {t('dashboard.browseServices')}
                    </Button>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default DashboardPage;
