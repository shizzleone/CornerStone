import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { DocsApp } from './docs/DocsApp';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <DocsApp />
  </React.StrictMode>
);
