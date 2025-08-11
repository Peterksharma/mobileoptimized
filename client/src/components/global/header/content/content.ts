export const headerContent = {
  branding: {
    logo: {
      text: "B",
      brandName: "Brand",
    },
  },
  navigation: [
    {
      href: "/",
      label: "Home",
    },
    {
      href: "/about",
      label: "About",
    },
    {
      href: "/services",
      label: "Services",
    },
    {
      href: "/contact",
      label: "Contact",
    },
  ],
  cta: {
    primary: {
      label: "Get Started",
      variant: "default" as const,
      size: "sm" as const,
    },
    secondary: {
      label: "Sign In",
      variant: "ghost" as const,
      size: "sm" as const,
    },
  },
} as const;
