"use client";

import { useState, useEffect } from "react";
import { isDataView } from "util/types";

export const useMobile = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkIsMobile = () => {
      const mediaQuery = window.matchMedia("(max-width: 768px)");

      const userAgent = navigator.userAgent.toLowerCase();
      const mobileRegex =
        /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i;
      const isMobileUA = mobileRegex.test(userAgent);

      const isTouchDevice =
        "ontouchstart" in window || navigator.maxTouchPoints > 0;

      const isMobileResult =
        mediaQuery.matches || (isMobileUA && isTouchDevice);

      setIsMobile(isMobileResult);
      setIsLoading(false);
    };

    checkIsMobile();
    const mediaQuery = window.matchMedia("(max-width: 768px)");
    const handleResize = () => checkIsMobile();

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleResize);
    } else {
      mediaQuery.addListener(handleResize);
    }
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