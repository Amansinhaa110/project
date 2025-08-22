import React, { useState, useEffect } from 'react';

function LoginForm() {
  // State for form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // State for validation errors
  const [errors, setErrors] = useState({});
  
  // State for form submission
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // State for user data display
  const [userData, setUserData] = useState(null);
  
  // State for component lifecycle demonstration
  const [lifecycleLog, setLifecycleLog] = useState([]);

  // Add log entry for lifecycle demonstration
  const addLogEntry = (message) => {
    setLifecycleLog(prevLog => [...prevLog, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  // useEffect for component lifecycle demonstration
  useEffect(() => {
    // Component did mount
    addLogEntry('Component mounted');
    
    // Component will unmount
    return () => {
      addLogEntry('Component will unmount');
    };
  }, []);

  useEffect(() => {
    // This effect runs on every render
    addLogEntry('Component rendered');
  });

  useEffect(() => {
    // This effect runs only when email changes
    if (email) {
      addLogEntry(`Email field changed to: ${email}`);
    }
  }, [email]);

  useEffect(() => {
    // This effect runs only when password changes
    if (password) {
      addLogEntry(`Password field changed to: ${'*'.repeat(password.length)}`);
    }
  }, [password]);

  // Email validation regex
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  // Password validation (at least 6 characters)
  const validatePassword = (password) => {
    return password.length >= 6;
  };

  // Form validation
  const validateForm = () => {
    const newErrors = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (!validatePassword(password)) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    addLogEntry('Form submission attempted');
    
    if (validateForm()) {
      setIsSubmitted(true);
      setUserData({ email, password });
      addLogEntry('Form submitted successfully');
    } else {
      addLogEntry('Form validation failed');
    }
  };

  // Handle input changes
  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  // Reset form
  const handleReset = () => {
    setEmail('');
    setPassword('');
    setErrors({});
    setIsSubmitted(false);
    setUserData(null);
    addLogEntry('Form reset');
  };

  return (
    <div style={{ 
      maxWidth: '500px', 
      margin: '50px auto', 
      padding: '20px', 
      border: '1px solid #ddd', 
      borderRadius: '8px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>Login Form</h2>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Email:
          </label>
          <input
            type="email"
            value={email}
            onChange={handleEmailChange}
            style={{ 
              width: '100%', 
              padding: '8px', 
              borderRadius: '4px', 
              border: errors.email ? '1px solid red' : '1px solid #ddd',
              boxSizing: 'border-box'
            }}
          />
          {errors.email && <span style={{ color: 'red', fontSize: '14px' }}>{errors.email}</span>}
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Password:
          </label>
          <input
            type="password"
            value={password}
            onChange={handlePasswordChange}
            style={{ 
              width: '100%', 
              padding: '8px', 
              borderRadius: '4px', 
              border: errors.password ? '1px solid red' : '1px solid #ddd',
              boxSizing: 'border-box'
            }}
          />
          {errors.password && <span style={{ color: 'red', fontSize: '14px' }}>{errors.password}</span>}
        </div>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="submit"
            style={{
              flex: 1,
              padding: '10px',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Login
          </button>
          
          <button
            type="button"
            onClick={handleReset}
            style={{
              flex: 1,
              padding: '10px',
              backgroundColor: '#f44336',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Reset
          </button>
        </div>
      </form>
      
      {/* Conditional rendering for success message */}
      {isSubmitted && (
        <div style={{
          padding: '15px',
          backgroundColor: '#d4edda',
          color: '#155724',
          borderRadius: '4px',
          marginTop: '20px',
          textAlign: 'center'
        }}>
          Login successful! Form submitted.
        </div>
      )}
      
      {/* Display user data if form is submitted */}
      {userData && (
        <div style={{ marginTop: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '4px' }}>
          <h3 style={{ marginTop: 0 }}>User Entered Data:</h3>
          <p><strong>Email:</strong> {userData.email}</p>
          <p><strong>Password:</strong> {userData.password.replace(/./g, '*')}</p>
        </div>
      )}
      
      {/* Component lifecycle demonstration */}
      <div style={{ marginTop: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '4px' }}>
        <h3 style={{ marginTop: 0 }}>Component Lifecycle Log:</h3>
        <div style={{ maxHeight: '200px', overflowY: 'auto', backgroundColor: '#f5f5f5', padding: '10px', borderRadius: '4px' }}>
          {lifecycleLog.map((log, index) => (
            <div key={index} style={{ marginBottom: '5px', fontSize: '12px', fontFamily: 'monospace' }}>
              {log}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LoginForm;