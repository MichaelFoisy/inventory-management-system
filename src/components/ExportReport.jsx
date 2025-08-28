import React from 'react';
import { fetchWithAuth } from '../utils/api';

export default function ExportReport() {
  const handleExport = async () => {
    const res = await fetchWithAuth('/report');
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'inventory.pdf';
    link.click();
  };

  return (
    <button onClick={handleExport} className="bg-indigo-600 text-white px-4 py-2 rounded mb-4">
      Export to PDF
    </button>
  );
}
