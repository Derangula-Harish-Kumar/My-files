import React, { useState } from 'react';

const RealWorldForm = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: '',
    agreement: false,
    gender: ''
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = (name, value) => {
    let error = '';

    switch (name) {
      case 'username':
        if (value.length < 3) error = 'Username must be at least 3 characters';
        break;

      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) error = 'Enter valid email';
        break;

      case 'password':
        if (value.length < 8) error = 'Password must be 8 characters';
        else if (!/(?=.*[0-9])/.test(value)) error = 'Must contain a number';
        break;

      case 'role':
        if (!value) error = 'Select a role';
        break;

      case 'gender':
        if (!value) error = 'Select gender';
        break;

      case 'agreement':
        if (!value) error = 'Accept terms';
        break;

      default:
        break;
    }

    return error;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === 'checkbox' ? checked : value;

    setFormData({ ...formData, [name]: fieldValue });

    if (touched[name]) {
      setErrors({ ...errors, [name]: validate(name, fieldValue) });
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched({ ...touched, [name]: true });
    setErrors({ ...errors, [name]: validate(name, value) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validate(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setTouched(
        Object.keys(formData).reduce((acc, key) => {
          acc[key] = true;
          return acc;
        }, {})
      );
      return;
    }

    console.log('Submitted Data:', formData);
    alert('Form submitted successfully!');
  };

  return (
    <div style={{ maxWidth: '400px', margin: '40px auto', fontFamily: 'Arial' }}>
      <h2>Create Account</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div style={fieldStyle}>
          <label>Username</label>
          <input
            name="username"
            value={formData.username}
            onChange={handleChange}
            onBlur={handleBlur}
            style={inputStyle(errors.username)}
          />
          {touched.username && errors.username && (
            <span style={errorStyle}>{errors.username}</span>
          )}
        </div>

        <div style={fieldStyle}>
          <label>Email</label>
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            style={inputStyle(errors.email)}
          />
          {touched.email && errors.email && (
            <span style={errorStyle}>{errors.email}</span>
          )}
        </div>

        <div style={fieldStyle}>
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            style={inputStyle(errors.password)}
          />
          {touched.password && errors.password && (
            <span style={errorStyle}>{errors.password}</span>
          )}
        </div>

        <div style={fieldStyle}>
          <label>Role</label>
          <select
            name="role"
            onChange={handleChange}
            onBlur={handleBlur}
            style={inputStyle(errors.role)}
          >
            <option value="">Select role</option>
            <option value="developer">Developer</option>
            <option value="designer">Designer</option>
          </select>
          {touched.role && errors.role && (
            <span style={errorStyle}>{errors.role}</span>
          )}
        </div>

        <div style={fieldStyle}>
          <label>Gender</label>
          <div>
            <input
              type="radio"
              name="gender"
              value="male"
              onChange={handleChange}
            /> Male
            <input
              type="radio"
              name="gender"
              value="female"
              onChange={handleChange}
              style={{ marginLeft: '10px' }}
            /> Female
          </div>
          {touched.gender && errors.gender && (
            <span style={errorStyle}>{errors.gender}</span>
          )}
        </div>

        <div style={fieldStyle}>
          <label>
            <input
              type="checkbox"
              name="agreement"
              checked={formData.agreement}
              onChange={handleChange}
            /> I agree to terms
          </label>
          {touched.agreement && errors.agreement && (
            <span style={errorStyle}>{errors.agreement}</span>
          )}
        </div>

        <button type="submit" style={buttonStyle}>
          Register
        </button>
      </form>
    </div>
  );
};

const fieldStyle = {
  marginBottom: '15px',
  display: 'flex',
  flexDirection: 'column'
};

const errorStyle = {
  color: 'red',
  fontSize: '12px',
  marginTop: '5px'
};

const inputStyle = (error) => ({
  padding: '8px',
  borderRadius: '4px',
  border: `1px solid ${error ? 'red' : '#ccc'}`
});

const buttonStyle = {
  padding: '10px',
  backgroundColor: '#007bff',
  color: '#fff',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer'
};

export default RealWorldForm;
