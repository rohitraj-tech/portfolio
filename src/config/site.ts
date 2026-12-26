const linkedin = "https://linkedin.com/in/rohit-raj-sde";

export const siteConfig = {
  title: "Rohit Raj",
  language: "en",
  contact: {
    linkedin,
    instagram: null as string | null,
    email: null as string | null,
  },
  navigation: [
    { label: "GitHub", href: "https://github.com/rohitraj-tech" },
    { label: "LinkedIn", href: linkedin },
  ],
} as const;
