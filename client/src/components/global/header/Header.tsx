"use client";

import { DesktopHeader } from "./desktop/DesktopHeader";
import { MobileHeader } from "./mobile/MobileHeader";
import { useScreenSize } from "@/components/context/ScreenSizeContext";

export function Header() {
  const { isMobile } = useScreenSize();

  return (
    <>
      {isMobile ? <MobileHeader /> : <DesktopHeader />}
    </>
  );
}
