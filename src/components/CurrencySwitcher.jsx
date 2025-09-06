import { useCurrency } from '../context/CurrencyContext';

export default function CurrencySwitcher() {
  const { currency, changeCurrency } = useCurrency();

  return (
    <select
      value={currency}
      onChange={(e) => changeCurrency(e.target.value)}
      className="p-2 rounded border dark:bg-gray-700 dark:text-white"
    >
      <option value="USD">USD ($)</option>
      <option value="INR">INR (₹)</option>
      <option value="GBP">GBP (£)</option>
    </select>
  );
}
