import { createRoot } from 'react-dom/client'
import './index.css'
import * as React from 'react';
import { StyledEngineProvider } from '@mui/joy/styles';
import App from './App';
import { BrowserRouter } from 'react-router';

createRoot(document.getElementById('root')).render(
    <React.StrictMode>
    <StyledEngineProvider injectFirst>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StyledEngineProvider>
  </React.StrictMode>
)
