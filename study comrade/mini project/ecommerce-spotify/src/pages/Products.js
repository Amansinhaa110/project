import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

const Products = () => {
  const dispatch = useDispatch();
  
  const products = [
    {
      id: 1,
      title: "Noise Cancelling Headphones",
      artist: "AudioTech",
      price: 199.99,
      image: "https://via.placeholder.com/300/1DB954/FFFFFF?text=Headphones",
      description: "Premium noise cancelling headphones with exceptional sound quality.",
      type: "headphones"
    },
    {
      id: 2,
      title: "Wireless Earbuds",
      artist: "SoundBeats",
      price: 129.99,
      image: "https://via.placeholder.com/300/1DB954/FFFFFF?text=Earbuds",
      description: "True wireless earbuds with long battery life and premium sound.",
      type: "earbuds"
    },
    {
      id: 3,
      title: "Vinyl Record Player",
      artist: "VintageAudio",
      price: 249.99,
      image: "https://via.placeholder.com/300/1DB954/FFFFFF?text=Record+Player",
      description: "Classic vinyl record player with modern connectivity options.",
      type: "player"
    },
    {
      id: 4,
      title: "Bluetooth Speaker",
      artist: "BoomAudio",
      price: 89.99,
      image: "https://via.placeholder.com/300/1DB954/FFFFFF?text=Speaker",
      description: "Portable Bluetooth speaker with 360° sound and waterproof design.",
      type: "speaker"
    },
    {
      id: 5,
      title: "Studio Monitor Headphones",
      artist: "ProSound",
      price: 159.99,
      image: "https://via.placeholder.com/300/1DB954/FFFFFF?text=Studio+Headphones",
      description: "Professional studio headphones for accurate audio monitoring.",
      type: "headphones"
    },
    {
      id: 6,
      title: "Smart Home Speaker",
      artist: "TechVoice",
      price: 119.99,
      image: "https://via.placeholder.com/300/1DB954/FFFFFF?text=Smart+Speaker",
      description: "Voice-controlled smart speaker with premium sound quality.",
      type: "speaker"
    }
  ];

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  return (
    <div className="products-page">
      <h2 className="section-title">All Products</h2>
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <Link to={`/product/${product.id}`}>
              <img src={product.image} alt={product.title} className="product-image" />
              <h3 className="product-title">{product.title}</h3>
              <p className="product-artist">{product.artist}</p>
              <p className="product-price">${product.price.toFixed(2)}</p>
            </Link>
            <button 
              className="btn" 
              onClick={() => handleAddToCart(product)}
              style={{ marginTop: '16px', width: '100%' }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;