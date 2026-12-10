import type { NavItem, SectionNavItem } from "@/types";

export const desktopNavItems: NavItem[] = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Contact", href: "/#contact" },
];

export const mobileNavItems: NavItem[] = [
  { label: "Profile", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export const sectionNavItems: SectionNavItem[] = [
  { id: "hero-section", label: "Hero" },
  { id: "projects-section", label: "Projects" },
  { id: "experience-section", label: "Experience" },
  { id: "about-section", label: "About" },
  { id: "contact-section", label: "Contact" },
];
