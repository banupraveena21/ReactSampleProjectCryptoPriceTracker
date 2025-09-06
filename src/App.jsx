import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useCurrency } from './context/CurrencyContext'
import { useFetch } from './hooks/useFetch'
import CryptoCard from './components/CryptoCard'
import CurrencySwitcher from './components/CurrencySwitcher'

const coinList = ['bitcoin', 'ethereum', 'dogecoin'];

function App() {
  const { currency } = useCurrency();

  const url = `https://api.coingecko.com/api/v3/simple/price?ids=${coinList.join(
    ','
  )}&vs_currencies=${currency.toLowerCase()}`;

  const { data, loading, error } = useFetch(url, 10000); // Auto-refresh every 10 sec

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-black text-gray-900 dark:text-white p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Crypto Price Tracker</h1>
          <CurrencySwitcher />
        </div>

        {loading && <p>Loading prices...</p>}
        {error && <p className="text-red-500">Error: {error}</p>}

        <div className="flex flex-col sm:flex-row gap-4">
          {data &&
            coinList.map((coin) => (
              <CryptoCard
                key={coin}
                name={coin.toUpperCase()}
                price={data[coin][currency.toLowerCase()]}
              />
            ))}
        </div>
      </div>
    </div>
  );
}

export default App;