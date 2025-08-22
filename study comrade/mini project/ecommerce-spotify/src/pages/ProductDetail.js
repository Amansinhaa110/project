import React from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  
  const products = {
    1: {
      id: 1,
      title: "Noise Cancelling Headphones",
      artist: "AudioTech",
      price: 199.99,
      image: "https://via.placeholder.com/400/1DB954/FFFFFF?text=Headphones",
      description: "Experience music like never before with our premium noise cancelling headphones. Featuring advanced noise cancellation technology, these headphones provide an immersive listening experience by blocking out ambient noise. With exceptional sound quality, comfortable ear cushions, and a long-lasting battery, these are the perfect headphones for music lovers and audiophiles.",
      features: [
        "Active noise cancellation",
        "30-hour battery life",
        "Premium sound quality",
        "Comfortable over-ear design",
        "Bluetooth 5.0 connectivity"
      ],
      type: "headphones"
    },
    2: {
      id: 2,
      title: "Wireless Earbuds",
      artist: "SoundBeats",
      price: 129.99,
      image: "https://via.placeholder.com/400/1DB954/FFFFFF?text=Earbuds",
      description: "Enjoy true wireless freedom with our premium earbuds. These earbuds offer exceptional sound quality, secure fit, and long battery life. Perfect for workouts, commuting, or just everyday listening.",
      features: [
        "True wireless design",
        "24-hour total battery life",
        "IPX5 water resistance",
        "Secure fit for active use",
        "Touch controls"
      ],
      type: "earbuds"
    },
    3: {
      id: 3,
      title: "Vinyl Record Player",
      artist: "VintageAudio",
      price: 249.99,
      image: "https://via.placeholder.com/400/1DB954/FFFFFF?text=Record+Player",
      description: "Rediscover the warm, rich sound of vinyl with our modern record player. Combining classic aesthetics with modern technology, this player delivers exceptional audio quality while maintaining the nostalgic experience of vinyl records.",
      features: [
        "Belt-driven turntable",
        "Built-in preamp",
        "Bluetooth connectivity",
        "3-speed operation (33, 45, 78 RPM)",
        "Dust cover included"
      ],
      type: "player"
    },
    4: {
      id: 4,
      title: "Bluetooth Speaker",
      artist: "BoomAudio",
      price: 89.99,
      image: "https://via.placeholder.com/400/1DB954/FFFFFF?text=Speaker",
      description: "Take your music anywhere with our portable Bluetooth speaker. With 360° sound, waterproof design, and long battery life, this speaker is perfect for parties, beach days, or just listening at home.",
      features: [
        "360° surround sound",
        "IP67 waterproof rating",
        "12-hour battery life",
        "Party pairing mode",
        "Built-in microphone for calls"
      ],
      type: "speaker"
    }
  };

  const product = products[id];

  if (!product) {
    return <div className="page-container">Product not found</div>;
  }

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <div className="product-detail">
      <img src={product.image} alt={product.title} className="detail-image" />
      <div className="detail-info">
        <h1 className="detail-title">{product.title}</h1>
        <p className="detail-artist">By {product.artist}</p>
        <p className="detail-price">${product.price.toFixed(2)}</p>
        <p className="detail-description">{product.description}</p>
        
        <h3>Features:</h3>
        <ul>
          {product.features.map((feature, index) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>
        
        <button className="btn" onClick={handleAddToCart} style={{ marginTop: '24px' }}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;