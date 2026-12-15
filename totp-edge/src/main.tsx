import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import TwoFactorPage from './TwoFactor.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TwoFactorPage/>
  </StrictMode>
);
