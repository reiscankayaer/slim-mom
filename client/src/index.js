import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router';
import 'modern-normalize/modern-normalize.css';
import './styles/fonts.css';
import './styles/variables.css';
import './styles/global.css';
import App from './components/app/app';
import { store } from './redux/store';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter basename={process.env.PUBLIC_URL || '/'}>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
