import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import App from './App.jsx';
import { LanguageProvider } from './i18n/LanguageContext.jsx';
import './styles/index.css';
import './styles/rtl.css';

const STORAGE_KEY = 'feiyu.lang';

// Pre-React: read the saved language from localStorage and stamp <html lang dir>
// synchronously. This prevents a flash of wrong-direction content (Arabic
// appearing in LTR) on initial paint / reload.
(function syncLangAndDir() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const lang = saved && ['en', 'fr', 'ar'].includes(saved) ? saved : 'en';
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  } catch {
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
  }
})();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <LanguageProvider defaultLang="en">
        <App />
      </LanguageProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
