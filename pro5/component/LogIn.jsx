import { useNavigate } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../css/login.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');//React creates a variable for me and a function that knows how to update it
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    // Fetch the users data from the API
    const response = await axios.get('https://jsonplaceholder.typicode.com/users');
    const users = response.data;
    // Find the user with the matching username and password
    const user = users.find((user) => user.username === username && user.address.geo.lat.slice(-4) === password);
    if (user) {
      // Save the authorized user to local storage
      localStorage.setItem('user', JSON.stringify(user));
      // Navigate to the application page
      navigate(`/Users/${user.id}`)
    } else {
      alert('Invalid username or password');
    }
  };

  return (
    <div className='login-container'>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label>Username:</label>
          {/* Update the username state variable when the input value changes */}
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
        </div>
        <div>
          <label>Password:</label>
          {/* Update the password state variable when the input value changes */}
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;