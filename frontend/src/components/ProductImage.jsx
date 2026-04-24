import React, { useState } from 'react';

// Uses Unsplash Source for keyword-based product images (no API key needed)
export default function ProductImage({ name, category }) {
  const [errored, setErrored] = useState(false);

  // Build a focused search query: item name + category hint
  const query = encodeURIComponent(`${name} ${category === 'General' ? 'food grocery' : category}`);
  const src = `https://source.unsplash.com/80x80/?${query}`;

  if (errored) {
    return (
      <div className="product-img-fallback" title={name}>
        🛒
      </div>
    );
  }

  return (
    <img
      className="product-img"
      src={src}
      alt={name}
      onError={() => setErrored(true)}
      loading="lazy"
    />
  );
}
