/**
 * Site-wide constants consumed by app/layout.tsx (metadata), the Navbar
 * (brand), and the Footer (copyright line). Centralized here so the name
 * / tagline only ever needs to change in one place.
 */
export const siteConfig = {
  name: "NAAC Documentation Portal",
  shortName: "NAAC Portal",
  institution: "RVS College of Engineering & Technology",
  tagline: "तमसो मा ज्योतिर्गमय",
  description:
    "Official NAAC & IQAC Documentation Portal for RVS College of Engineering & Technology. A live, browsable repository for SSR criteria, quality assurance files, and accreditation records.",
  url: "https://naac-documentation-portal.vercel.app",
} as const;
