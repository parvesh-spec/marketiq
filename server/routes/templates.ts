import { Router } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { TEMPLATE_TYPES } from "@shared/templates";

const router = Router();

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const templateDir = path.join(process.cwd(), "client", "src", "templates");
    if (!fs.existsSync(templateDir)) {
      fs.mkdirSync(templateDir, { recursive: true });
    }
    cb(null, templateDir);
  },
  filename: (req, file, cb) => {
    // Convert template name to PascalCase and append Template.tsx
    const baseName = file.originalname.split(".")[0];
    const templateName = baseName.charAt(0).toUpperCase() + baseName.slice(1) + "Template";
    cb(null, `${templateName}.tsx`);
  }
});

// Validate template file content
const validateTemplateContent = (content: string): boolean => {
  // Check for essential imports
  const hasRequiredImports = content.includes("import { LandingPageTemplateProps }") && 
                            content.includes("from './types'");

  // Check for component definition
  const hasComponentDefinition = content.includes("export function") || 
                               content.includes("export const");

  // Check for props destructuring
  const hasPropsDestructuring = content.includes("{ channel, onTelegramClick }");

  return hasRequiredImports && hasComponentDefinition && hasPropsDestructuring;
};

const upload = multer({ 
  storage,
  fileFilter: (req, file, cb) => {
    // Only accept .tsx or .jsx files
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext !== '.tsx' && ext !== '.jsx') {
      return cb(new Error('Only TSX/JSX files are allowed'));
    }
    cb(null, true);
  }
});

router.post("/", upload.single("template"), async (req, res) => {
  try {
    const { name, type } = req.body;

    if (!req.file || !name || !type) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    if (!TEMPLATE_TYPES.includes(type)) {
      return res.status(400).json({ error: "Invalid template type" });
    }

    // Read and validate template content
    const templateContent = fs.readFileSync(req.file.path, 'utf-8');
    if (!validateTemplateContent(templateContent)) {
      fs.unlinkSync(req.file.path); // Delete invalid template
      return res.status(400).json({ 
        error: "Invalid template structure. Template must export a component with LandingPageTemplateProps" 
      });
    }

    // Update templates.ts to include the new template type
    const templatesPath = path.join(process.cwd(), "shared", "templates.ts");
    let templatesContent = fs.readFileSync(templatesPath, "utf-8");

    if (!templatesContent.includes(`"${type}"`)) {
      // Add new template type to TEMPLATE_TYPES array
      templatesContent = templatesContent.replace(
        /export const TEMPLATE_TYPES = \[(.*?)\] as const;/,
        `export const TEMPLATE_TYPES = [$1, "${type}"] as const;`
      );
      fs.writeFileSync(templatesPath, templatesContent);
    }

    // Update landing-page.tsx to import and register the new template
    const landingPagePath = path.join(process.cwd(), "client", "src", "pages", "landing-page.tsx");
    let landingPageContent = fs.readFileSync(landingPagePath, "utf-8");

    const templateName = path.basename(req.file.filename, ".tsx");
    if (!landingPageContent.includes(`import { ${templateName} }`)) {
      // Add import statement
      const importStatement = `import { ${templateName} } from "@/templates/${templateName}";\n`;
      landingPageContent = importStatement + landingPageContent;

      // Add template to templates object
      landingPageContent = landingPageContent.replace(
        /const templates: Record<TemplateName, React.ComponentType<any>> = {/,
        `const templates: Record<TemplateName, React.ComponentType<any>> = {\n  ${type}: ${templateName},`
      );

      fs.writeFileSync(landingPagePath, landingPageContent);
    }

    res.json({ 
      message: "Template created successfully",
      details: {
        name: templateName,
        type: type,
        path: `/templates/${templateName}.tsx`
      }
    });
  } catch (error) {
    console.error("Error creating template:", error);
    // Clean up uploaded file if there was an error
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ error: "Failed to create template" });
  }
});

export default router;