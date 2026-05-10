import React, { useEffect, useState } from 'react';
import { Box, Typography, Chip } from '@mui/material';

const DateClock = ({ locale = 'pt-BR' }) => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const dateStr = new Intl.DateTimeFormat(locale, {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  }).format(now);

  const timeStr = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(now);

  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
      <Box>
        <Typography variant="subtitle2" sx={{ textTransform: 'capitalize', color: 'text.secondary' }}>{dateStr}</Typography>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>{timeStr}</Typography>
      </Box>
      <Chip label={tz} size="small" sx={{ bgcolor: 'rgba(255,255,255,0.04)', color: 'text.secondary' }} />
    </Box>
  );
};

export default DateClock;
