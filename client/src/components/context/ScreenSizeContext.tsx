"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

interface ScreenSizeContextType {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  screenWidth: number;
}

const ScreenSizeContext = createContext<ScreenSizeContextType | undefined>(undefined);

interface ScreenSizeProviderProps {
  children: ReactNode;
}

export function ScreenSizeProvider({ children }: ScreenSizeProviderProps) {
  const [screenSize, setScreenSize] = useState<ScreenSizeContextType>({
    isMobile: false,
    isTablet: false,
    isDesktop: false,
    screenWidth: 0,
  });

  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setScreenSize({
        isMobile: width < 768, // md breakpoint
        isTablet: width >= 768 && width < 1024, // lg breakpoint
        isDesktop: width >= 1024,
        screenWidth: width,
      });
    };

    // Check on mount
    checkScreenSize();

    // Add event listener
    window.addEventListener("resize", checkScreenSize);

    // Cleanup
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  return (
    <ScreenSizeContext.Provider value={screenSize}>
      {children}
    </ScreenSizeContext.Provider>
  );
}

export function useScreenSize() {
  const context = useContext(ScreenSizeContext);
  if (context === undefined) {
    throw new Error("useScreenSize must be used within a ScreenSizeProvider");
  }
  return context;
}
