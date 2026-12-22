import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import EditOrder from './components/EditOrder';

import '@fortawesome/fontawesome-free/css/all.min.css';

import Home from './components/Home';
import App from './App';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
  <App/>
    <Routes>
      <Route path="/*" element={<Home/>}/>
      <Route path="/edit/:id" element ={<EditOrder/>}/>
    </Routes>
  </BrowserRouter>
);



