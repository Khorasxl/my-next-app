'use client';

import { useState } from 'react';

export default function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setLiked((prev) => !prev)}
      className={`shrink-0 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
        liked
          ? 'bg-pink-600 text-white hover:bg-pink-700'
          : 'bg-gray-100 text-gray-700 hover:bg-pink-100 hover:text-pink-700'
      }`}
    >
      {liked ? '💖 กดแล้ว ' : '🤍 กดใจ'}
    </button>
  );
}