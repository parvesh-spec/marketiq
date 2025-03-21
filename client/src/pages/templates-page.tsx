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
import { LightPatternTemplate } from "@/templates/LightPatternTemplate";
import { VisaAgencyTemplate } from "@/templates/VisaAgencyTemplate";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ChannelForm } from "@/components/channel-form";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { type Channel } from "@shared/schema";
import { TemplateName } from "@/templates/types";

// Dummy channel data for preview
const PREVIEW_CHANNEL: Channel = {
  id: 0,
  name: "Sample Channel",
  nickname: "sample_channel",
  subscribers: 10000,
  logo: "https://via.placeholder.com/150",
  invite_link: "#preview",
  description: "This is a preview of how your channel will look with this template.",
  uuid: "preview",
  user_id: 0,
  created_at: new Date(),
  custom_pixel_id: null,
  custom_access_token: null,
  deleted: false,
  template: "default"
};

// Dummy function to handle telegram click for preview
const dummyTelegramClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
  e.preventDefault();
};

// Define the template component type
type TemplateComponentProps = {
  channel: Channel;
  onTelegramClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};

// Create template components with consistent prop interface
const TEMPLATE_COMPONENTS: Record<TemplateName, React.ComponentType<TemplateComponentProps>> = {
  default: (props: TemplateComponentProps) => <DefaultTemplate channel={props.channel} onTelegramClick={dummyTelegramClick} />,
  modern: (props: TemplateComponentProps) => <ModernTemplate channel={props.channel} onTelegramClick={dummyTelegramClick} />,
  minimal: (props: TemplateComponentProps) => <MinimalTemplate channel={props.channel} onTelegramClick={dummyTelegramClick} />,
  professional: (props: TemplateComponentProps) => <ProfessionalTemplate channel={props.channel} onTelegramClick={dummyTelegramClick} />,
  dark: (props: TemplateComponentProps) => <DarkTemplate channel={props.channel} onTelegramClick={dummyTelegramClick} />,
  lightPattern: (props: TemplateComponentProps) => <LightPatternTemplate channel={props.channel} onTelegramClick={dummyTelegramClick} />,
  visaAgency: (props: TemplateComponentProps) => <VisaAgencyTemplate channel={props.channel} onTelegramClick={dummyTelegramClick} />
};

export default function TemplatesPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateName | null>(null);

  const templatesQuery = useQuery({
    queryKey: ["/api/templates"],
  });

  const createChannelMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      if (selectedTemplate && !formData.get('template')) {
        formData.set('template', selectedTemplate);
      }

      console.log('Form data being sent:', {
        template: formData.get('template'),
        name: formData.get('name'),
        subscribers: formData.get('subscribers'),
      });

      const res = await fetch("/api/channels", {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      if (!res.ok) {
        throw new Error(await res.text());
      }
      return res.json();
    },
    onSuccess: (newChannel) => {
      console.log('Created channel with template:', newChannel.template);
      const currentChannels = queryClient.getQueryData<Channel[]>(["/api/channels"]) || [];
      queryClient.setQueryData(
        ["/api/channels"],
        [newChannel, ...currentChannels]
      );

      toast({
        title: "Channel created",
        description: "Your landing page has been generated successfully.",
      });
      setIsCreateDialogOpen(false);
      setLocation("/");
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleUseTemplate = (templateId: TemplateName) => {
    console.log('Selected template:', templateId);
    setSelectedTemplate(templateId);
    setIsCreateDialogOpen(true);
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
          {(Object.entries(TEMPLATE_COMPONENTS) as [TemplateName, React.ComponentType<TemplateComponentProps>][]).map(([id, Template]) => (
            <Card key={id} className="overflow-hidden">
              <CardHeader>
                <CardTitle className="capitalize">{id.replace(/([A-Z])/g, ' $1').trim()} Template</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-[400px] overflow-y-auto border-t">
                  <div className="transform scale-[0.4] origin-top">
                    <Template 
                      channel={PREVIEW_CHANNEL}
                      onTelegramClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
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

      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-h-[90vh] flex flex-col gap-0 p-0">
          <div className="flex-1 overflow-y-auto px-6">
            <ChannelForm
              onSubmit={(formData) => {
                if (selectedTemplate) {
                  formData.set('template', selectedTemplate);
                  console.log('Adding template to form:', selectedTemplate);
                }
                createChannelMutation.mutate(formData);
              }}
              isLoading={createChannelMutation.isPending}
              defaultTemplate={selectedTemplate as TemplateName}
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}