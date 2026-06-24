import { useNavigate, Link, useParams } from 'react-router-dom';
import React, { useState } from 'react';
import '../css/login.css';

function Users() {
  const { iduser } = useParams();
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));  
  const navigate = useNavigate();

  function handleLog() {
    // Remove the authorized user from local storage
    localStorage.removeItem('user');
    // Navigate to the login page
    navigate('/');
  }

  return (
    <div className='login-container'>
      <div>
        {/* Display the user's name */}
        <h2>Hello {user.name}</h2>
        <ul>
          <li>
            
            <Link to={`/users/${iduser}/Posts`}>Posts</Link>
          </li>
          <li>
           
            <Link to={`/users/${iduser}/Todos`}>Todos</Link>
          </li>
          <li>
          
            <Link to={`/users/${iduser}/Info`}>Info</Link>
          </li>
          <li>
          
            <Link to={`/users/${iduser}/Album`}>Albums</Link>
          </li>
          
          <button onClick={handleLog}>Logout</button>
        </ul>
      </div>
    </div>
  );
}

export default Users;