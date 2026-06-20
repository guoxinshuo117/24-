import { AnimatePresence } from 'framer-motion';
import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import AppHeader from '@/components/AppHeader';
import BackToTop from '@/components/BackToTop';
import Footer from '@/components/Footer';
import Loading from '@/components/Loading';
import ScrollProgress from '@/components/ScrollProgress';

const Home = lazy(() => import('@/pages/Home'));
const SeasonPage = lazy(() => import('@/pages/SeasonPage'));
const TermPage = lazy(() => import('@/pages/TermPage'));
const NotFound = lazy(() => import('@/pages/NotFound'));

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/season/:seasonId" element={<SeasonPage />} />
        <Route path="/term/:termId" element={<TermPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const basename = import.meta.env.BASE_URL.replace(/\/+$/, '') || '/';

  return (
    <BrowserRouter basename={basename}>
      <ScrollProgress />
      <AppHeader />
      <Suspense fallback={<Loading />}>
        <AnimatedRoutes />
      </Suspense>
      <Footer />
      <BackToTop />
    </BrowserRouter>
  );
}
