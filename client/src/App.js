import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';

import EmailNotVerified from './pages/EmailNotVerified';
import Home from './pages/Home';
import Profile from './components/Profile';

export default function App() {
  const { loginWithRedirect, logout, isAuthenticated, isLoading, error } = useAuth0();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Auth Error: {error.message}</div>;

  return (
    <>
      <nav>
        <Link to="/">Home</Link> |{' '}
        {isAuthenticated && <Link to="/profile">Profile</Link>} |{' '}
        {!isAuthenticated ? (
          <button onClick={() => loginWithRedirect()}>Log In</button>
        ) : (
          <button onClick={() => logout({ returnTo: window.location.origin })}>Log Out</button>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login-error" element={<EmailNotVerified />} />
      </Routes>
    </>
  );
}
