export const site = {
  name: "Karthik G Sharma",
  role: "Software Engineer",
  email: "karthikgsharma043@gmail.com",
  phone: "+91 9739371103",
  location: "Bengaluru, India",
  openToWork: true,
  social: {
    github: "https://github.com/Karthikgs3",
    linkedin: "https://www.linkedin.com/in/karthikgsharma043/",
  },
} as const;

/**
 * Set once an actual résumé file/link exists (Phase 9). Left undefined
 * rather than pointing at a file that doesn't exist yet — components
 * that reference this must hide their résumé UI when it's unset.
 */
export const resumeUrl: string | undefined = undefined;

export const heroProof = [
  { label: "Skyscanner", detail: "SWE Intern" },
  { label: "15+", detail: "Production APIs" },
  { label: "AI", detail: "Full-Stack Projects" },
] as const;

export const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;