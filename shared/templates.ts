// Shared template type definitions
export const TEMPLATE_TYPES = ["default", "modern", "minimal", "professional", "dark", "lightPattern", "visaAgency"] as const;
export type TemplateName = typeof TEMPLATE_TYPES[number];

export const isValidTemplate = (template: string): template is TemplateName => {
  return TEMPLATE_TYPES.includes(template as TemplateName);
};

// Default template if none specified
export const DEFAULT_TEMPLATE: TemplateName = "default";