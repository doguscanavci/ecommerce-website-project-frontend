import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import App from './App';
import './index.css';

const container = document.getElementById('root');
// getElementById bulamazsa null döner; createRoot null kabul etmez.
// Bu kontrolden sonra TypeScript container'ın HTMLElement olduğunu bilir (narrowing).
if (!container) {
  throw new Error('Root element (#root) bulunamadı');
}
const root = createRoot(container);

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <Router>
        <App />
      </Router>
    </Provider>
  </React.StrictMode>
);