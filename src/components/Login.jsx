import React, { useState } from 'react';

export default function Login({ onLogin }) {
    const [form, setForm] = useState({ username: '', password: ''});
    
    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch('http://localhost:5000/login', {
            method: 'POST',
            headers: { 'content-Type': 'application/json' },
            body: JSON.stringify(form)
        });
        const data = await res.json();
        if (res.ok) {
            localStorage.setItem('token', data.access_token);
            onLogin();
        } else {
            alert(data.msg);
        }
    };
    
    return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      <input
        className="w-full mb-2 p-2 border"
        type="text"
        name="username"
        placeholder="Username"
        onChange={handleChange}
      />
      <input
        className="w-full mb-2 p-2 border"
        type="password"
        name="password"
        placeholder="Password"
        onChange={handleChange}
      />
      <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">Login</button>
    </form>
  );
}