import { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

import { Navbar } from './components/navbar/NavBar';
import HeroSection from './components/heroSection/HeroSection';
import Contact from './components/contact/Contact';
import About from './components/about/About';
import Curriculum from './components/Curriculum/Curriculum';
import Archiver from './components/Archvier/Archiver';
import Footer from './components/footer/Footer';
import Details from './components/Details/Detail';
import NotFound from './components/NotFound/NotFound';
import ScrollManager from './components/ScrollManager';


const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -16 }}
    transition={{ duration: 0.35, ease: 'easeInOut' }}
  >
    {children}
  </motion.div>
);

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><HeroSection /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
        <Route path="/about" element={<PageTransition><About /></PageTransition>} />
        <Route path="/Curriculum" element={<PageTransition><Curriculum /></PageTransition>} />
        <Route path="/achiver" element={<PageTransition><Archiver /></PageTransition>} />
        <Route path="/Details" element={<PageTransition><Details /></PageTransition>} />
        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => {
  useEffect(() => {
    const version = '1.0.2'; // change this whenever you deploy
    const storedVersion = localStorage.getItem('app_version');

    if (storedVersion !== version) {
      localStorage.setItem('app_version', version);
      window.location.reload();
    }
  }, []);

  return (
    <Router>
      <ScrollManager />
      <Navbar />
      <AnimatedRoutes />
      <Footer />
    </Router>
  );
};

export default App;