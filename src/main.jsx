import React from 'react';
import App from './App.jsx';
import ReactDOM from 'react-dom/client';
import './styles/index.css';  // important

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <div className="app-frame">
      <App />
    </div>
  </React.StrictMode>
)
