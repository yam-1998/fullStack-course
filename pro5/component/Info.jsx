import React from 'react';
import '../css/login.css';
function Info() {
    const user= JSON.parse(localStorage.getItem('user'));
    return (
        <div className='login-container'>
            <h1>name: {user.name}</h1>
            <h1>phone: {user.phone}</h1>
            <h1>email: {user.email}</h1>
            <h1>street: {user.address.street}</h1>
            <h1>city: {user.address.city}</h1>
        </div>
    );
}

export default Info;
