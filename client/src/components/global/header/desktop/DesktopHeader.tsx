"use client";

import { Button } from "@/components/common/ui/button";
import Link from "next/link";
import { useState, useEffect } from "react";
import { headerContent } from "../content/content";

export function DesktopHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect with proper cleanup
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    
    // Cleanup function
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border/40 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">
                  {headerContent.branding.logo.text}
                </span>
              </div>
              <span className="text-xl font-bold text-foreground">
                {headerContent.branding.logo.brandName}
              </span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {headerContent.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-foreground/80 hover:text-foreground transition-colors font-medium"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant={headerContent.cta.secondary.variant}
              size={headerContent.cta.secondary.size}
            >
              {headerContent.cta.secondary.label}
            </Button>
            <Button
              variant={headerContent.cta.primary.variant}
              size={headerContent.cta.primary.size}
            >
              {headerContent.cta.primary.label}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
