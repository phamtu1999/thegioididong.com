import React, { useState, useEffect } from 'react';
import { formatCurrency, parseCurrency } from '@/lib/formatters';

interface CurrencyInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  value?: number | string;
  onChange?: (value: number) => void;
  showCurrency?: boolean;
}

export function CurrencyInput({ 
  value, 
  onChange, 
  showCurrency = true,
  className = '',
  ...props 
}: CurrencyInputProps) {
  const [displayValue, setDisplayValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (!isFocused) {
      const numValue = typeof value === 'string' ? parseFloat(value) : value;
      if (numValue !== undefined && numValue !== null && !isNaN(numValue)) {
        setDisplayValue(formatCurrency(numValue, false));
      } else {
        setDisplayValue('');
      }
    }
  }, [value, isFocused]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    
    // Allow only numbers and dots
    const cleaned = inputValue.replace(/[^\d.]/g, '');
    
    setDisplayValue(cleaned);
    
    // Parse and send numeric value to parent
    const numericValue = parseCurrency(cleaned);
    onChange?.(numericValue);
  };

  const handleFocus = () => {
    setIsFocused(true);
    // Remove formatting on focus for easier editing
    const numValue = typeof value === 'string' ? parseFloat(value) : value;
    if (numValue !== undefined && numValue !== null && !isNaN(numValue)) {
      setDisplayValue(numValue.toString());
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    // Reformat on blur
    const numValue = parseCurrency(displayValue);
    setDisplayValue(formatCurrency(numValue, false));
  };

  return (
    <div className="relative">
      <input
        {...props}
        type="text"
        value={displayValue}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className={`w-full ${showCurrency ? 'pr-8' : ''} ${className}`}
      />
      {showCurrency && (
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
          ₫
        </span>
      )}
    </div>
  );
}
