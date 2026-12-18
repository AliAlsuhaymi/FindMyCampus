import { useState, useEffect, useCallback } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig, motion } from 'framer-motion';
import { Navbar, Footer } from './components/Layout';
import { Toast, Skeleton } from './components/UI';
import { useReports } from './hooks/useReports';
import Home from './pages/Home';
import Browse from './pages/Browse';
import Report from './pages/Report';
import Details from './pages/Details';
import MyReports from './pages/MyReports';
import About from './pages/About';
// Abdullah Aljadani (2342239): gender statistics page
import Statistics from './pages/Statistics';
import NotFound from './pages/NotFound';
export default function App() {
  const { items, loading, warning, save } = useReports();
  const [message, setMessage] = useState('');
  const location = useLocation();
  const clear = useCallback(() => setMessage(''), []);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  const props = { items, save, notify: setMessage };
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        {warning && (
          <div className="wrap warning" role="alert">
            {warning}
          </div>
        )}
        {loading ? (
          <Skeleton />
        ) : (
          <motion.div
            key={location.pathname + location.search}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.22 }}
          >
            <Routes>
              <Route path="/" element={<Home {...props} />} />
              <Route path="/browse" element={<Browse {...props} />} />
              <Route path="/report" element={<Report {...props} />} />
              <Route path="/edit/:id" element={<Report {...props} />} />
              <Route path="/item/:id" element={<Details {...props} />} />
              <Route path="/my-reports" element={<MyReports {...props} />} />
              {/* Abdullah Aljadani (2342239): gender statistics page */}
              <Route path="/statistics" element={<Statistics {...props} />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        )}
      </main>
      <Footer />
      <Toast message={message} onClose={clear} />
    </MotionConfig>
  );
}
