import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { insertChannelSchema } from "@shared/schema";
import { DEFAULT_TEMPLATE, type TemplateName } from "@shared/templates";
import { ChevronDown, ChevronUp, Settings, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { TEMPLATE_OPTIONS } from "@/templates/types";
import * as z from "zod";

interface ChannelFormProps {
  onSubmit: (data: FormData) => void;
  isLoading?: boolean;
  defaultTemplate?: TemplateName;
}

// Create a custom schema that has conditional fields based on template
const customFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  nickname: z.string().optional(),
  subscribers: z.coerce.number().min(0),
  invite_link: z.string().min(1, "Invite link is required"),
  description: z.string().optional(),
  custom_pixel_id: z.string().optional(),
  custom_access_token: z.string().optional(),
  template: z.string().min(1, "Template is required"),
  whatsapp_number: z.string().optional(),
  whatsapp_message: z.string().optional(),
})
.refine((data) => {
  // If this is a WhatsApp template, the WhatsApp number field should be filled
  if (data.template === 'whatsapp') {
    return !!data.whatsapp_number;
  }
  return true;
}, {
  message: "WhatsApp number is required for WhatsApp template",
  path: ["whatsapp_number"]
});

export function ChannelForm({ 
  onSubmit, 
  isLoading = false, 
  defaultTemplate = DEFAULT_TEMPLATE 
}: ChannelFormProps) {
  const [isAdditionalOpen, setIsAdditionalOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<string>(defaultTemplate);
  const [logoFile, setLogoFile] = useState<File | null>(null);

  const form = useForm({
    resolver: zodResolver(customFormSchema),
    defaultValues: {
      name: "",
      nickname: "",
      subscribers: 0,
      invite_link: "https://t.me/",
      description: "",
      custom_pixel_id: "",
      custom_access_token: "",
      template: defaultTemplate,
      whatsapp_number: "",
      whatsapp_message: ""
    }
  });
  
  console.log("Form errors:", form.formState.errors);
  
  // Update invite_link when WhatsApp number changes or template changes to WhatsApp
  useEffect(() => {
    const whatsappNumber = form.watch("whatsapp_number");
    const template = form.watch("template");
    
    if (template === 'whatsapp') {
      // Even if number is empty, set a placeholder link to satisfy validation
      if (!whatsappNumber) {
        form.setValue("invite_link", "https://wa.me/placeholder");
        return;
      }
      
      // Format number to remove spaces
      const formattedNumber = whatsappNumber.trim().replace(/\s+/g, '');
      const whatsappLink = `https://wa.me/${formattedNumber}`;
      
      // If there's a message, add it to the link
      const message = form.watch("whatsapp_message");
      const fullLink = message 
        ? `${whatsappLink}?text=${encodeURIComponent(message)}`
        : whatsappLink;
        
      form.setValue("invite_link", fullLink);
    }
  }, [form.watch("whatsapp_number"), form.watch("whatsapp_message"), form.watch("template")]);

  // Set subscribers to 0 for WhatsApp template
  useEffect(() => {
    const template = form.watch("template");
    if (template === 'whatsapp') {
      form.setValue("subscribers", 0);
    }
  }, [form.watch("template")]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    
    form.handleSubmit((data) => {
      console.log("Form data being submitted:", data);
      
      const formData = new FormData();

      // Add required fields
      formData.append("name", data.name);
      formData.append("nickname", data.nickname || "");
      formData.append("subscribers", String(data.subscribers));
      formData.append("invite_link", data.invite_link);
      formData.append("template", data.template);

      // Add optional fields
      if (data.description) {
        formData.append("description", data.description);
      }
      if (data.custom_pixel_id) {
        formData.append("custom_pixel_id", data.custom_pixel_id);
      }
      if (data.custom_access_token) {
        formData.append("custom_access_token", data.custom_access_token);
      }
      
      // Add WhatsApp fields if present
      if (data.whatsapp_number) {
        formData.append("whatsapp_number", data.whatsapp_number);
      }
      if (data.whatsapp_message) {
        formData.append("whatsapp_message", data.whatsapp_message);
      }

      // Add logo if present
      if (logoFile) {
        formData.append("logo", logoFile);
      }

      // Debug output
      console.log('FormData entries:', {
        name: formData.get('name'),
        template: formData.get('template'),
        subscribers: formData.get('subscribers'),
        invite_link: formData.get('invite_link'),
        whatsapp_number: formData.get('whatsapp_number'),
        whatsapp_message: formData.get('whatsapp_message')
      });

      onSubmit(formData);
    })();
  };

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit} className="space-y-4 pb-6">
        <FormField
          control={form.control}
          name="template"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Landing Page Template</FormLabel>
              <Select
                onValueChange={(value) => {
                  field.onChange(value);
                  setSelectedTemplate(value);
                }}
                value={field.value}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a template" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {TEMPLATE_OPTIONS.map(template => (
                    <SelectItem
                      key={template.id}
                      value={template.id}
                    >
                      <div>
                        <div className="font-medium">{template.name}</div>
                        <div className="text-sm text-gray-500">{template.description}</div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Channel Name</FormLabel>
              <FormControl>
                <Input placeholder="Enter channel name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="nickname"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nickname (Optional)</FormLabel>
              <FormControl>
                <Input placeholder="Channel nickname or alias" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {selectedTemplate !== 'whatsapp' && (
          <FormField
            control={form.control}
            name="subscribers"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Number of Subscribers</FormLabel>
                <FormControl>
                  <Input 
                    type="number" 
                    placeholder="Enter subscriber count"
                    {...field}
                    onChange={(e) => field.onChange(parseInt(e.target.value) || 0)} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        {/* Logo field with manual handling */}
        <div className="space-y-2">
          <div className="font-medium">Channel Logo</div>
          <Input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const files = e.target.files;
              if (files && files.length > 0) {
                setLogoFile(files[0]);
              }
            }}
          />
          {/* Hidden error message placeholder for consistent spacing */}
          <div className="min-h-[20px]"></div>
        </div>

        {selectedTemplate === 'whatsapp' ? (
          <>
            <FormField
              control={form.control}
              name="whatsapp_number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>WhatsApp Number</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="+91 9876543210" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="whatsapp_message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Pre-filled Message (Optional)</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Hello, I want to contact you about..." 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </>
        ) : (
          <FormField
            control={form.control}
            name="invite_link"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Telegram Invite Link</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="https://t.me/your_channel" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Enter channel description"
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Collapsible
          open={isAdditionalOpen}
          onOpenChange={setIsAdditionalOpen}
          className="border rounded-lg p-4 space-y-2"
        >
          <div className="flex items-center justify-between">
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2 w-full justify-between">
                <div className="flex items-center gap-2">
                  <Settings className="h-4 w-4" />
                  <span>Additional Details</span>
                </div>
                {isAdditionalOpen ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </Button>
            </CollapsibleTrigger>
          </div>
          <CollapsibleContent className="space-y-4 pt-4">
            <FormField
              control={form.control}
              name="custom_pixel_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Custom Facebook Pixel ID</FormLabel>
                  <FormControl>
                    <Input placeholder="Optional" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="custom_access_token"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Custom Facebook Access Token</FormLabel>
                  <FormControl>
                    <Input placeholder="Optional" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CollapsibleContent>
        </Collapsible>

        <div className="sticky bottom-0 pt-4 bg-white">
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Create Channel
          </Button>
        </div>
      </form>
    </Form>
  );
}