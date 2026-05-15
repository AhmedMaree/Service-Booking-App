import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  Typography,
} from '@mui/material';
import CleaningServicesOutlinedIcon from '@mui/icons-material/CleaningServicesOutlined';
import PlumbingOutlinedIcon from '@mui/icons-material/PlumbingOutlined';
import ElectricalServicesOutlinedIcon from '@mui/icons-material/ElectricalServicesOutlined';
import FormatPaintOutlinedIcon from '@mui/icons-material/FormatPaintOutlined';
import YardOutlinedIcon from '@mui/icons-material/YardOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import FlashOnOutlinedIcon from '@mui/icons-material/FlashOnOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const SERVICES = [
  { key: 'cleaning', Icon: CleaningServicesOutlinedIcon, color: '#2196F3', bg: '#E3F2FD' },
  { key: 'plumbing', Icon: PlumbingOutlinedIcon, color: '#009688', bg: '#E0F2F1' },
  { key: 'electrical', Icon: ElectricalServicesOutlinedIcon, color: '#FF9800', bg: '#FFF3E0' },
  { key: 'painting', Icon: FormatPaintOutlinedIcon, color: '#9C27B0', bg: '#F3E5F5' },
  { key: 'gardening', Icon: YardOutlinedIcon, color: '#4CAF50', bg: '#E8F5E9' },
  { key: 'moving', Icon: LocalShippingOutlinedIcon, color: '#F44336', bg: '#FFEBEE' },
];

const FEATURES = [
  { key: 'feature1', Icon: VerifiedOutlinedIcon },
  { key: 'feature2', Icon: FlashOnOutlinedIcon },
  { key: 'feature3', Icon: LockOutlinedIcon },
];

const HomePage = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleBook = (serviceKey) => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate('/payment', { state: { service: serviceKey } });
  };

  return (
    <Box>
      {/* ── Hero ── */}
      <Box
        sx={{
          background: 'linear-gradient(160deg, #0A1628 0%, #1C2E4A 60%, #0A1628 100%)',
          color: '#fff',
          pt: { xs: 8, md: 14 },
          pb: { xs: 10, md: 16 },
          px: 2,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative circles */}
        {[
          { size: 400, top: '-15%', right: '-5%', opacity: 0.04 },
          { size: 250, bottom: '-10%', left: '10%', opacity: 0.06 },
          { size: 180, top: '20%', left: '25%', opacity: 0.03 },
        ].map((circle, i) => (
          <Box
            key={i}
            sx={{
              position: 'absolute',
              width: circle.size,
              height: circle.size,
              borderRadius: '50%',
              border: '1px solid rgba(200,146,42,0.3)',
              top: circle.top,
              bottom: circle.bottom,
              left: circle.left,
              right: circle.right,
              opacity: circle.opacity + 1,
              pointerEvents: 'none',
            }}
          />
        ))}

        {/* Gold accent line */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: 'linear-gradient(90deg, transparent, #C8922A, transparent)',
          }}
        />

        <Container maxWidth="md" sx={{ position: 'relative', textAlign: 'center' }}>
          <Chip
            label="✦ Premium Service Platform"
            size="small"
            sx={{
              mb: 3,
              bgcolor: 'rgba(200,146,42,0.15)',
              color: '#E5B04A',
              border: '1px solid rgba(200,146,42,0.3)',
              fontWeight: 500,
              letterSpacing: '0.05em',
            }}
          />

          <Typography
            variant="h1"
            sx={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: { xs: '2.8rem', md: '4.5rem' },
              fontWeight: 700,
              lineHeight: 1.1,
              mb: 3,
              color: '#fff',
            }}
          >
            {t('home.hero')}
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: '1rem', md: '1.2rem' },
              color: 'rgba(255,255,255,0.7)',
              maxWidth: 560,
              mx: 'auto',
              mb: 5,
              lineHeight: 1.7,
            }}
          >
            {t('home.heroSubtitle')}
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              color="secondary"
              size="large"
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              endIcon={<ArrowForwardIcon />}
              sx={{
                px: 4,
                py: 1.5,
                fontSize: '1rem',
                fontWeight: 600,
                boxShadow: '0 4px 24px rgba(200,146,42,0.4)',
              }}
            >
              {t('home.viewAll')}
            </Button>
            {!user && (
              <Button
                variant="outlined"
                size="large"
                onClick={() => navigate('/register')}
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: '1rem',
                  borderColor: 'rgba(255,255,255,0.3)',
                  color: '#fff',
                  '&:hover': { borderColor: '#C8922A', bgcolor: 'rgba(200,146,42,0.1)' },
                }}
              >
                {t('nav.register')}
              </Button>
            )}
          </Box>

          {/* Stats bar */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              gap: { xs: 4, md: 8 },
              mt: 8,
              pt: 4,
              borderTop: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            {[
              { value: '5K+', label: 'Professionals' },
              { value: '98%', label: 'Satisfaction' },
              { value: '50K+', label: 'Bookings' },
            ].map((stat) => (
              <Box key={stat.label} sx={{ textAlign: 'center' }}>
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", serif',
                    fontSize: '2rem',
                    fontWeight: 700,
                    color: '#C8922A',
                  }}
                >
                  {stat.value}
                </Typography>
                <Typography sx={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em' }}>
                  {stat.label.toUpperCase()}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ── Services ── */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }} id="services">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="h2"
            sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 700, mb: 1.5 }}
          >
            {t('home.featuredServices')}
          </Typography>
          <Box
            sx={{
              width: 60,
              height: 3,
              background: 'linear-gradient(90deg, #C8922A, #E5B04A)',
              mx: 'auto',
              borderRadius: 2,
            }}
          />
        </Box>

        <Grid container spacing={3}>
          {SERVICES.map(({ key, Icon, color, bg }) => (
            <Grid item xs={12} sm={6} md={4} key={key}>
              <Card
                sx={{
                  height: '100%',
                  transition: 'transform 0.25s, box-shadow 0.25s',
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    boxShadow: '0 12px 40px rgba(10,22,40,0.14)',
                  },
                }}
              >
                <CardContent sx={{ p: 3.5 }}>
                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      borderRadius: 2.5,
                      bgcolor: bg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 2.5,
                    }}
                  >
                    <Icon sx={{ color, fontSize: 28 }} />
                  </Box>

                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    {t(`services.${key}`)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5, lineHeight: 1.6 }}>
                    {t(`services.${key}_desc`)}
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        {t('home.from')}
                      </Typography>
                      <Typography fontWeight={700} color="secondary.main">
                        ${t(`services.${key}_price`)}{' '}
                        <Typography component="span" variant="caption" color="text.secondary" fontWeight={400}>
                          {t('home.perSession')}
                        </Typography>
                      </Typography>
                    </Box>
                    <Button
                      variant="contained"
                      color="primary"
                      size="small"
                      onClick={() => handleBook(key)}
                      sx={{ px: 2.5 }}
                    >
                      {t('home.bookNow')}
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* ── Why Us ── */}
      <Box sx={{ bgcolor: '#0A1628', color: '#fff', py: { xs: 6, md: 10 } }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant="h2"
              sx={{
                fontFamily: '"Cormorant Garamond", serif',
                fontWeight: 700,
                color: '#fff',
                mb: 1.5,
              }}
            >
              {t('home.whyUs')}
            </Typography>
            <Box
              sx={{
                width: 60,
                height: 3,
                background: 'linear-gradient(90deg, #C8922A, #E5B04A)',
                mx: 'auto',
                borderRadius: 2,
              }}
            />
          </Box>
          <Grid container spacing={4} justifyContent="center">
            {FEATURES.map(({ key, Icon }) => (
              <Grid item xs={12} md={4} key={key}>
                <Box
                  sx={{
                    textAlign: 'center',
                    p: 4,
                    borderRadius: 3,
                    border: '1px solid rgba(200,146,42,0.15)',
                    background: 'rgba(255,255,255,0.03)',
                    backdropFilter: 'blur(8px)',
                    transition: 'border-color 0.2s',
                    '&:hover': { borderColor: 'rgba(200,146,42,0.4)' },
                  }}
                >
                  <Box
                    sx={{
                      width: 64,
                      height: 64,
                      borderRadius: '50%',
                      bgcolor: 'rgba(200,146,42,0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 2.5,
                    }}
                  >
                    <Icon sx={{ color: '#C8922A', fontSize: 30 }} />
                  </Box>
                  <Typography variant="h6" fontWeight={700} color="#fff" gutterBottom>
                    {t(`home.${key}Title`)}
                  </Typography>
                  <Typography color="rgba(255,255,255,0.6)" lineHeight={1.7}>
                    {t(`home.${key}Desc`)}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── Footer ── */}
      <Box sx={{ bgcolor: '#060D1A', color: 'rgba(255,255,255,0.4)', py: 3, textAlign: 'center' }}>
        <Typography variant="body2">
          © {new Date().getFullYear()} ServeNow. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default HomePage;
