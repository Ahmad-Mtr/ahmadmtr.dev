"use client";

import { useState, useEffect } from "react";

/**
 * Custom hook to detect if the user is on a mobile device
 * Uses both CSS media queries and user agent detection for reliability
 */
export const useMobile = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkIsMobile = () => {
      // Method 1: CSS Media Query (most reliable for responsive design)
      const mediaQuery = window.matchMedia("(max-width: 768px)");
      
      // Method 2: User Agent Detection (for actual mobile devices)
      const userAgent = navigator.userAgent.toLowerCase();
      const mobileRegex = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i;
      const isMobileUA = mobileRegex.test(userAgent);
      
      // Method 3: Touch capability (supplementary check)
      const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      
      // Combine methods: prioritize screen size but consider device type
      const isMobileResult = mediaQuery.matches || (isMobileUA && isTouchDevice);
      
      setIsMobile(isMobileResult);
      setIsLoading(false);
    };

    // Initial check
    checkIsMobile();

    // Listen for screen size changes
    const mediaQuery = window.matchMedia("(max-width: 768px)");
    const handleResize = () => checkIsMobile();
    
    // Modern browsers
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleResize);
    } else {
      // Fallback for older browsers
      mediaQuery.addListener(handleResize);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleResize);
      } else {
        mediaQuery.removeListener(handleResize);
      }
    };
  }, []);

  return {
    isMobile,
    isLoading,
    // Utility functions
    isDesktop: !isMobile && !isLoading,
    isTablet: () => {
      if (typeof window === "undefined") return false;
      const width = window.innerWidth;
      return width >= 768 && width <= 1024;
    },
  };
};

export default useMobile;
