"use client";

import { Button } from "@/components/common/ui/button";
import Link from "next/link";
import { useState } from "react";
import { footerContent } from "../content/content";
import { Socials } from "@/components/common/socials/Socials";

export function MobileFooter() {
  const [expandedSections, setExpandedSections] = useState<string[]>([]);

  const toggleSection = (title: string) => {
    setExpandedSections((prev) =>
      prev.includes(title)
        ? prev.filter((section) => section !== title)
        : [...prev, title]
    );
  };

  return (
    <footer className="bg-background border-t border-border/40">
      <div className="container mx-auto px-4 py-8">
        {/* Branding Section */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">
                {footerContent.branding.logo.text}
              </span>
            </div>
            <span className="text-lg font-bold text-foreground">
              {footerContent.branding.logo.brandName}
            </span>
          </div>
          <p className="text-foreground/70 text-sm leading-relaxed">
            {footerContent.branding.logo.description}
          </p>
        </div>

        {/* Collapsible Navigation Sections */}
        <div className="space-y-4 mb-8">
          {footerContent.sections.map((section) => (
            <div key={section.title} className="border-b border-border/20 pb-4">
              <Button
                variant="ghost"
                className="w-full justify-between p-0 h-auto text-left font-semibold text-foreground hover:bg-transparent"
                onClick={() => toggleSection(section.title)}
              >
                <span>{section.title}</span>
                <span
                  className={`transition-transform duration-200 ${
                    expandedSections.includes(section.title) ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </Button>
              
              {expandedSections.includes(section.title) && (
                <ul className="mt-3 space-y-2 pl-4">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-foreground/70 hover:text-foreground transition-colors text-sm block py-1"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Social Media */}
        <div className="flex items-center justify-center mb-6">
          <Socials />
        </div>

        {/* Bottom Section */}
        <div className="text-center space-y-3 pt-4 border-t border-border/20">
          <p className="text-sm text-foreground/70">
            {footerContent.bottom.copyright}
          </p>
          <div className="flex items-center justify-center space-x-4 text-sm text-foreground/70">
            {footerContent.bottom.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
