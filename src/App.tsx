import { useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { Footer } from './components/Layout/Footer';
import { Header } from './components/Layout/Header';
import { MobileBottomBar } from './components/Layout/MobileBottomBar';
import { AppRoutes } from './routes';

const ScrollManager = () => {
  const location = useLocation();

  useEffect(() => {
    window.setTimeout(() => {
      if (location.hash) {
        document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 0);
  }, [location.pathname, location.hash]);

  return null;
};

export const App = () => {
  const basename = import.meta.env.BASE_URL.replace(/\/$/, '');

  return (
    <BrowserRouter basename={basename || undefined}>
      <ScrollManager />
      <Header />
      <main id="main">
        <AppRoutes />
      </main>
      <Footer />
      <MobileBottomBar />
    </BrowserRouter>
  );
};
