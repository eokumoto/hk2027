import React from 'react';
import ReactDOM from 'react-dom/client';
import Login from './Login';
import './styles.css';
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><Login /></React.StrictMode>);
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => { navigator.serviceWorker.register('/sw.js').catch(console.error); });
}
