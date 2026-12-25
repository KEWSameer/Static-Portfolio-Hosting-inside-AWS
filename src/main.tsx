import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './AppAlternative.tsx';
import './index.css';
import './alternative.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
