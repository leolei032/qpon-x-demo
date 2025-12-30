
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // 强制立即回到顶部，不使用平滑滚动以确保视觉上的即时切换感
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
