import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';
import { Provider } from 'react-redux'; // Redux Provider eklendi
import { store } from './store/store'; // Biraz önce oluşturduğumuz store
import App from './App';
import './index.css';

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
  <React.StrictMode>
    <Provider store={store}> {/* Tüm uygulamayı store ile sarmaladık */}
      <Router>
        <App />
      </Router>
    </Provider>
  </React.StrictMode>
);