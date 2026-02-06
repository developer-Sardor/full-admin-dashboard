import { createRoot } from 'react-dom/client'
import './index.css'
import * as React from 'react';
import { StyledEngineProvider } from '@mui/joy/styles';
import App from './App';

createRoot(document.getElementById('root')).render(
    <React.StrictMode>
    <StyledEngineProvider injectFirst>
      <App />
    </StyledEngineProvider>
  </React.StrictMode>
)
