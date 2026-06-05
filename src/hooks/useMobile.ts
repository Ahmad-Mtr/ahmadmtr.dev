import { useState, useEffect } from "react";

export const useMobile = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkIsMobile = () => {
      const mediaQuery = window.matchMedia("(max-width: 768px)");
      const userAgent = navigator.userAgent.toLowerCase();
      const mobileRegex = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i;
      const isMobileUA = mobileRegex.test(userAgent);
      const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
      setIsMobile(mediaQuery.matches || (isMobileUA && isTouchDevice));
      setIsLoading(false);
    };

    checkIsMobile();
    const mediaQuery = window.matchMedia("(max-width: 768px)");
    mediaQuery.addEventListener("change", checkIsMobile);
    return () => mediaQuery.removeEventListener("change", checkIsMobile);
  }, []);

  return {
    isMobile,
    isLoading,
    isDesktop: !isMobile && !isLoading,
    isTablet: () => {
      if (typeof window === "undefined") return false;
      const width = window.innerWidth;
      return width >= 768 && width <= 1024;
    },
  };
};

export default useMobile;
