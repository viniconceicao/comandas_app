import React from 'react';
import { TextField, Box, Typography } from '@mui/material';

const EnhancedTextField = ({
  label, field, error, helperText, placeholder, title, autoFocus, maskFn, maxLength, digitsMax, type = 'text', multiline = false, rows
}) => {
  const handleChange = (e) => {
    const v = e.target.value;
    if (maskFn) field.onChange(maskFn(v)); else field.onChange(v);
  };

  const valueStr = field.value ? String(field.value) : '';
  const remaining = typeof maxLength === 'number' ? maxLength - valueStr.length : null;
  const remainingDigits = typeof digitsMax === 'number' ? digitsMax - (valueStr.replace(/\D/g, '').length) : null;

  return (
    <Box>
      <TextField
        {...field}
        label={label}
        fullWidth
        margin="normal"
        placeholder={placeholder}
        title={title}
        autoFocus={autoFocus}
        onChange={handleChange}
        value={field.value}
        error={!!error}
        helperText={error ? helperText : undefined}
        inputProps={maxLength ? { maxLength } : {}}
        type={type}
        multiline={multiline}
        rows={rows}
      />
      {digitsMax ? (
        <Typography variant="caption" sx={{ color: (remainingDigits < 0) ? 'error.main' : 'text.secondary', display: 'block', textAlign: 'right', mt: 0.5 }}>
          {remainingDigits} dígitos restantes
        </Typography>
      ) : remaining !== null && (
        <Typography variant="caption" sx={{ color: remaining < 0 ? 'error.main' : 'text.secondary', display: 'block', textAlign: 'right', mt: 0.5 }}>
          {remaining} caracteres restantes
        </Typography>
      )}
    </Box>
  );
};

export default EnhancedTextField;
