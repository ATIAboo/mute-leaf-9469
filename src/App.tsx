import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import { WardrobePage } from './pages/WardrobePage';
import { AddItemPage } from './pages/AddItemPage';
import { OutfitPage } from './pages/OutfitPage';
import { StoragePage } from './pages/StoragePage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<WardrobePage />} />
          <Route path="add" element={<AddItemPage />} />
          <Route path="outfit" element={<OutfitPage />} />
          <Route path="storage" element={<StoragePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
