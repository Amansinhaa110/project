import React, { useState } from 'react';

function App() {
  // Initialize state with a product object
  const [product, setProduct] = useState({
    id: 1,
    name: 'Laptop',
    price: 999.99,
    category: 'Electronics',
    inStock: true,
    description: 'A high-performance laptop for professionals',
    rating: 4.5
  });

  // State for editing mode
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(product.name);
  const [editPrice, setEditPrice] = useState(product.price);

  // Function to update product properties
  const updateProduct = () => {
    setProduct({
      ...product,
      name: editName,
      price: parseFloat(editPrice)
    });
    setIsEditing(false);
  };

  // Function to cancel editing
  const cancelEdit = () => {
    setEditName(product.name);
    setEditPrice(product.price);
    setIsEditing(false);
  };

  return (
    <div style={{ 
      padding: '20px', 
      fontFamily: 'Arial, sans-serif', 
      maxWidth: '600px', 
      margin: '0 auto',
      backgroundColor: '#f9f9f9',
      minHeight: '100vh'
    }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>Product Management</h1>
      
      {isEditing ? (
        // Edit Mode
        <div style={{ 
          backgroundColor: 'white', 
          padding: '20px', 
          borderRadius: '8px', 
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          marginBottom: '20px'
        }}>
          <h2 style={{ color: '#4CAF50' }}>Edit Product</h2>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Product Name:
            </label>
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              style={{ 
                width: '100%', 
                padding: '8px', 
                borderRadius: '4px', 
                border: '1px solid #ddd',
                boxSizing: 'border-box'
              }}
            />
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Price:
            </label>
            <input
              type="number"
              value={editPrice}
              onChange={(e) => setEditPrice(e.target.value)}
              style={{ 
                width: '100%', 
                padding: '8px', 
                borderRadius: '4px', 
                border: '1px solid #ddd',
                boxSizing: 'border-box'
              }}
            />
          </div>
          
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={updateProduct}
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
              Save Changes
            </button>
            
            <button
              onClick={cancelEdit}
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
              Cancel
            </button>
          </div>
        </div>
      ) : (
        // Display Mode
        <div style={{ 
          backgroundColor: 'white', 
          padding: '20px', 
          borderRadius: '8px', 
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          marginBottom: '20px'
        }}>
          <h2 style={{ color: '#2196F3', marginTop: 0 }}>Product Details</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div style={{ fontWeight: 'bold' }}>ID:</div>
            <div>{product.id}</div>
            
            <div style={{ fontWeight: 'bold' }}>Name:</div>
            <div>{product.name}</div>
            
            <div style={{ fontWeight: 'bold' }}>Price:</div>
            <div>${product.price.toFixed(2)}</div>
            
            <div style={{ fontWeight: 'bold' }}>Category:</div>
            <div>{product.category}</div>
            
            <div style={{ fontWeight: 'bold' }}>In Stock:</div>
            <div>{product.inStock ? 'Yes' : 'No'}</div>
            
            <div style={{ fontWeight: 'bold' }}>Description:</div>
            <div>{product.description}</div>
            
            <div style={{ fontWeight: 'bold' }}>Rating:</div>
            <div>{product.rating} / 5</div>
          </div>
          
          <button
            onClick={() => setIsEditing(true)}
            style={{
              marginTop: '15px',
              padding: '10px 15px',
              backgroundColor: '#2196F3',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              width: '100%'
            }}
          >
            Edit Product
          </button>
        </div>
      )}
      
      <div style={{ 
        backgroundColor: '#e8f5e9', 
        padding: '15px', 
        borderRadius: '8px',
        borderLeft: '4px solid #4CAF50'
      }}>
        <h3 style={{ marginTop: 0, color: '#2e7d32' }}>How This Works:</h3>
        <ul style={{ marginBottom: 0 }}>
          <li>The product data is stored in React state</li>
          <li>Click "Edit Product" to update the name and price</li>
          <li>Changes are applied using the setProduct function</li>
          <li>The UI automatically updates to reflect state changes</li>
        </ul>
      </div>
    </div>
  );
}

export default App;