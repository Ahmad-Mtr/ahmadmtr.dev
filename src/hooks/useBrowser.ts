"use client";

import { useState, useEffect } from "react";

export type BrowserType =
  | "chrome"
  | "firefox"
  | "safari"
  | "edge"
  | "opera"
  | "chromium"
  | "unknown";
export interface BrowserInfo {
  type: BrowserType;
  version: string;
  isChromium: boolean;
  isMobile: boolean;
  engine: "webkit" | "gecko" | "blink" | "unknown";
}

export const useBrowser = () => {
  const [browserInfo, setBrowserInfo] = useState<BrowserInfo>({
    type: "unknown",
    version: "",
    isChromium: false,
    isMobile: false,
    engine: "unknown",
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const detectBrowser = (): BrowserInfo => {
      if (typeof window === "undefined") {
        return {
          type: "unknown",
          version: "",
          isChromium: false,
          isMobile: false,
          engine: "unknown",
        };
      }
      const userAgent = navigator.userAgent.toLowerCase();
      const vendor = navigator.vendor?.toLowerCase() || "";

      let type: BrowserType = "unknown";
      let version = "";
      let isChromium = false;
      let engine: "webkit" | "gecko" | "blink" | "unknown" = "unknown";

      const isMobile =
        /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(
          userAgent
        );

      if (userAgent.includes("edg/")) {
        type = "edge";
        version = userAgent.split("edg/")[1].split(" ")[0];
        isChromium = true;
        engine = "blink";
      } else if (userAgent.includes("chrome/") && vendor.includes("google")) {
        type = "chrome";
        version = userAgent.split("chrome/")[1].split(" ")[0];
        isChromium = true;
        engine = "blink";
      } else if (userAgent.includes("firefox/")) {
        type = "firefox";
        version = userAgent.split("firefox/")[1].split(" ")[0];
        isChromium = false;
        engine = "gecko";
      } else if (userAgent.includes("safari/") && vendor.includes("apple")) {
        type = "safari";
        version = userAgent.split("safari/")[1].split(" ")[0];
        isChromium = false;
        engine = "webkit";
      } else if (userAgent.includes("opr/") || userAgent.includes("opera/")) {
        type = "opera";
        version = userAgent.split("opr/")[1].split(" ")[0];
        isChromium = true;
        engine = "blink";
      } else if (userAgent.includes("chromium/")) {
        type = "chromium";
        version = userAgent.split("chromium/")[1].split(" ")[0];
        isChromium = true;
        engine = "blink";
      }

      return {
        type,
        version,
        isChromium,
        isMobile,
        engine,
      };
    };

    const info = detectBrowser();
    setBrowserInfo(info);
    setIsLoading(false);
  }, []);

  return {
    ...browserInfo,
    isLoading,

    isChrome: browserInfo.type === "chrome",
    isFirefox: browserInfo.type === "firefox",
    isSafari: browserInfo.type === "safari",
    isEdge: browserInfo.type === "edge",
    isOpera: browserInfo.type === "opera",

    isWebkit: browserInfo.engine === "webkit",
    isGecko: browserInfo.engine === "gecko",
    isBlink: browserInfo.engine === "blink",
  };
};

export default useBrowser;