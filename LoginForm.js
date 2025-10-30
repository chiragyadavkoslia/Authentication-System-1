import React, { useState } from 'react';

function LoginForm() {
  // Local state for form fields
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload

    if (!username || !password) {
      setError('⚠️ Please fill in both username and password.');
      return;
    }

    // Clear error if inputs are valid
    setError('');

    // Log entered data
    console.log('Username:', username);
    console.log('Password:', password);

    // Optionally reset the form
    setUsername('');
    setPassword('');
  };

  return (
    <div style={styles.container}>
      <h2>🔐 Login Form</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Login</button>
      </form>

      {/* Validation message */}
      {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
    </div>
  );
}

// Basic inline styles for layout
const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: '100px',
    fontFamily: 'Arial',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    width: '250px',
  },
  input: {
    padding: '10px',
    margin: '5px 0',
    fontSize: '16px',
  },
  button: {
    padding: '10px',
    marginTop: '10px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
    fontSize: '16px',
  },
};

export default LoginForm;
