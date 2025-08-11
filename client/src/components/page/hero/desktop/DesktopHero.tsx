"use client";

import { Button } from "@/components/common/ui/button";
import Link from "next/link";
import { heroContent } from "../content/content";

export function DesktopHero() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content Side */}
          <div className="space-y-8">
            {/* Headlines */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-tight">
                {heroContent.headline.main}
              </h1>
              <p className="text-xl lg:text-2xl text-foreground/80 font-medium">
                {heroContent.headline.sub}
              </p>
            </div>

            {/* Description */}
            <p className="text-lg lg:text-xl text-foreground/70 leading-relaxed max-w-2xl">
              {heroContent.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                asChild
                variant={heroContent.cta.primary.variant}
                size={heroContent.cta.primary.size}
                className="text-lg px-8 py-6 h-auto"
              >
                <Link href={heroContent.cta.primary.href}>
                  {heroContent.cta.primary.label}
                </Link>
              </Button>
              <Button
                asChild
                variant={heroContent.cta.secondary.variant}
                size={heroContent.cta.secondary.size}
                className="text-lg px-8 py-6 h-auto"
              >
                <Link href={heroContent.cta.secondary.href}>
                  {heroContent.cta.secondary.label}
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 pt-8">
              {heroContent.stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-foreground">
                    {stat.number}
                  </div>
                  <div className="text-sm text-foreground/70 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Side */}
          <div className="relative">
            <div className="relative w-full h-[600px] bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl overflow-hidden">
              {/* Placeholder for hero image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 bg-primary/30 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-4xl">🚀</span>
                  </div>
                  <p className="text-foreground/60 text-lg font-medium">
                    Hero Visual
                  </p>
                  <p className="text-foreground/40 text-sm max-w-xs">
                    Add your hero image or illustration here
                  </p>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-8 right-8 w-16 h-16 bg-primary/20 rounded-full blur-xl"></div>
              <div className="absolute bottom-8 left-8 w-20 h-20 bg-secondary/20 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
}
