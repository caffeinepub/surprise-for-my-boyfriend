import { useState, useEffect } from 'react';
import MainPage from './pages/MainPage';
import AdminPage from './pages/AdminPage';

function getHashRoute(): string {
  const hash = window.location.hash;
  // Support /#/admin or #/admin
  if (hash.includes('/admin')) return '/admin';
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<string>(getHashRoute);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(getHashRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (route === '/admin') {
    return <AdminPage />;
  }

  return <MainPage />;
}
