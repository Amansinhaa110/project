import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setPlaylist } from '../store/playerSlice';

const Home = () => {
  const dispatch = useDispatch();
  
  const featuredProducts = [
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
    }
  ];

  const featuredTracks = [
    {
      id: 101,
      title: "Summer Vibes",
      artist: "DJ Sunny",
      image: "https://via.placeholder.com/300/1DB954/FFFFFF?text=Summer+Vibes",
      duration: 217,
      audio: "https://example.com/audio/summer_vibes.mp3"
    },
    {
      id: 102,
      title: "Night Drive",
      artist: "Midnight Cruisers",
      image: "https://via.placeholder.com/300/1DB954/FFFFFF?text=Night+Drive",
      duration: 183,
      audio: "https://example.com/audio/night_drive.mp3"
    },
    {
      id: 103,
      title: "Morning Coffee",
      artist: "Acoustic Brew",
      image: "https://via.placeholder.com/300/1DB954/FFFFFF?text=Morning+Coffee",
      duration: 156,
      audio: "https://example.com/audio/morning_coffee.mp3"
    }
  ];

  const handlePlayFeatured = () => {
    dispatch(setPlaylist(featuredTracks));
  };

  return (
    <div>
      <section className="hero">
        <h1>Welcome to SoundShop</h1>
        <p>Your destination for premium audio equipment and music</p>
        <button className="btn" onClick={handlePlayFeatured}>Play Featured Tracks</button>
      </section>
      
      <section className="featured-section">
        <h2 className="section-title">Featured Products</h2>
        <div className="products-grid">
          {featuredProducts.map(product => (
            <Link to={`/product/${product.id}`} key={product.id} className="product-card">
              <img src={product.image} alt={product.title} className="product-image" />
              <h3 className="product-title">{product.title}</h3>
              <p className="product-artist">{product.artist}</p>
              <p className="product-price">${product.price.toFixed(2)}</p>
            </Link>
          ))}
        </div>
      </section>
      
      <section className="featured-section">
        <h2 className="section-title">Featured Tracks</h2>
        <div className="products-grid">
          {featuredTracks.map(track => (
            <div key={track.id} className="product-card">
              <img src={track.image} alt={track.title} className="product-image" />
              <h3 className="product-title">{track.title}</h3>
              <p className="product-artist">{track.artist}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;