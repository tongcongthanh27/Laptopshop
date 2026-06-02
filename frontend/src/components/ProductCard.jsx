import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart } from 'react-icons/fi';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  // Try to get first image, otherwise use a placeholder
  const imageUrl = product.images && product.images.length > 0 
    ? product.images[0].imageUrl 
    : 'https://via.placeholder.com/300x200?text=No+Image';

  return (
    <div className="product-card glass">
      <div className="card-img-wrapper">
        <img src={imageUrl} alt={product.name} className="card-img" />
        <div className="card-badge">{product.category?.name}</div>
      </div>
      <div className="card-content">
        <h3 className="card-title" title={product.name}>
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <div className="card-specs">
          <span>{product.ram}GB RAM</span>
          <span>•</span>
          <span>{product.cpu}</span>
        </div>
        <div className="card-footer">
          <div className="card-price">${product.price?.toLocaleString()}</div>
          <Link to={`/product/${product.id}`} className="btn btn-primary card-btn">
            <FiShoppingCart />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
