import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { PendingLoansProvider } from './context/PendingLoansContext.jsx';
import '@fontsource-variable/figtree/wght.css';
import '@fontsource/young-serif/400.css';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <PendingLoansProvider>
          <App />
        </PendingLoansProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
