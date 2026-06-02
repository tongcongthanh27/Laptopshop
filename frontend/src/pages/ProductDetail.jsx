import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';
import { FiShoppingCart, FiMinus, FiPlus, FiCpu, FiHardDrive } from 'react-icons/fi';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [images, setImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const [productRes, imagesRes] = await Promise.all([
          api.get(`/products/${id}`),
          api.get(`/products/${id}/images`)
        ]);
        setProduct(productRes.data);
        setImages(imagesRes.data);
        if (imagesRes.data.length > 0) {
          setSelectedImage(imagesRes.data[0].imageUrl);
        }
      } catch (error) {
        console.error('Failed to fetch product details', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProductDetails();
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    try {
      await api.post('/cart/add', { productId: product.id, quantity });
      alert('Added to cart successfully!');
    } catch (error) {
      console.error('Failed to add to cart', error);
      alert('Failed to add to cart');
    }
  };

  if (loading) return <div className="loading-state">Loading product details...</div>;
  if (!product) return <div className="empty-state glass">Product not found.</div>;

  return (
    <div className="product-detail-container animate-fade-in">
      <div className="product-layout">
        {/* Image Gallery */}
        <div className="product-gallery glass">
          <div className="main-image-wrapper">
            {selectedImage ? (
              <img src={selectedImage} alt={product.name} className="main-image" />
            ) : (
              <div className="no-image">No Image Available</div>
            )}
          </div>
          <div className="thumbnail-list">
            {images.map(img => (
              <div 
                key={img.id} 
                className={`thumbnail-wrapper ${selectedImage === img.imageUrl ? 'active' : ''}`}
                onClick={() => setSelectedImage(img.imageUrl)}
              >
                <img src={img.imageUrl} alt="thumbnail" className="thumbnail" />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="product-info glass-panel">
          <div className="badge badge-info">{product.category?.name}</div>
          <h1 className="product-title">{product.name}</h1>
          <div className="product-price">${product.price?.toLocaleString()}</div>
          
          <p className="product-description">{product.description}</p>
          
          <div className="product-specs">
            <div className="spec-item">
              <FiHardDrive className="spec-icon" />
              <span>{product.ram}GB RAM</span>
            </div>
            <div className="spec-item">
              <FiCpu className="spec-icon" />
              <span>{product.cpu}</span>
            </div>
          </div>

          <div className="product-stock">
            <span className={product.quantity > 0 ? "text-success" : "text-danger"}>
              {product.quantity > 0 ? `In Stock (${product.quantity} available)` : 'Out of Stock'}
            </span>
          </div>

          <div className="add-to-cart-section">
            <div className="quantity-selector">
              <button 
                className="qty-btn" 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              ><FiMinus /></button>
              <span className="qty-value">{quantity}</span>
              <button 
                className="qty-btn" 
                onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}
                disabled={quantity >= product.quantity}
              ><FiPlus /></button>
            </div>
            
            <button 
              className="btn btn-primary add-cart-btn" 
              onClick={handleAddToCart}
              disabled={product.quantity === 0}
            >
              <FiShoppingCart /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
