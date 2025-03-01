import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Plus, View, Upload } from "lucide-react";
import { useState, useCallback } from "react";
import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { TemplateName, TEMPLATE_TYPES } from "@shared/templates";

export function TemplateDropdown() {
  const { user } = useAuth();
  const { toast } = useToast();
  const isAdmin = user?.role === "admin";
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [templateFile, setTemplateFile] = useState<File | null>(null);
  const [templateName, setTemplateName] = useState("");
  const [templateType, setTemplateType] = useState<TemplateName>("default");

  const handleCreateTemplate = useCallback(async () => {
    if (!templateFile || !templateName.trim()) {
      toast({
        title: "Error",
        description: "Please provide both template name and file",
        variant: "destructive",
      });
      return;
    }

    const formData = new FormData();
    formData.append("template", templateFile);
    formData.append("name", templateName);
    formData.append("type", templateType);

    try {
      const response = await fetch("/api/templates", {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      toast({
        title: "Success",
        description: "Template created successfully",
      });
      setIsCreateDialogOpen(false);
      setTemplateFile(null);
      setTemplateName("");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  }, [templateFile, templateName, templateType, toast]);

  return (
    <>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Templates</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="w-[200px] p-2 space-y-1">
                {isAdmin && (
                  <button
                    onClick={() => setIsCreateDialogOpen(true)}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-accent hover:text-accent-foreground"
                  >
                    <Plus className="w-4 h-4" />
                    Create Template
                  </button>
                )}
                <Link href="/templates">
                  <a className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-accent hover:text-accent-foreground">
                    <View className="w-4 h-4" />
                    View Templates
                  </a>
                </Link>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>

      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Template</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="templateName">Template Name</Label>
              <Input
                id="templateName"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                placeholder="Enter template name"
              />
            </div>
            <div>
              <Label htmlFor="templateType">Template Type</Label>
              <select
                id="templateType"
                value={templateType}
                onChange={(e) => setTemplateType(e.target.value as TemplateName)}
                className="w-full px-3 py-2 border rounded-md"
              >
                {TEMPLATE_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="templateFile">Template File (TSX/JSX)</Label>
              <div className="mt-1">
                <label 
                  htmlFor="templateFile" 
                  className="flex items-center justify-center w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  {templateFile ? templateFile.name : "Upload template file"}
                </label>
                <input
                  id="templateFile"
                  type="file"
                  accept=".tsx,.jsx"
                  onChange={(e) => setTemplateFile(e.target.files?.[0] || null)}
                  className="hidden"
                />
              </div>
            </div>
            <Button 
              className="w-full" 
              onClick={handleCreateTemplate}
            >
              Create Template
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}