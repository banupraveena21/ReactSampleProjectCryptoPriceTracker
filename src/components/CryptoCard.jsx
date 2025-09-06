import React from 'react';

export default function CryptoCard({ name, price }) {
  return (
    <div className="bg-white dark:bg-gray-800 text-black dark:text-white p-4 rounded shadow w-full sm:w-1/3">
      <h2 className="text-lg font-bold mb-2">{name}</h2>
      <p className="text-xl font-semibold">${price}</p>
    </div>
  );
}
