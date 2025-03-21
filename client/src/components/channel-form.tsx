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
import { useState } from "react";
import { TEMPLATE_OPTIONS } from "@/templates/types";

interface ChannelFormProps {
  onSubmit: (data: FormData) => void;
  isLoading?: boolean;
  defaultTemplate?: TemplateName;
}

export function ChannelForm({ 
  onSubmit, 
  isLoading = false, 
  defaultTemplate = DEFAULT_TEMPLATE 
}: ChannelFormProps) {
  const [isAdditionalOpen, setIsAdditionalOpen] = useState(false);

  // Extend the form schema to include logo field
  type FormValues = {
    name: string;
    nickname: string;
    subscribers: number;
    invite_link: string;
    description: string;
    custom_pixel_id: string;
    custom_access_token: string;
    template: TemplateName;
    logo?: FileList; // Add logo as optional FileList type
  };

  // Create a custom resolver that extends the schema to handle the logo field
  const form = useForm<FormValues>({
    resolver: async (data, context, options) => {
      // Use the existing schema to validate most fields
      const basicResult = await zodResolver(insertChannelSchema)(
        // Filter out the logo field which isn't in the schema
        { ...data, logo: undefined }, 
        context, 
        options
      );
      
      // If there are errors in the basic validation, return them
      if (basicResult.errors && Object.keys(basicResult.errors).length > 0) {
        return basicResult;
      }
      
      // Return the values with the logo field added back in
      return {
        values: { ...basicResult.values, logo: data.logo },
        errors: basicResult.errors
      };
    },
    defaultValues: {
      name: "",
      nickname: "",
      subscribers: 0,
      invite_link: "",
      description: "",
      custom_pixel_id: "",
      custom_access_token: "",
      template: defaultTemplate
    }
  });

  const handleSubmit = form.handleSubmit((data) => {
    const formData = new FormData();

    // Debug logs
    console.log('\n=== Channel Form Submission Debug ===');
    console.log('Form data:', data);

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

    // Add logo if present (we can't use form.getValues directly for file inputs)
    const logoElement = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (logoElement && logoElement.files && logoElement.files.length > 0) {
      formData.append("logo", logoElement.files[0]);
    }

    // Debug output
    console.log('FormData entries:', {
      name: formData.get('name'),
      template: formData.get('template'),
      subscribers: formData.get('subscribers'),
      invite_link: formData.get('invite_link')
    });

    onSubmit(formData);
  });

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
                onValueChange={field.onChange}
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
                  onChange={(e) => field.onChange(parseInt(e.target.value))} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="logo"
          render={({ field: { value, onChange, ...field } }) => (
            <FormItem>
              <FormLabel>Channel Logo</FormLabel>
              <FormControl>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => onChange(e.target.files)}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="invite_link"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                {form.watch('template') === 'visaAgency' 
                  ? 'WhatsApp Number (with country code)' 
                  : 'Telegram Invite Link'}
              </FormLabel>
              <FormControl>
                <Input 
                  placeholder={form.watch('template') === 'visaAgency' 
                    ? "919876543210 (include country code)" 
                    : "https://t.me/your_channel"} 
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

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