import React, { useEffect, useState } from 'react';
import Login from './components/Login';
import ItemList from './components/ItemList';
import ItemForm from './components/ItemForm';
import ExportReport from './components/ExportReport';
import { fetchWithAuth } from './utils/api';
import Register from './components/Register';

function App() {
  const [items, setItems] = useState([]);
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem('token'));
  const [mode, setMode] = useState('login'); // or 'register'

  const fetchItems = async () => {
    const res = await fetchWithAuth('/items');
    const data = await res.json();
    setItems(data);
  };
 /* await fetchWithAuth('/items', {
      method: 'POST',
      body: JSON.stringify(item)
    });
    fetchItems(); */ 
  const handleAdd = async (item) => {
    
    try {
    const res = await fetchWithAuth('/items', {
      method: 'POST',
      body: JSON.stringify(item),
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error('Failed to add item:', errorText);
      alert('❌ Failed to add item.');
      return;
    }

    fetchItems(); // Refresh list
  } catch (err) {
    console.error('Error adding item:', err.message);
    alert('❌ Server error.');
  }
  };

  const handleDelete = async (id) => {
    await fetchWithAuth(`/items/${id}`, { method: 'DELETE' });
    fetchItems();
  };

  useEffect(() => {
    if (loggedIn) fetchItems();
  }, [loggedIn]);

  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />;

  return (
    <div className="min-h-screen bg-teal-800 p-4">
      <h1 className="text-2xl font-bold mb-6 text-center">📦 Inventory Management</h1>

      {!loggedIn ? (
        <>
          {mode === 'login' ? (
            <>
              <Login onLogin={() => setLoggedIn(true)} />
              <p className="text-center mt-4">
                Don&apos;t have an account?{' '}
                <button className="text-blue-500" onClick={() => setMode('register')}>
                  Register here
                </button>
              </p>
            </>
          ) : (
            <>
              <Register onRegister={() => setMode('login')} />
              <p className="text-center mt-4">
                Already have an account?{' '}
                <button className="text-blue-500 underline font-semibold" onClick={() => setMode('login')}>
                  Log in here
                </button>
              </p>
            </>
          )}
        </>
      ) : (
        <>
          <div className="flex justify-between items-center mb-4">
            <ExportReport />
            <button
              className="bg-red-500 text-white py-2 px-4 rounded"
              onClick={() => {
                localStorage.removeItem('token');
                setLoggedIn(false);
              }}
            >
              Logout
            </button>
          </div>
          <ItemForm onAdd={handleAdd} />
          <ItemList items={items} onDelete={handleDelete} />
        </>
      )}
    </div>
  );
}

export default App;
