import React, { createContext, useContext, useState, useEffect } from 'react';

type CurrencyCode = 'USD' | 'AUD' | 'GBP';

interface CurrencyContextType {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  formatPrice: (amountInUSD: number) => string;
  convertPrice: (amountInUSD: number) => number;
  symbol: string;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

const RATES: Record<CurrencyCode, number> = {
  USD: 1,
  AUD: 1.52,
  GBP: 0.79,
};

const SYMBOLS: Record<CurrencyCode, string> = {
  USD: '$',
  AUD: 'A$',
  GBP: '£',
};

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');

  const formatPrice = (amountInUSD: number) => {
    const rate = RATES[currency];
    const value = amountInUSD * rate;
    return `${SYMBOLS[currency]}${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const convertPrice = (amountInUSD: number) => {
    return amountInUSD * RATES[currency];
  };

  return (
    <CurrencyContext.Provider value={{ 
      currency, 
      setCurrency, 
      formatPrice, 
      convertPrice,
      symbol: SYMBOLS[currency] 
    }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error('useCurrency must be used within a CurrencyProvider');
  return context;
};