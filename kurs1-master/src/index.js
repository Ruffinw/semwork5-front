import React, {useState} from 'react';
import ReactDOM from 'react-dom/client';
import './app/index.css';
import App from './app/App';
import {ModalsContext} from "./app/context/ModalsContext";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

  <React.StrictMode>
          <App />
  </React.StrictMode>
);
