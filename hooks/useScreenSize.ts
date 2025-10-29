import { useState, useEffect } from 'react';

const useScreenSize = () => {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return {
    width,
    lessThan: (breakpoint: 'sm' | 'md' | 'lg') => {
      const sizes = { sm: 640, md: 768, lg: 1024 };
      return width < sizes[breakpoint];
    },
  };
};

export default useScreenSize;
