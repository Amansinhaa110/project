import React, { useState, useEffect } from 'react';

function PostDetail() {
  // State for post data, loading status, and errors
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect hook to fetch data when component mounts
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
        
        if (!response.ok) {
          throw new Error('Failed to fetch post');
        }
        
        const data = await response.json();
        setPost(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchPost();
  }, []); // Empty dependency array means this runs once on mount

  // Display loading state
  if (loading) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Loading post...</h2>
      </div>
    );
  }

  // Display error state
  if (error) {
    return (
      <div style={{ padding: '20px', textAlign: 'center', color: 'red' }}>
        <h2>Error: {error}</h2>
      </div>
    );
  }

  // Display post data
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>Post Details</h1>
      <div style={{ 
        padding: '20px', 
        border: '1px solid #ddd', 
        borderRadius: '8px',
        backgroundColor: '#f9f9f9'
      }}>
        <h2>{post.title}</h2>
        <p style={{ lineHeight: '1.6' }}>{post.body}</p>
        <div style={{ marginTop: '20px', color: '#666' }}>
          <p><strong>User ID:</strong> {post.userId}</p>
          <p><strong>Post ID:</strong> {post.id}</p>
        </div>
      </div>
    </div>
  );
}

export default PostDetail;