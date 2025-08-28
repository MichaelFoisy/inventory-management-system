import React from 'react';

export default function ItemList({ items, onDelete }) {
   if (!Array.isArray(items)) {
    return <p className="text-red-500">❌ Items data is invalid.</p>;
  }
  return (
    <div className="space-y-2">
      {items.map(item => (
        <div key={item.id} className="p-4 bg-white rounded shadow flex justify-between">
          <div>
            <p className="font-bold">{item.name}</p>
            <p>Qty: {item.quantity} | Category: {item.category} | Supplier: {item.supplier}</p>
          </div>
          <button onClick={() => onDelete(item.id)} className="text-red-500">Delete</button>
        </div>
      ))}
    </div>
  );
}
