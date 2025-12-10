import { useEffect } from 'react';

const ScrollToTop = () => {
  useEffect(() => {
    // Force scroll to top immediately
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    
    // Multiple attempts to ensure it works
    const attempts = [
      () => window.scrollTo(0, 0),
      () => document.documentElement.scrollTop = 0,
      () => document.body.scrollTop = 0,
      () => window.scrollTo(0, 0),
    ];
    
    // Try immediately
    attempts.forEach(fn => fn());
    
    // Try after a delay
    setTimeout(() => attempts.forEach(fn => fn()), 100);
    
    // Try on next frame
    requestAnimationFrame(() => attempts.forEach(fn => fn()));
    
    // Disable scroll restoration
    if (window.history.scrollRestoration) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  return null;
};

export default ScrollToTop;
