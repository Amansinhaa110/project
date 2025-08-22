import React, { useState } from 'react';

function App() {
  // Initialize state with employee data
  const [employees, setEmployees] = useState([
    { id: 1, name: 'John Doe', age: 32, salary: 50000, designation: 'Developer' },
    { id: 2, name: 'Jane Smith', age: 28, salary: 60000, designation: 'Designer' },
    { id: 3, name: 'Mike Johnson', age: 45, salary: 75000, designation: 'Manager' },
    { id: 4, name: 'Sarah Williams', age: 36, salary: 55000, designation: 'QA Engineer' }
  ]);

  // State for form inputs
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    salary: '',
    designation: ''
  });

  // State for editing
  const [editingId, setEditingId] = useState(null);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Add a new employee
  const addEmployee = () => {
    if (!formData.name || !formData.age || !formData.salary || !formData.designation) {
      alert('Please fill all fields');
      return;
    }

    const newEmployee = {
      id: employees.length > 0 ? Math.max(...employees.map(e => e.id)) + 1 : 1,
      ...formData,
      age: parseInt(formData.age),
      salary: parseInt(formData.salary)
    };

    setEmployees([...employees, newEmployee]);
    setFormData({ name: '', age: '', salary: '', designation: '' });
  };

  // Start editing an employee
  const startEditing = (employee) => {
    setEditingId(employee.id);
    setFormData({
      name: employee.name,
      age: employee.age,
      salary: employee.salary,
      designation: employee.designation
    });
  };

  // Save edited employee
  const saveEmployee = () => {
    if (!formData.name || !formData.age || !formData.salary || !formData.designation) {
      alert('Please fill all fields');
      return;
    }

    const updatedEmployees = employees.map(emp => {
      if (emp.id === editingId) {
        return {
          ...emp,
          name: formData.name,
          age: parseInt(formData.age),
          salary: parseInt(formData.salary),
          designation: formData.designation
        };
      }
      return emp;
    });

    setEmployees(updatedEmployees);
    setEditingId(null);
    setFormData({ name: '', age: '', salary: '', designation: '' });
  };

  // Delete an employee
  const deleteEmployee = (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      setEmployees(employees.filter(emp => emp.id !== id));
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>Employee Management System</h1>
      
      {/* Employee Form */}
      <div style={{ backgroundColor: '#f5f5f5', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
        <h2>{editingId ? 'Edit Employee' : 'Add New Employee'}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleInputChange}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
          />
          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleInputChange}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
          />
          <input
            type="number"
            name="salary"
            placeholder="Salary"
            value={formData.salary}
            onChange={handleInputChange}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
          />
          <input
            type="text"
            name="designation"
            placeholder="Designation"
            value={formData.designation}
            onChange={handleInputChange}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
          />
        </div>
        <button
          onClick={editingId ? saveEmployee : addEmployee}
          style={{
            marginTop: '10px',
            padding: '10px 15px',
            backgroundColor: editingId ? '#4CAF50' : '#2196F3',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {editingId ? 'Save Changes' : 'Add Employee'}
        </button>
        {editingId && (
          <button
            onClick={() => {
              setEditingId(null);
              setFormData({ name: '', age: '', salary: '', designation: '' });
            }}
            style={{
              marginTop: '10px',
              marginLeft: '10px',
              padding: '10px 15px',
              backgroundColor: '#f44336',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Cancel
          </button>
        )}
      </div>

      {/* Employee List */}
      <div>
        <h2>Employee List</h2>
        {employees.length === 0 ? (
          <p style={{ textAlign: 'center', padding: '20px' }}>No employees found</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '15px' }}>
            {employees.map(employee => (
              <div
                key={employee.id}
                style={{
                  padding: '15px',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  backgroundColor: '#fff',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}
              >
                <h3 style={{ marginTop: 0, color: '#333' }}>{employee.name}</h3>
                <p><strong>Age:</strong> {employee.age}</p>
                <p><strong>Salary:</strong> ${employee.salary.toLocaleString()}</p>
                <p><strong>Designation:</strong> {employee.designation}</p>
                <div style={{ marginTop: '15px' }}>
                  <button
                    onClick={() => startEditing(employee)}
                    style={{
                      padding: '8px 12px',
                      backgroundColor: '#FFC107',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      marginRight: '10px'
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteEmployee(employee.id)}
                    style={{
                      padding: '8px 12px',
                      backgroundColor: '#f44336',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;