import React from 'react';
import { createRoot } from 'react-dom/client';
import { ConnectionIndicator } from './components/common/ConnectionIndicator';
import { LoginForm } from './components/auth/LoginForm';

const SignInPage = () => (
  <>
    <ConnectionIndicator />
    <LoginForm onSuccess={() => { window.location.href = '/'; }} />
  </>
);

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <SignInPage />
  </React.StrictMode>
);
