import React from 'react';

class SignupForm extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      age: '',
      dob: '',
      contact: '',
      email: '',
      password: '',
      errors: {},
      isSubmitted: false
    };
  }

  handleInputChange = (event) => {
    const { name, value } = event.target;
    this.setState({
      [name]: value
    });
  };

  validateForm = () => {
    const { name, age, dob, contact, email, password } = this.state;
    let errors = {};
    let isValid = true;

    // Name validation
    if (!name.trim()) {
      errors.name = 'Name is required';
      isValid = false;
    }

    // Age validation
    if (!age) {
      errors.age = 'Age is required';
      isValid = false;
    } else if (isNaN(age) || age < 1 || age > 120) {
      errors.age = 'Age must be a valid number between 1 and 120';
      isValid = false;
    }

    // Date of Birth validation
    if (!dob) {
      errors.dob = 'Date of Birth is required';
      isValid = false;
    } else {
      const dobDate = new Date(dob);
      const today = new Date();
      if (dobDate >= today) {
        errors.dob = 'Date of Birth must be in the past';
        isValid = false;
      }
    }

    // Contact validation
    if (!contact) {
      errors.contact = 'Contact number is required';
      isValid = false;
    } else if (!/^\d{10}$/.test(contact)) {
      errors.contact = 'Contact number must be 10 digits';
      isValid = false;
    }

    // Email validation
    if (!email) {
      errors.email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = 'Email is invalid';
      isValid = false;
    }

    // Password validation
    if (!password) {
      errors.password = 'Password is required';
      isValid = false;
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    this.setState({ errors });
    return isValid;
  };

  handleSubmit = (event) => {
    event.preventDefault();
    if (this.validateForm()) {
      // Form is valid, show success message
      this.setState({ isSubmitted: true });
      
      // You can submit the form data to an API here
      console.log('Form submitted:', this.state);
    }
  };

  render() {
    const { errors, isSubmitted } = this.state;

    return (
      <div style={{ 
        maxWidth: '500px', 
        margin: '50px auto', 
        padding: '20px', 
        border: '1px solid #ddd', 
        borderRadius: '8px',
        fontFamily: 'Arial, sans-serif'
      }}>
        <h2 style={{ textAlign: 'center', color: '#333' }}>Signup Form</h2>
        
        {isSubmitted ? (
          <div style={{
            padding: '15px',
            backgroundColor: '#d4edda',
            color: '#155724',
            borderRadius: '4px',
            marginBottom: '20px',
            textAlign: 'center'
          }}>
            Form submitted successfully!
          </div>
        ) : null}
        
        <form onSubmit={this.handleSubmit}>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Name:
            </label>
            <input
              type="text"
              name="name"
              value={this.state.name}
              onChange={this.handleInputChange}
              style={{ 
                width: '100%', 
                padding: '8px', 
                borderRadius: '4px', 
                border: errors.name ? '1px solid red' : '1px solid #ddd',
                boxSizing: 'border-box'
              }}
            />
            {errors.name && <span style={{ color: 'red', fontSize: '14px' }}>{errors.name}</span>}
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Age:
            </label>
            <input
              type="number"
              name="age"
              value={this.state.age}
              onChange={this.handleInputChange}
              style={{ 
                width: '100%', 
                padding: '8px', 
                borderRadius: '4px', 
                border: errors.age ? '1px solid red' : '1px solid #ddd',
                boxSizing: 'border-box'
              }}
            />
            {errors.age && <span style={{ color: 'red', fontSize: '14px' }}>{errors.age}</span>}
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Date of Birth:
            </label>
            <input
              type="date"
              name="dob"
              value={this.state.dob}
              onChange={this.handleInputChange}
              style={{ 
                width: '100%', 
                padding: '8px', 
                borderRadius: '4px', 
                border: errors.dob ? '1px solid red' : '1px solid #ddd',
                boxSizing: 'border-box'
              }}
            />
            {errors.dob && <span style={{ color: 'red', fontSize: '14px' }}>{errors.dob}</span>}
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Contact:
            </label>
            <input
              type="tel"
              name="contact"
              value={this.state.contact}
              onChange={this.handleInputChange}
              style={{ 
                width: '100%', 
                padding: '8px', 
                borderRadius: '4px', 
                border: errors.contact ? '1px solid red' : '1px solid #ddd',
                boxSizing: 'border-box'
              }}
            />
            {errors.contact && <span style={{ color: 'red', fontSize: '14px' }}>{errors.contact}</span>}
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Email:
            </label>
            <input
              type="email"
              name="email"
              value={this.state.email}
              onChange={this.handleInputChange}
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
              name="password"
              value={this.state.password}
              onChange={this.handleInputChange}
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
          
          <button
            type="submit"
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            Sign Up
          </button>
        </form>
      </div>
    );
  }
}

export default SignupForm;