export const heroContent = {
  headline: {
    main: "Build Something Amazing",
    sub: "The future of digital experiences starts here",
  },
  description: "Transform your ideas into reality with our cutting-edge platform. Join thousands of developers and designers who are already building the next generation of web applications.",
  cta: {
    primary: {
      label: "Get Started",
      href: "/signup",
      variant: "default" as const,
      size: "lg" as const,
    },
    secondary: {
      label: "Learn More",
      href: "/about",
      variant: "outline" as const,
      size: "lg" as const,
    },
  },
  stats: [
    {
      number: "10K+",
      label: "Active Users",
    },
    {
      number: "99.9%",
      label: "Uptime",
    },
    {
      number: "24/7",
      label: "Support",
    },
  ],
  visual: {
    image: "/hero-image.jpg",
    alt: "Hero illustration showing modern web development",
  },
} as const;
