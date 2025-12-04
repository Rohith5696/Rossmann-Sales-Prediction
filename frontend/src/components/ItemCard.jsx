import React from 'react';
import { useApp } from '../context/AppContext';

const ItemCard = ({ item }) => {
  const { addToCart } = useApp();

  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 flex flex-col justify-between h-full">
      <div>
        <h5 className="font-semibold mb-1">{item.name}</h5>
        {item.description && (
          <p className="text-sm text-gray-500 mb-2">{item.description}</p>
        )}
        <p className="fw-bold mb-1">₹ {item.price}</p>
        <p className="text-xs text-gray-400">
          {item.category || 'General'} ·{' '}
          {item.isAvailable ? 'Available' : 'Not available'}
        </p>
      </div>
      <button
        disabled={!item.isAvailable}
        onClick={() => addToCart(item)}
        className="mt-3 btn btn-sm btn-primary w-100"
      >
        {item.isAvailable ? 'Add to Cart' : 'Unavailable'}
      </button>
    </div>
  );
};

export default ItemCard;
