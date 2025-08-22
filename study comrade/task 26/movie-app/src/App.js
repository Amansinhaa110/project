import React, { useState, useEffect, useMemo } from 'react';
import { BrowserRouter as Router, Route, Routes, Link, useParams, useNavigate } from 'react-router-dom';
import './App.css';

// Home Component
function Home() {
  return (
    <div className="page-container">
      <h1>Welcome to MovieDB</h1>
      <p>Your ultimate destination for movie information and reviews.</p>
      <div className="featured-movies">
        <h2>Featured Movies</h2>
        <div className="movie-grid">
          <div className="movie-card">
            <img src="https://via.placeholder.com/200x300/007bff/ffffff?text=Avengers" alt="Avengers" />
            <h3>Avengers: Endgame</h3>
            <button className="book-btn">Book Tickets</button>
          </div>
          <div className="movie-card">
            <img src="https://via.placeholder.com/200x300/28a745/ffffff?text=Joker" alt="Joker" />
            <h3>Joker</h3>
            <button className="book-btn">Book Tickets</button>
          </div>
          <div className="movie-card">
            <img src="https://via.placeholder.com/200x300/dc3545/ffffff?text=Inception" alt="Inception" />
            <h3>Inception</h3>
            <button className="book-btn">Book Tickets</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// About Component with Carousel
function About() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const teamMembers = [
    {
      name: "John Doe",
      role: "Founder & CEO",
      bio: "John has over 10 years of experience in the film industry.",
      image: "https://via.placeholder.com/150/007bff/ffffff?text=JD"
    },
    {
      name: "Jane Smith",
      role: "Lead Developer",
      bio: "Jane is passionate about creating seamless user experiences.",
      image: "https://via.placeholder.com/150/28a745/ffffff?text=JS"
    },
    {
      name: "Mike Johnson",
      role: "Content Curator",
      bio: "Mike has an encyclopedic knowledge of cinema history.",
      image: "https://via.placeholder.com/150/dc3545/ffffff?text=MJ"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % teamMembers.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [teamMembers.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % teamMembers.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + teamMembers.length) % teamMembers.length);
  };

  return (
    <div className="page-container">
      <h1>About Our Team</h1>
      <p>We are a passionate group of movie enthusiasts dedicated to bringing you the best movie information.</p>
      
      <div className="carousel">
        <div className="carousel-inner">
          {teamMembers.map((member, index) => (
            <div 
              key={index} 
              className={`carousel-item ${index === currentSlide ? 'active' : ''}`}
            >
              <img src={member.image} alt={member.name} />
              <div className="carousel-caption">
                <h3>{member.name}</h3>
                <p className="role">{member.role}</p>
                <p>{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
        <button className="carousel-control prev" onClick={prevSlide}>&#10094;</button>
        <button className="carousel-control next" onClick={nextSlide}>&#10095;</button>
      </div>
      
      <div className="team-info">
        <h2>Our Mission</h2>
        <p>Our mission is to provide comprehensive and accurate information about movies to help users discover new films and learn more about their favorites.</p>
        
        <h2>What We Do</h2>
        <p>We curate movie information, provide reviews, and offer recommendations based on your preferences.</p>
      </div>
    </div>
  );
}

// Contact Component with Form
function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="page-container">
      <h1>Contact Us</h1>
      <p>Have questions or feedback? Reach out to us using the form below.</p>
      
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="message">Message:</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="5"
            required
          ></textarea>
        </div>
        
        <button type="submit" className="submit-btn">Send Message</button>
      </form>
      
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Thank You!</h2>
            <p>Your message has been submitted successfully.</p>
            <p>We'll get back to you soon.</p>
            <button onClick={closeModal} className="close-btn">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

// Movies Component - Fetches and displays movies with booking option
function Movies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingModal, setBookingModal] = useState({ show: false, movie: null });
  const navigate = useNavigate();

  // Sample movie data with images and names
  const movieData = useMemo(() => [
    {
      id: 1,
      title: "Avengers: Endgame",
      thumbnailUrl: "https://via.placeholder.com/150/007bff/ffffff?text=Avengers",
      description: "The Avengers must figure out a way to bring back their vanquished allies for an epic showdown with Thanos."
    },
    {
      id: 2,
      title: "Joker",
      thumbnailUrl: "https://via.placeholder.com/150/28a745/ffffff?text=Joker",
      description: "A mentally troubled stand-up comedian embarks on a downward spiral that leads to the creation of an iconic villain."
    },
    {
      id: 3,
      title: "Inception",
      thumbnailUrl: "https://via.placeholder.com/150/dc3545/ffffff?text=Inception",
      description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O."
    },
    {
      id: 4,
      title: "The Dark Knight",
      thumbnailUrl: "https://via.placeholder.com/150/ffc107/000000?text=Dark+Knight",
      description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice."
    },
    {
      id: 5,
      title: "Pulp Fiction",
      thumbnailUrl: "https://via.placeholder.com/150/6f42c1/ffffff?text=Pulp+Fiction",
      description: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption."
    },
    {
      id: 6,
      title: "The Shawshank Redemption",
      thumbnailUrl: "https://via.placeholder.com/150/20c997/ffffff?text=Shawshank",
      description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency."
    }
  ], []);

  useEffect(() => {
    // Simulate API call with timeout
    const timer = setTimeout(() => {
      setMovies(movieData);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [movieData]);

  const handleMovieClick = (movieId) => {
    navigate(`/movie/${movieId}`);
  };

  const handleBookTicket = (movie, e) => {
    e.stopPropagation(); // Prevent triggering the movie click event
    setBookingModal({ show: true, movie });
  };

  const closeBookingModal = () => {
    setBookingModal({ show: false, movie: null });
  };

  const confirmBooking = () => {
    alert(`Ticket booked for ${bookingModal.movie.title}!`);
    closeBookingModal();
  };

  if (loading) return <div className="page-container">Loading movies...</div>;

  return (
    <div className="page-container">
      <h1>Movie Collection</h1>
      <p>Browse our collection of movies. Click on a movie to see details or book tickets.</p>
      
      <div className="movie-grid">
        {movies.map(movie => (
          <div 
            key={movie.id} 
            className="movie-card"
            onClick={() => handleMovieClick(movie.id)}
          >
            <img src={movie.thumbnailUrl} alt={movie.title} />
            <h3>{movie.title}</h3>
            <button 
              className="book-btn"
              onClick={(e) => handleBookTicket(movie, e)}
            >
              Book Tickets
            </button>
          </div>
        ))}
      </div>

      {bookingModal.show && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Book Tickets for {bookingModal.movie.title}</h2>
            <div className="booking-form">
              <div className="form-group">
                <label>Name:</label>
                <input type="text" placeholder="Your name" />
              </div>
              <div className="form-group">
                <label>Email:</label>
                <input type="email" placeholder="Your email" />
              </div>
              <div className="form-group">
                <label>Number of Tickets:</label>
                <select>
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4</option>
                  <option>5</option>
                </select>
              </div>
              <div className="form-group">
                <label>Showtime:</label>
                <select>
                  <option>10:00 AM</option>
                  <option>1:30 PM</option>
                  <option>5:00 PM</option>
                  <option>8:30 PM</option>
                </select>
              </div>
            </div>
            <div className="modal-actions">
              <button onClick={confirmBooking} className="confirm-btn">Confirm Booking</button>
              <button onClick={closeBookingModal} className="close-btn">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Sample movie data for MovieDetail component
const movieDetailData = {
  1: {
    id: 1,
    title: "Avengers: Endgame",
    image: "https://via.placeholder.com/300/007bff/ffffff?text=Avengers",
    description: "The Avengers must figure out a way to bring back their vanquished allies for an epic showdown with Thanos.",
    rating: "4.8/5",
    duration: "3h 1min",
    genre: "Action, Adventure, Sci-Fi",
    director: "Anthony Russo, Joe Russo",
    cast: "Robert Downey Jr., Chris Evans, Mark Ruffalo"
  },
  2: {
    id: 2,
    title: "Joker",
    image: "https://via.placeholder.com/300/28a745/ffffff?text=Joker",
    description: "A mentally troubled stand-up comedian embarks on a downward spiral that leads to the creation of an iconic villain.",
    rating: "4.5/5",
    duration: "2h 2min",
    genre: "Crime, Drama, Thriller",
    director: "Todd Phillips",
    cast: "Joaquin Phoenix, Robert De Niro, Zazie Beetz"
  },
  3: {
    id: 3,
    title: "Inception",
    image: "https://via.placeholder.com/300/dc3545/ffffff?text=Inception",
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    rating: "4.7/5",
    duration: "2h 28min",
    genre: "Action, Adventure, Sci-Fi",
    director: "Christopher Nolan",
    cast: "Leonardo DiCaprio, Joseph Gordon-Levitt, Ellen Page"
  }
};

// MovieDetail Component - Shows details of a single movie
function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBooking, setShowBooking] = useState(false);

  useEffect(() => {
    // Simulate API call with timeout
    const timer = setTimeout(() => {
      const movie = movieDetailData[id];
      if (movie) {
        setMovie(movie);
      }
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [id]);

  const handleBookTicket = () => {
    setShowBooking(true);
  };

  const confirmBooking = () => {
    alert(`Ticket booked for ${movie.title}!`);
    setShowBooking(false);
  };

  if (loading) return <div className="page-container">Loading movie details...</div>;
  if (!movie) return <div className="page-container">Movie not found</div>;

  return (
    <div className="page-container">
      <div className="movie-detail">
        <img src={movie.image} alt={movie.title} />
        <div className="movie-info">
          <h1>{movie.title}</h1>
          <p><strong>Rating:</strong> {movie.rating}</p>
          <p><strong>Duration:</strong> {movie.duration}</p>
          <p><strong>Genre:</strong> {movie.genre}</p>
          <p><strong>Director:</strong> {movie.director}</p>
          <p><strong>Cast:</strong> {movie.cast}</p>
          <p><strong>Description:</strong> {movie.description}</p>
          <button className="book-btn" onClick={handleBookTicket}>Book Tickets</button>
        </div>
      </div>

      {showBooking && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Book Tickets for {movie.title}</h2>
            <div className="booking-form">
              <div className="form-group">
                <label>Name:</label>
                <input type="text" placeholder="Your name" />
              </div>
              <div className="form-group">
                <label>Email:</label>
                <input type="email" placeholder="Your email" />
              </div>
              <div className="form-group">
                <label>Number of Tickets:</label>
                <select>
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4</option>
                  <option>5</option>
                </select>
              </div>
              <div className="form-group">
                <label>Showtime:</label>
                <select>
                  <option>10:00 AM</option>
                  <option>1:30 PM</option>
                  <option>5:00 PM</option>
                  <option>8:30 PM</option>
                </select>
              </div>
            </div>
            <div className="modal-actions">
              <button onClick={confirmBooking} className="confirm-btn">Confirm Booking</button>
              <button onClick={() => setShowBooking(false)} className="close-btn">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Navigation Component
function Navigation() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          MovieDB
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-link">About</Link>
          </li>
          <li className="nav-item">
            <Link to="/movies" className="nav-link">Movies</Link>
          </li>
          <li className="nav-item">
            <Link to="/contact" className="nav-link">Contact</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

// Main App Component
function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;