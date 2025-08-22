import React, { Component } from 'react';
import { BrowserRouter as Router, Route, Link, Switch } from 'react-router-dom'; // Removed withRouter

// Higher-Order Component for logging
const withLogger = (WrappedComponent) => {
  return class extends Component {
    componentDidMount() {
      console.log(`Component ${WrappedComponent.name} mounted`);
    }

    componentWillUnmount() {
      console.log(`Component ${WrappedComponent.name} will unmount`);
    }

    render() {
      return <WrappedComponent {...this.props} />;
    }
  };
};

// Home Component
class Home extends Component {
  render() {
    return (
      <div style={{ padding: '20px' }}>
        <h2>Home Page</h2>
        <p>Welcome to the React API Data Fetching Example Aman</p>
        <p>Navigate to the Posts page to see the data fetched from JSONPlaceholder API.</p>
      </div>
    );
  }
}

// Posts Component with API data fetching
class Posts extends Component {
  constructor(props) {
    super(props);
    this.state = {
      posts: [],
      loading: true,
      error: null
    };
    // Create a ref for the list container
    this.listRef = React.createRef();
  }

  async componentDidMount() {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts/');
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();
      // Get only the first 5 posts
      this.setState({ 
        posts: data.slice(0, 5),
        loading: false 
      });
    } catch (error) {
      this.setState({ 
        error: error.message,
        loading: false 
      });
    }
  }

  // Method to scroll to the list (demonstrating refs)
  scrollToList = () => {
    if (this.listRef.current) {
      this.listRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  render() {
    const { posts, loading, error } = this.state;

    if (loading) {
      return <div>Loading posts...</div>;
    }

    if (error) {
      return <div>Error: {error}</div>;
    }

    return (
      <div style={{ padding: '20px' }}>
        <h2 ref={this.listRef}>Posts</h2>
        <button onClick={this.scrollToList} style={{ marginBottom: '20px' }}>
          Scroll to List
        </button>
        {/* Using Fragment to group elements without adding extra nodes */}
        <React.Fragment>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {posts.map(post => (
              <li key={post.id} style={{ 
                marginBottom: '20px', 
                padding: '15px', 
                border: '1px solid #ddd', 
                borderRadius: '5px' 
              }}>
                <h3>{post.title}</h3>
                <p>{post.body}</p>
                <Link to={`/post/${post.id}`}>View Details</Link>
              </li>
            ))}
          </ul>
        </React.Fragment>
      </div>
    );
  }
}

// PostDetail Component for individual post view
class PostDetail extends Component {
  constructor(props) {
    super(props);
    this.state = {
      post: null,
      loading: true,
      error: null
    };
  }

  async componentDidMount() {
    const { id } = this.props.match.params;
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
      if (!response.ok) {
        throw new Error('Failed to fetch post');
      }
      const data = await response.json();
      this.setState({ 
        post: data,
        loading: false 
      });
    } catch (error) {
      this.setState({ 
        error: error.message,
        loading: false 
      });
    }
  }

  render() {
    const { post, loading, error } = this.state;

    if (loading) {
      return <div>Loading post...</div>;
    }

    if (error) {
      return <div>Error: {error}</div>;
    }

    return (
      <div style={{ padding: '20px' }}>
        <Link to="/posts">Back to Posts</Link>
        <h2>{post.title}</h2>
        <p>{post.body}</p>
        <p><strong>User ID:</strong> {post.userId}</p>
        <p><strong>Post ID:</strong> {post.id}</p>
      </div>
    );
  }
}

// Apply HOC to Posts component
const PostsWithLogger = withLogger(Posts);

// Navigation Component
const Navigation = () => {
  return (
    <nav style={{ padding: '10px 20px', backgroundColor: '#f5f5f5', borderBottom: '1px solid #ddd' }}>
      <ul style={{ listStyle: 'none', display: 'flex', gap: '20px', margin: 0, padding: 0 }}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/posts">Posts</Link></li>
      </ul>
    </nav>
  );
};

// Main App Component
class App extends Component {
  render() {
    return (
      <Router>
        <div className="App">
          <Navigation />
          <Switch>
            <Route path="/" exact component={Home} />
            <Route path="/posts" exact component={PostsWithLogger} />
            <Route path="/post/:id" component={PostDetail} />
          </Switch>
        </div>
      </Router>
    );
  }
}

export default App;