import React from 'react';
import { FaStar } from 'react-icons/fa';

const Favorites = ({ favorites, onToggleFavorite }) => {
  return (
    <div>
      {favorites.length > 0 ? (
        favorites.map((fav, index) => (
          <div key={index} className="flex items-center justify-between border-b py-2">
            <span className="text-sm text-gray-700">{fav.item}</span>
            <button
              onClick={() => onToggleFavorite(fav.item, fav.section)}
              className="p-1 rounded-full border-2 border-yellow-500 text-yellow-500"
            >
              <FaStar className="fill-current" />
            </button>
          </div>
        ))
      ) : (
        <p className="text-sm text-gray-500">No favorites selected</p>
      )}
    </div>
  );
};

export default Favorites;
