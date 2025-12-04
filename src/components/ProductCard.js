import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product, onEdit, onDelete }) => {
  if (!product) return null;

  return (
    <div className="product-card">
      <div className="product-image-container">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name || 'Product'} className="product-image" />
        ) : (
          <div className="product-image-placeholder">No Image</div>
        )}
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name || 'Unnamed Product'}</h3>
        <p className="product-category">{product.category || 'Uncategorized'}</p>
        <p className="product-description">{product.description || 'No description available'}</p>
        <div className="product-details">
          <span className="product-price">${(parseFloat(product.price) || 0).toFixed(2)}</span>
          <span className={`product-stock ${(product.stock || 0) > 0 ? 'in-stock' : 'out-of-stock'}`}>
            {(product.stock || 0) > 0 ? `In Stock: ${product.stock}` : 'Out of Stock'}
          </span>
        </div>
        <div className="product-actions">
          <button onClick={() => onEdit(product)} className="edit-button">
            Edit
          </button>
          <button onClick={() => onDelete(product.id)} className="delete-button">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

