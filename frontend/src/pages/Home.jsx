import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import ProductCard from '../components/ProductCard';
import { FiSearch, FiFilter } from 'react-icons/fi';
import './Home.css';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [productsRes, categoriesRes] = await Promise.all([
        api.get('/products'),
        api.get('/categories')
      ]);
      setProducts(productsRes.data);
      setCategories(categoriesRes.data);
    } catch (error) {
      console.error('Failed to fetch data', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!search.trim()) {
      fetchData();
      return;
    }
    setLoading(true);
    try {
      const res = await api.get(`/products/search?keyword=${search}`);
      setProducts(res.data);
    } catch (error) {
      console.error('Search failed', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = async (categoryName) => {
    setSelectedCategory(categoryName);
    setLoading(true);
    try {
      let url = '/products';
      if (categoryName) {
        url = `/products/filter?brand=${categoryName}`;
      }
      const res = await api.get(url);
      setProducts(res.data);
    } catch (error) {
      console.error('Filter failed', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-container animate-fade-in">
      {/* Hero Section */}
      <section className="hero-section glass-panel">
        <div className="hero-content">
          <h1 className="heading-gradient">Discover the Future of Computing</h1>
          <p>Explore our premium collection of high-performance laptops designed for professionals and gamers.</p>
          
          <form onSubmit={handleSearch} className="search-bar">
            <input 
              type="text" 
              placeholder="Search laptops..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-btn"><FiSearch /></button>
          </form>
        </div>
      </section>

      {/* Main Content */}
      <div className="main-content">
        {/* Sidebar Filters */}
        <aside className="filters-sidebar glass">
          <div className="filters-header">
            <FiFilter /> 
            <h3>Categories</h3>
          </div>
          <ul className="category-list">
            <li 
              className={!selectedCategory ? 'active' : ''} 
              onClick={() => handleFilter('')}
            >
              All Brands
            </li>
            {categories.map(cat => (
              <li 
                key={cat.id} 
                className={selectedCategory === cat.name ? 'active' : ''}
                onClick={() => handleFilter(cat.name)}
              >
                {cat.name}
              </li>
            ))}
          </ul>
        </aside>

        {/* Product Grid */}
        <section className="products-section">
          <h2 className="section-title">
            {selectedCategory ? `${selectedCategory} Laptops` : 'All Laptops'}
            <span className="badge badge-info" style={{marginLeft: 10}}>{products.length} found</span>
          </h2>
          
          {loading ? (
            <div className="loading-state">Loading products...</div>
          ) : products.length > 0 ? (
            <div className="products-grid">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state glass">
              <p>No products found matching your criteria.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Home;
