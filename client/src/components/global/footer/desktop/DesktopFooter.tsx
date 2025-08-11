"use client";

import Link from "next/link";
import { footerContent } from "../content/content";
import { Socials } from "@/components/common/socials/Socials";

export function DesktopFooter() {
  return (
    <footer className="bg-background border-t border-border/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-8">
          {/* Branding Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">
                  {footerContent.branding.logo.text}
                </span>
              </div>
              <span className="text-xl font-bold text-foreground">
                {footerContent.branding.logo.brandName}
              </span>
            </div>
            <p className="text-foreground/70 text-sm leading-relaxed max-w-md">
              {footerContent.branding.logo.description}
            </p>
          </div>

          {/* Navigation Sections */}
          {footerContent.sections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-foreground mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-foreground/70 hover:text-foreground transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social Media & Bottom Section */}
        <div className="border-t border-border/40 pt-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Social Media */}
            <Socials />

            {/* Bottom Links */}
            <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-foreground/70">
              <span>{footerContent.bottom.copyright}</span>
              <div className="flex items-center space-x-4">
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
        </div>
      </div>
    </footer>
  );
}
