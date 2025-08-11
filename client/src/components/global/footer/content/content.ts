export const footerContent = {
  branding: {
    logo: {
      text: "B",
      brandName: "Brand",
      description: "Building amazing digital experiences for modern businesses.",
    },
  },
  sections: [
    {
      title: "Product",
      links: [
        { href: "/features", label: "Features" },
        { href: "/pricing", label: "Pricing" },
        { href: "/integrations", label: "Integrations" },
        { href: "/roadmap", label: "Roadmap" },
      ],
    },
    {
      title: "Company",
      links: [
        { href: "/about", label: "About" },
        { href: "/careers", label: "Careers" },
        { href: "/press", label: "Press" },
        { href: "/contact", label: "Contact" },
      ],
    },
    {
      title: "Resources",
      links: [
        { href: "/blog", label: "Blog" },
        { href: "/help", label: "Help Center" },
        { href: "/docs", label: "Documentation" },
        { href: "/community", label: "Community" },
      ],
    },
    {
      title: "Legal",
      links: [
        { href: "/privacy", label: "Privacy Policy" },
        { href: "/terms", label: "Terms of Service" },
        { href: "/cookies", label: "Cookie Policy" },
        { href: "/security", label: "Security" },
      ],
    },
  ],
  bottom: {
    copyright: "© 2024 Brand. All rights reserved.",
    links: [
      { href: "/status", label: "Status" },
      { href: "/sitemap", label: "Sitemap" },
    ],
  },
} as const;
