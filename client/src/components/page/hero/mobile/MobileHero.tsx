"use client";

import { Button } from "@/components/common/ui/button";
import Link from "next/link";
import { heroContent } from "../content/content";

export function MobileHero() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-16">
        <div className="space-y-8 text-center">
          {/* Content */}
          <div className="space-y-6">
            {/* Headlines */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground leading-tight">
                {heroContent.headline.main}
              </h1>
              <p className="text-lg sm:text-xl text-foreground/80 font-medium">
                {heroContent.headline.sub}
              </p>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-foreground/70 leading-relaxed max-w-lg mx-auto">
              {heroContent.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-3 pt-4 max-w-sm mx-auto">
              <Button
                asChild
                variant={heroContent.cta.primary.variant}
                size={heroContent.cta.primary.size}
                className="text-base px-6 py-4 h-auto w-full"
              >
                <Link href={heroContent.cta.primary.href}>
                  {heroContent.cta.primary.label}
                </Link>
              </Button>
              <Button
                asChild
                variant={heroContent.cta.secondary.variant}
                size={heroContent.cta.secondary.size}
                className="text-base px-6 py-4 h-auto w-full"
              >
                <Link href={heroContent.cta.secondary.href}>
                  {heroContent.cta.secondary.label}
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              {heroContent.stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-foreground">
                    {stat.number}
                  </div>
                  <div className="text-xs sm:text-sm text-foreground/70 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Side - Mobile Optimized */}
          <div className="relative pt-8">
            <div className="relative w-full h-[300px] sm:h-[400px] bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl overflow-hidden">
              {/* Placeholder for hero image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-3">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-primary/30 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-2xl sm:text-3xl">🚀</span>
                  </div>
                  <p className="text-foreground/60 text-base sm:text-lg font-medium">
                    Hero Visual
                  </p>
                  <p className="text-foreground/40 text-xs sm:text-sm max-w-xs px-4">
                    Add your hero image or illustration here
                  </p>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-12 h-12 bg-primary/20 rounded-full blur-xl"></div>
              <div className="absolute bottom-4 left-4 w-16 h-16 bg-secondary/20 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-16 left-4 w-48 h-48 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-16 right-4 w-64 h-64 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
}
