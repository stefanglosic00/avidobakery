import React, { useEffect, useState, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

const Home = lazy(() => import('./pages/Home'));
const DespreNoi = lazy(() => import('./pages/DespreNoi'));
const Contact = lazy(() => import('./pages/Contact'));

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            background: 'var(--primary-color)',
            color: 'white',
            border: 'none',
            borderRadius: '50%',
            width: '50px',
            height: '50px',
            fontSize: '20px',
            cursor: 'pointer',
            zIndex: 1000,
            boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
          }}
        >
          ↑
        </button>
      )}
    </>
  );
};

const AppContent = () => {
  const location = useLocation();

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, observerOptions);

    // Function to setup observers
    const setupObservers = () => {
      // Disconnect previous observations
      observer.disconnect();

      // Small delay to ensure DOM is ready after route change
      setTimeout(() => {
        // Observe all elements with animation classes
        const animatedElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right, .fade-in-scale');
        animatedElements.forEach((el, index) => {
          observer.observe(el);
          // Check if element is already in viewport
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            // Add animate class with a small delay for staggered effect
            setTimeout(() => {
              el.classList.add('animate');
            }, index * 50);
          }
        });

        // Fallback: trigger all animations after a delay if Intersection Observer fails
        setTimeout(() => {
          animatedElements.forEach((el, index) => {
            if (!el.classList.contains('animate')) {
              setTimeout(() => {
                el.classList.add('animate');
              }, index * 100);
            }
          });
        }, 1000);
      }, 300); // Increased delay for route changes
    };

    setupObservers();

    return () => {
      observer.disconnect();
    };
  }, [location.pathname]); // Re-run when route changes

  return (
    <div className="app">
      <Navigation />
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/despre-noi" element={<DespreNoi />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
      <ScrollToTopButton />
    </Router>
  );
}

export default App;