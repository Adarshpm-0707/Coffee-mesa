import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { AppRoutes } from './routes/AppRoutes';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <AppRoutes />
      </BrowserRouter>
    </MotionConfig>
  );
}

