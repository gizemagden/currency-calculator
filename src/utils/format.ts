import currencies from '../constants/currencies.json';

const decimalsByCode = new Map(currencies.map((currency) => [currency.code, currency.decimalDigits]));

/** A converted value, rounded to the currency's own number of decimals. */
export const formatAmount = (value: number, code: string) => {
  const decimals = decimalsByCode.get(code) ?? 2;
  const size = Math.abs(value);
  // Below one, keep four significant digits, so small values don't round away.
  const maxDecimals = size > 0 && size < 1
    ? Math.max(decimals, 3 - Math.floor(Math.log10(size)))
    : decimals;

  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: maxDecimals,
  }).format(value);
};
