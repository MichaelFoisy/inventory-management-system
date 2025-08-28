import React, { useState } from 'react';

export default function Register({ onRegister }) {
  const [form, setForm] = useState({
    username: '',
    password: '',
    role: 'staff' // default role
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch('http://localhost:5000/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    const data = await res.json();

    if (res.ok) {
      setMessage('✅ Registration successful! You can now log in.');
      setForm({ username: '', password: '', role: 'staff' });
      if (onRegister) onRegister(); // Optional callback
    } else {
      setMessage(`❌ ${data.msg || 'Registration failed'}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 bg-white shadow rounded mt-4">
      <h2 className="text-xl font-bold mb-4">Register</h2>

      {message && <p className="mb-4 text-sm text-center">{message}</p>}

      <input
        type="text"
        name="username"
        placeholder="Username"
        className="w-full mb-2 p-2 border"
        value={form.username}
        onChange={handleChange}
        required
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        className="w-full mb-2 p-2 border"
        value={form.password}
        onChange={handleChange}
        required
      />

      <select
        name="role"
        className="w-full mb-4 p-2 border"
        value={form.role}
        onChange={handleChange}
      >
        <option value="staff">Staff</option>
        <option value="admin">Admin</option>
      </select>

      <button
        type="submit"
        className="w-full bg-green-600 text-white py-2 rounded"
      >
        Register
      </button>
    </form>
  );
}
