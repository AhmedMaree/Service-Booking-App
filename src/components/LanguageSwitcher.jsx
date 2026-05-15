import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [lang, setLang] = useState(i18n.language?.startsWith('ar') ? 'ar' : 'en');

  const handleChange = (_, newLang) => {
    if (!newLang || newLang === lang) return;
    setLang(newLang);
    i18n.changeLanguage(newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
  };

  return (
    <ToggleButtonGroup
      value={lang}
      exclusive
      onChange={handleChange}
      size="small"
      sx={{
        border: '1.5px solid',
        borderColor: 'divider',
        borderRadius: '10px',
        overflow: 'hidden',
        '& .MuiToggleButton-root': {
          border: 'none',
          borderRadius: '0 !important',
          px: 1.5,
          py: 0.5,
          fontFamily: '"DM Sans", sans-serif',
          fontWeight: 500,
          fontSize: '0.8rem',
          color: 'text.secondary',
          '&.Mui-selected': {
            bgcolor: 'primary.main',
            color: '#fff',
            '&:hover': { bgcolor: 'primary.dark' },
          },
        },
      }}
    >
      <ToggleButton value="en">
        <Box display="flex" alignItems="center" gap={0.5}>
          <Typography fontSize="0.9rem">🇺🇸</Typography>
          <Typography fontSize="0.8rem" fontWeight={500}>EN</Typography>
        </Box>
      </ToggleButton>
      <ToggleButton value="ar">
        <Box display="flex" alignItems="center" gap={0.5}>
          <Typography fontSize="0.9rem">🇸🇦</Typography>
          <Typography fontSize="0.8rem" fontWeight={500}>عر</Typography>
        </Box>
      </ToggleButton>
    </ToggleButtonGroup>
  );
};

export default LanguageSwitcher;
