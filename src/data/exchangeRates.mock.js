export const exchangeRatesMock = [
  // USD → INR
  { id: 1, baseCurrency: "USD", targetCurrency: "INR", rate: 83.12, date: "2026-01-01", provider: "OpenExchangeRates" },
  { id: 2, baseCurrency: "USD", targetCurrency: "INR", rate: 83.05, date: "2026-01-02", provider: "Fixer" },
  { id: 3, baseCurrency: "USD", targetCurrency: "INR", rate: 83.21, date: "2026-01-03", provider: "CurrencyLayer" },
  { id: 4, baseCurrency: "USD", targetCurrency: "INR", rate: 83.45, date: "2026-01-04", provider: "OpenExchangeRates" },

  // USD → EUR
  { id: 5, baseCurrency: "USD", targetCurrency: "EUR", rate: 0.92, date: "2026-01-01", provider: "Fixer" },
  { id: 6, baseCurrency: "USD", targetCurrency: "EUR", rate: 0.921, date: "2026-01-02", provider: "CurrencyLayer" },
  { id: 7, baseCurrency: "USD", targetCurrency: "EUR", rate: 0.919, date: "2026-01-03", provider: "OpenExchangeRates" },
  { id: 8, baseCurrency: "USD", targetCurrency: "EUR", rate: 0.923, date: "2026-01-04", provider: "Fixer" },

  // GBP → INR
  { id: 9, baseCurrency: "GBP", targetCurrency: "INR", rate: 104.55, date: "2026-01-01", provider: "OpenExchangeRates" },
  { id: 10, baseCurrency: "GBP", targetCurrency: "INR", rate: 104.80, date: "2026-01-02", provider: "Fixer" },
  { id: 11, baseCurrency: "GBP", targetCurrency: "INR", rate: 105.10, date: "2026-01-03", provider: "CurrencyLayer" },

  // EUR → USD
  { id: 12, baseCurrency: "EUR", targetCurrency: "USD", rate: 1.09, date: "2026-01-01", provider: "Fixer" },
  { id: 13, baseCurrency: "EUR", targetCurrency: "USD", rate: 1.088, date: "2026-01-02", provider: "OpenExchangeRates" },
  { id: 14, baseCurrency: "EUR", targetCurrency: "USD", rate: 1.092, date: "2026-01-03", provider: "CurrencyLayer" },

  // EUR → INR
  { id: 15, baseCurrency: "EUR", targetCurrency: "INR", rate: 90.15, date: "2026-01-01", provider: "Fixer" },
  { id: 16, baseCurrency: "EUR", targetCurrency: "INR", rate: 90.40, date: "2026-01-02", provider: "OpenExchangeRates" },
  { id: 17, baseCurrency: "EUR", targetCurrency: "INR", rate: 90.32, date: "2026-01-03", provider: "CurrencyLayer" },

  // USD → GBP
  { id: 18, baseCurrency: "USD", targetCurrency: "GBP", rate: 0.79, date: "2026-01-01", provider: "Fixer" },
  { id: 19, baseCurrency: "USD", targetCurrency: "GBP", rate: 0.791, date: "2026-01-02", provider: "OpenExchangeRates" },

  // AUD → USD
  { id: 20, baseCurrency: "AUD", targetCurrency: "USD", rate: 0.67, date: "2026-01-01", provider: "CurrencyLayer" },
  { id: 21, baseCurrency: "AUD", targetCurrency: "USD", rate: 0.671, date: "2026-01-02", provider: "Fixer" },

  // CAD → USD
  { id: 22, baseCurrency: "CAD", targetCurrency: "USD", rate: 0.74, date: "2026-01-01", provider: "OpenExchangeRates" },
  { id: 23, baseCurrency: "CAD", targetCurrency: "USD", rate: 0.742, date: "2026-01-02", provider: "Fixer" },

  // JPY → USD
  { id: 24, baseCurrency: "JPY", targetCurrency: "USD", rate: 0.0068, date: "2026-01-01", provider: "CurrencyLayer" },
  { id: 25, baseCurrency: "JPY", targetCurrency: "USD", rate: 0.0069, date: "2026-01-02", provider: "OpenExchangeRates" },

  // CHF → EUR
  { id: 26, baseCurrency: "CHF", targetCurrency: "EUR", rate: 1.03, date: "2026-01-01", provider: "Fixer" },
  { id: 27, baseCurrency: "CHF", targetCurrency: "EUR", rate: 1.031, date: "2026-01-02", provider: "CurrencyLayer" },

  // SGD → INR
  { id: 28, baseCurrency: "SGD", targetCurrency: "INR", rate: 61.5, date: "2026-01-01", provider: "OpenExchangeRates" },
  { id: 29, baseCurrency: "SGD", targetCurrency: "INR", rate: 61.7, date: "2026-01-02", provider: "Fixer" },

  // NZD → USD
  { id: 30, baseCurrency: "NZD", targetCurrency: "USD", rate: 0.62, date: "2026-01-01", provider: "CurrencyLayer" },
  { id: 31, baseCurrency: "NZD", targetCurrency: "USD", rate: 0.621, date: "2026-01-02", provider: "OpenExchangeRates" },

  // Extra dates for pagination testing
  { id: 32, baseCurrency: "USD", targetCurrency: "INR", rate: 83.55, date: "2026-01-05", provider: "Fixer" },
  { id: 33, baseCurrency: "USD", targetCurrency: "EUR", rate: 0.925, date: "2026-01-05", provider: "OpenExchangeRates" },
  { id: 34, baseCurrency: "GBP", targetCurrency: "USD", rate: 1.26, date: "2026-01-05", provider: "CurrencyLayer" },
  { id: 35, baseCurrency: "EUR", targetCurrency: "GBP", rate: 0.86, date: "2026-01-05", provider: "Fixer" },
];
