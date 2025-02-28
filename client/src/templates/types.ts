import { Channel } from "@shared/schema";

export interface LandingPageTemplateProps {
  channel: Channel;
  onTelegramClick: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

// Define available templates
export type TemplateName = "default" | "modern" | "minimal" | "professional" | "dark";

export const TEMPLATE_OPTIONS = [
  { id: "default", name: "Default", description: "Classic single-column layout with countdown" },
  { id: "modern", name: "Modern", description: "Clean, modern design with gradient background" },
  { id: "minimal", name: "Minimal", description: "Simple and elegant design" },
  { id: "professional", name: "Professional", description: "Business-focused layout with testimonials" },
  { id: "dark", name: "Dark Mode", description: "Dark theme with accent colors" },
];
