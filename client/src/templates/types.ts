import { Channel } from "@shared/schema";

export interface LandingPageTemplateProps {
  channel: Channel;
  onTelegramClick: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  // The same handler can be used for both Telegram and WhatsApp links
}

// Define available templates
export type TemplateName = "default" | "modern" | "minimal" | "professional" | "dark" | "lightPattern" | "whatsapp";

export const TEMPLATE_OPTIONS = [
  { id: "default", name: "Default", description: "Classic single-column layout with countdown" },
  { id: "modern", name: "Modern", description: "Clean, modern design with gradient background" },
  { id: "whatsapp", name: "WhatsApp", description: "Professional WhatsApp theme for visa services" },
  { id: "minimal", name: "Minimal", description: "Simple and elegant minimalist design" },
  { id: "professional", name: "Professional", description: "Business-focused two-column layout" },
  { id: "dark", name: "Dark Mode", description: "Sleek dark theme with modern accents" },
  { id: "lightPattern", name: "Light Pattern", description: "Fresh green theme with pattern background" }
];