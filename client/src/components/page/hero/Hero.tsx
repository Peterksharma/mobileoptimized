"use client";

import { DesktopHero } from "./desktop/DesktopHero";
import { MobileHero } from "./mobile/MobileHero";
import { useScreenSize } from "@/components/context/ScreenSizeContext";

export function Hero() {
  const { isMobile } = useScreenSize();

  return (
    <>
      {isMobile ? <MobileHero /> : <DesktopHero />}
    </>
  );
}
