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
import { ChevronDown, ChevronUp, Settings } from "lucide-react";
import { useState } from "react";
import { Loader2 } from "lucide-react";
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

  console.log('ChannelForm initialized with defaultTemplate:', defaultTemplate);

  const form = useForm({
    resolver: zodResolver(insertChannelSchema),
    defaultValues: {
      name: "",
      nickname: "",
      subscribers: 0,
      invite_link: "",
      description: "",
      logo: undefined,
      custom_pixel_id: "",
      custom_access_token: "",
      template: defaultTemplate, // Ensure template has default value
    },
  });

  const handleSubmit = form.handleSubmit((data) => {
    const formData = new FormData();

    console.log('\n=== Channel Form Submission Debug ===');
    console.log('Form data before FormData creation:', {
      ...data,
      template: data.template || defaultTemplate, // Use default if undefined
    });

    // Add all fields to FormData
    formData.append("name", data.name);
    formData.append("nickname", data.nickname || "");
    formData.append("subscribers", String(data.subscribers));
    formData.append("invite_link", data.invite_link);
    formData.append("template", data.template || defaultTemplate); // Always use a valid template

    if (data.description) {
      formData.append("description", data.description);
    }
    if (data.custom_pixel_id) {
      formData.append("custom_pixel_id", data.custom_pixel_id);
    }
    if (data.custom_access_token) {
      formData.append("custom_access_token", data.custom_access_token);
    }

    const logoFiles = form.getValues("logo");
    if (logoFiles?.[0]) {
      formData.append("logo", logoFiles[0]);
    }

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
                value={field.value || defaultTemplate} // Use value instead of defaultValue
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
                      className="py-3 cursor-pointer hover:bg-accent"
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
                <Input {...field} />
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
                <Input {...field} placeholder="Channel nickname or alias" />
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
                <Input type="number" {...field} onChange={(e) => field.onChange(parseInt(e.target.value))} />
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
              <FormLabel>Telegram Invite Link</FormLabel>
              <FormControl>
                <Input {...field} />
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
                <Textarea {...field} />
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
                    <Input {...field} placeholder="Optional" />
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
                    <Input {...field} placeholder="Optional" />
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