import { Suspense, lazy } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { MainLayout } from '../layouts/MainLayout';
import { PageTransition } from '../components/motion/PageTransition';

const Home = lazy(() => import('../pages/Home/Home'));
const About = lazy(() => import('../pages/About/About'));
const Menu = lazy(() => import('../pages/Menu/Menu'));
const Services = lazy(() => import('../pages/Services/Services'));
const Contact = lazy(() => import('../pages/Contact/Contact'));
const Career = lazy(() => import('../pages/Career/Career'));
const NotFound = lazy(() => import('../pages/NotFound/NotFound'));

function RouteLoader() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="min-h-[60vh] flex items-center justify-center bg-cream"
    >
      <span className="font-sans text-xs uppercase tracking-[0.25em] text-mist animate-pulse">
        Mesa Coffee
      </span>
    </div>
  );
}

function renderLazyPage(Component) {
  return (
    <PageTransition>
      <Suspense fallback={<RouteLoader />}>
        <Component />
      </Suspense>
    </PageTransition>
  );
}

export function AppRoutes() {
  const location = useLocation();

  return (
    <MainLayout>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={renderLazyPage(Home)} />
          <Route path="/about" element={renderLazyPage(About)} />
          <Route path="/menu" element={renderLazyPage(Menu)} />
          <Route path="/services" element={renderLazyPage(Services)} />
          <Route path="/contact" element={renderLazyPage(Contact)} />
          <Route path="/career" element={renderLazyPage(Career)} />
          <Route path="*" element={renderLazyPage(NotFound)} />
        </Routes>
      </AnimatePresence>
    </MainLayout>
  );
}

