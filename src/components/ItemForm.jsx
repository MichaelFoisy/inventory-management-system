import React, { useState } from 'react';

export default function ItemForm({ onAdd }) {
  const [item, setItem] = useState({
    name: '',
    quantity: '',
    category: '',
    supplier: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setItem((prev) => ({
      ...prev,
      [name]: name === 'quantity' ? parseInt(value) || '' : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitting item:', item); // ✅ DEBUG
    if (!item.name || item.quantity === '') {
      return alert('Name and quantity are required.');
    }

    onAdd(item); // Send to App.jsx
    setItem({ name: '', quantity: '', category: '', supplier: '' }); // Reset form
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 bg-white p-4 rounded shadow-md max-w-md mx-auto"
    >
      <h3 className="text-lg font-semibold mb-4">Add New Item</h3>

      <input
        type="text"
        name="name"
        value={item.name}
        onChange={handleChange}
        placeholder="Name"
        className="w-full mb-2 p-2 border"
        required
      />

      <input
        type="number"
        name="quantity"
        value={item.quantity}
        onChange={handleChange}
        placeholder="Quantity"
        className="w-full mb-2 p-2 border"
        required
      />

      <input
        type="text"
        name="category"
        value={item.category}
        onChange={handleChange}
        placeholder="Category"
        className="w-full mb-2 p-2 border"
      />

      <input
        type="text"
        name="supplier"
        value={item.supplier}
        onChange={handleChange}
        placeholder="Supplier"
        className="w-full mb-2 p-2 border"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded w-full"
      >
        Add Item
      </button>
    </form>
  );
}
