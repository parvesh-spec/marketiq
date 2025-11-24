import { Channel } from "@shared/schema";

export interface LandingPageTemplateProps {
  channel: Channel;
  onTelegramClick: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  agencyInfo?: {
    name: string;
    url: string;
    footerPrefix?: string;
  };
  isPreview?: boolean;
}

// Define available templates
export type TemplateName = "default" | "whatsapp";

export const TEMPLATE_OPTIONS = [
  { id: "default", name: "Default", description: "Classic single-column layout with countdown" },
  { id: "whatsapp", name: "WhatsApp", description: "WhatsApp-styled theme with green accents" }
];