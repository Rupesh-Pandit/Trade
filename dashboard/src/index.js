import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import EditOrder from './components/EditOrder';

import '@fortawesome/fontawesome-free/css/all.min.css';

import Home from './components/Home';
import App from './App';
import ErrorNavigation from './components/ErrorNavigation';
import ErrorPage from './components/ErrorPage';
import NotfoundPage from './components/NotfoundPage';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
  <ErrorNavigation/>
  <App/>
    <Routes>
      <Route path="/*" element={<Home/>}/>
      <Route path="/edit/:id" element ={<EditOrder/>}/>
      <Route path='/error' element = {<ErrorPage/>}/>
      
    </Routes>
  </BrowserRouter>
);



