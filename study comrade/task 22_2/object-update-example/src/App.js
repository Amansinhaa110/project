import React, { useState } from 'react';

function App() {
  // Initialize state with an object
  const [user, setUser] = useState({
    name: 'John Doe',
    age: 30,
    email: 'john.doe@example.com',
    occupation: 'Software Developer',
    status: 'Active'
  });

  // Function to update two properties of the object
  const updateUser = () => {
    setUser(prevUser => ({
      ...prevUser, // Copy all existing properties
      name: 'Jane Smith', // Update first property
      occupation: 'Product Manager' // Update second property
    }));
  };

  // Function to reset the object to its initial state
  const resetUser = () => {
    setUser({
      name: 'John Doe',
      age: 30,
      email: 'john.doe@example.com',
      occupation: 'Software Developer',
      status: 'Active'
    });
  };

  return (
    <div style={{ 
      padding: '20px', 
      fontFamily: 'Arial, sans-serif', 
      maxWidth: '600px', 
      margin: '0 auto',
      backgroundColor: '#f5f5f5',
      minHeight: '100vh'
    }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>Object Property Update Example</h1>
      
      <div style={{ 
        backgroundColor: 'white', 
        padding: '20px', 
        borderRadius: '8px', 
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        marginBottom: '20px'
      }}>
        <h2 style={{ color: '#2196F3', marginTop: 0 }}>User Information</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <div style={{ fontWeight: 'bold' }}>Name:</div>
          <div>{user.name}</div>
          
          <div style={{ fontWeight: 'bold' }}>Age:</div>
          <div>{user.age}</div>
          
          <div style={{ fontWeight: 'bold' }}>Email:</div>
          <div>{user.email}</div>
          
          <div style={{ fontWeight: 'bold' }}>Occupation:</div>
          <div>{user.occupation}</div>
          
          <div style={{ fontWeight: 'bold' }}>Status:</div>
          <div>{user.status}</div>
        </div>
        
        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <button
            onClick={updateUser}
            style={{
              padding: '10px 15px',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              flex: 1
            }}
          >
            Update User (Name & Occupation)
          </button>
          
          <button
            onClick={resetUser}
            style={{
              padding: '10px 15px',
              backgroundColor: '#f44336',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              flex: 1
            }}
          >
            Reset User
          </button>
        </div>
      </div>
      
      <div style={{ 
        backgroundColor: '#e8f5e9', 
        padding: '15px', 
        borderRadius: '8px',
        borderLeft: '4px solid #4CAF50'
      }}>
        <h3 style={{ marginTop: 0, color: '#2e7d32' }}>How This Works:</h3>
        <ul style={{ marginBottom: 0 }}>
          <li>The user data is stored as an object in React state</li>
          <li>Clicking "Update User" changes the name and occupation properties</li>
          <li>The setUser function creates a new object with the updated values</li>
          <li>The spread operator (...) copies all existing properties</li>
          <li>React automatically re-renders the component when state changes</li>
        </ul>
      </div>
    </div>
  );
}

export default App;