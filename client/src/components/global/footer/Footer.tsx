"use client";

import { DesktopFooter } from "./desktop/DesktopFooter";
import { MobileFooter } from "./mobile/MobileFooter";
import { useScreenSize } from "@/components/context/ScreenSizeContext";

export function Footer() {
  const { isMobile } = useScreenSize();

  return (
    <>
      {isMobile ? <MobileFooter /> : <DesktopFooter />}
    </>
  );
}
