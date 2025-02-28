import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, ArrowLeft } from "lucide-react";
import { Link, useLocation } from "wouter";
import { DefaultTemplate } from "@/templates/DefaultTemplate";
import { ModernTemplate } from "@/templates/ModernTemplate";
import { MinimalTemplate } from "@/templates/MinimalTemplate";
import { ProfessionalTemplate } from "@/templates/ProfessionalTemplate";
import { DarkTemplate } from "@/templates/DarkTemplate";

// Dummy channel data for preview
const PREVIEW_CHANNEL = {
  name: "Sample Channel",
  nickname: "sample_channel",
  subscribers: 10000,
  logo: "https://via.placeholder.com/150",
  inviteLink: "#preview",
  description: "This is a preview of how your channel will look with this template.",
  uuid: "preview",
};

const TEMPLATE_COMPONENTS = {
  default: DefaultTemplate,
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  professional: ProfessionalTemplate,
  dark: DarkTemplate,
};

export default function TemplatesPage() {
  const [, setLocation] = useLocation();
  
  // We'll implement this API endpoint later
  const templatesQuery = useQuery({
    queryKey: ["/api/templates"],
  });

  const handleUseTemplate = (templateId: string) => {
    setLocation(`/?template=${templateId}`);
  };

  if (templatesQuery.isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-border" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={() => setLocation("/")} className="p-2">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Landing Page Templates</h1>
            <p className="text-gray-600">Choose a template for your channel landing page</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(TEMPLATE_COMPONENTS).map(([id, Template]) => (
            <Card key={id} className="overflow-hidden">
              <CardHeader>
                <CardTitle className="capitalize">{id} Template</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-[400px] overflow-y-auto border-t">
                  <div className="transform scale-[0.4] origin-top">
                    <Template 
                      channel={PREVIEW_CHANNEL}
                      onTelegramClick={(e) => {
                        e.preventDefault();
                      }}
                    />
                  </div>
                </div>
                <div className="p-4 bg-gray-50 border-t">
                  <Button 
                    className="w-full"
                    onClick={() => handleUseTemplate(id)}
                  >
                    Use Template
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
