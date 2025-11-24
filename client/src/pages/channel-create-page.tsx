import { useState, useEffect, useMemo } from "react";
import { useLocation } from "wouter";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertChannelSchema, type InsertChannel, type Template } from "@shared/schema";
import { useMutation, useQuery } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FormField, FormItem, FormLabel, FormControl, FormMessage, Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Smartphone, Monitor, ArrowLeft, Edit, ChevronDown } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { DefaultTemplate } from "@/templates/DefaultTemplate";
import { WhatsAppTemplate } from "@/templates/WhatsAppTemplate";
import { type Channel } from "@shared/schema";
import { LandingPageTemplateProps } from "@/templates/types";

const TEMPLATE_COMPONENTS: Record<string, React.ComponentType<LandingPageTemplateProps>> = {
  default: DefaultTemplate,
  whatsapp: WhatsAppTemplate,
};

type DeviceView = "mobile" | "desktop";

export default function ChannelCreatePage() {
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  
  // Detect if user is on mobile device
  const isMobileDevice = useMemo(() => {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  }, []);
  
  const [deviceView, setDeviceView] = useState<DeviceView>("mobile");
  const [showForm, setShowForm] = useState(true);
  const [logoPreview, setLogoPreview] = useState<string>("");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  
  // Get template and destination from URL params (memoized to avoid hydration issues)
  const templateSlug = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("template") || "default";
    return (slug === "default" || slug === "whatsapp") ? slug : "default";
  }, []);

  const destinationSlug = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const dest = params.get("destination");
    
    // If destination is explicitly provided and valid, use it
    if (dest && (dest === "telegram" || dest === "whatsapp" || dest === "form")) {
      return dest;
    }
    
    // Fallback: map template to destination for backwards compatibility
    // This ensures WhatsApp templates always create WhatsApp destinations
    const templateToDestinationMap: Record<string, "telegram" | "whatsapp" | "form"> = {
      "whatsapp": "whatsapp",
      "default": "telegram",
    };
    
    return templateToDestinationMap[templateSlug] || "telegram";
  }, [templateSlug]);

  const form = useForm<InsertChannel>({
    resolver: zodResolver(insertChannelSchema),
    defaultValues: {
      name: "",
      nickname: destinationSlug === "whatsapp" ? "" : "",
      subscribers: 1000, // Default for both destinations (DB column is NOT NULL)
      invite_link: destinationSlug === "whatsapp" ? "N/A" : "", // Placeholder for WhatsApp (DB column is NOT NULL)
      description: "",
      template: (templateSlug === "default" || templateSlug === "whatsapp") ? templateSlug : "default",
      destination: destinationSlug,
      whatsapp_number: "",
      whatsapp_message: "",
    },
  });

  const watchedValues = form.watch();

  // Create preview channel object from form values
  const previewChannel = useMemo<Channel>(() => ({
    id: 0,
    uuid: "preview",
    name: watchedValues.name || "Your Business Name",
    nickname: watchedValues.nickname || "business-name",
    subscribers: watchedValues.subscribers || 1000,
    logo: logoPreview || "https://via.placeholder.com/150",
    invite_link: watchedValues.invite_link || "#preview",
    description: watchedValues.description || "Your business description will appear here. Tell your audience what makes your business special.",
    created_at: new Date(),
    user_id: 0,
    custom_pixel_id: null,
    custom_access_token: null,
    custom_gtm_id: null,
    deleted: false,
    template: watchedValues.template || templateSlug,
    destination: watchedValues.destination || destinationSlug,
    whatsapp_number: watchedValues.whatsapp_number || null,
    whatsapp_message: watchedValues.whatsapp_message || null,
    template_data: null,
    template_id: null,
    template_category_id: null,
    destination_id: null,
  }), [watchedValues, logoPreview, templateSlug]);

  const createChannelMutation = useMutation({
    mutationFn: async (data: InsertChannel) => {
      const formData = new FormData();
      
      // Add logo file if available
      if (logoFile) {
        formData.append("logo", logoFile);
      }
      
      // Add other form fields (excluding logo which is already added)
      Object.entries(data).forEach(([key, value]) => {
        if (key !== "logo" && value !== undefined && value !== null && value !== "") {
          formData.append(key, String(value));
        }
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
      queryClient.invalidateQueries({ queryKey: ["/api/channels"] });
      toast({
        title: "Landing page created!",
        description: "Your channel landing page is now live.",
      });
      setLocation("/dashboard");
    },
    onError: (error: Error) => {
      toast({
        title: "Error creating channel",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertChannel) => {
    if (!logoFile) {
      toast({
        title: "Logo required",
        description: "Please upload a business logo",
        variant: "destructive",
      });
      return;
    }

    // Ensure WhatsApp destinations have safe defaults for hidden fields (DB columns are NOT NULL)
    if (data.destination === "whatsapp") {
      if (!data.subscribers) data.subscribers = 1000;
      if (!data.invite_link) data.invite_link = "N/A";
      if (!data.nickname) data.nickname = "";
    }

    createChannelMutation.mutate(data);
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const TemplateComponent = TEMPLATE_COMPONENTS[watchedValues.template || templateSlug] || DefaultTemplate;

  const isWhatsAppTemplate = watchedValues.template === "whatsapp" || templateSlug === "whatsapp";

  return (
    <div>
      <div className="bg-white border-b sticky top-0 z-20 shadow-sm">
        <div className="max-w-screen-2xl mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/templates")}
              data-testid="button-back-to-templates"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div className="hidden sm:block">
              <h1 className="text-lg font-semibold text-gray-900">Create Landing Page</h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isMobileDevice && (
              <span className="text-xs text-gray-500 hidden sm:inline">
                {deviceView === "desktop" ? "Click Mobile to edit" : "Preview mode"}
              </span>
            )}
            {!isMobileDevice && (
              <Button
                variant={deviceView === "desktop" ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setDeviceView("desktop");
                  setShowForm(false);
                }}
                data-testid="button-desktop-view"
              >
                <Monitor className="h-4 w-4 sm:mr-2" />
                <span className="hidden sm:inline">Desktop</span>
              </Button>
            )}
            <Button
              variant={deviceView === "mobile" ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setDeviceView("mobile");
                setShowForm(true);
              }}
              data-testid="button-mobile-view"
            >
              <Smartphone className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Mobile</span>
            </Button>
          </div>
        </div>
      </div>

      <div className={deviceView === "desktop" && !showForm ? "" : "max-w-screen-2xl mx-auto p-6"}>
        <div className={deviceView === "desktop" && !showForm ? "" : "grid lg:grid-cols-2 gap-6"}>
          {/* Form Side */}
          {(deviceView === "mobile" || showForm) && (
          <div className="space-y-6">
            <Card className="p-6">
              <FormProvider {...form}>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Business Name *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="My Awesome Business"
                              {...field}
                              data-testid="input-channel-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {destinationSlug === "telegram" && (
                      <FormField
                        control={form.control}
                        name="nickname"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Landing Page Nickname</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="my-business"
                                {...field}
                                data-testid="input-channel-nickname"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}

                    <div>
                      <FormLabel htmlFor="logo-input">Business Logo *</FormLabel>
                      <Input
                        id="logo-input"
                        type="file"
                        accept="image/*"
                        onChange={handleLogoChange}
                        className="mt-2"
                        data-testid="input-channel-logo"
                      />
                      {logoPreview && (
                        <div className="mt-3">
                          <img
                            src={logoPreview}
                            alt="Logo preview"
                            className="h-20 w-20 object-cover rounded-lg border"
                          />
                        </div>
                      )}
                    </div>

                    {destinationSlug === "telegram" && (
                      <>
                        <FormField
                          control={form.control}
                          name="subscribers"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Subscribers Count *</FormLabel>
                              <FormControl>
                                <Input
                                  type="number"
                                  placeholder="10000"
                                  {...field}
                                  onChange={(e) => field.onChange(parseInt(e.target.value))}
                                  data-testid="input-channel-subscribers"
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
                              <FormLabel>Invite Link *</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="https://t.me/joinchat/xxxxx"
                                  {...field}
                                  data-testid="input-channel-invite-link"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </>
                    )}

                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Tell your audience about your channel..."
                              className="min-h-[100px]"
                              {...field}
                              data-testid="input-channel-description"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {destinationSlug === "whatsapp" && (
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
                                  value={field.value || ""}
                                  data-testid="input-whatsapp-number"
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
                              <FormLabel>Default WhatsApp Message</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Hi, I'm interested in your services"
                                  {...field}
                                  value={field.value || ""}
                                  data-testid="input-whatsapp-message"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </>
                    )}

                    <Collapsible
                      open={isAdvancedOpen}
                      onOpenChange={setIsAdvancedOpen}
                      className="space-y-4"
                    >
                      <CollapsibleTrigger asChild>
                        <Button
                          type="button"
                          variant="outline"
                          className="w-full flex items-center justify-between"
                          data-testid="button-toggle-advanced"
                        >
                          <span>Advanced Options (Tracking Settings)</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              isAdvancedOpen ? "rotate-180" : ""
                            }`}
                          />
                        </Button>
                      </CollapsibleTrigger>
                      <CollapsibleContent className="space-y-4 pt-4">
                        <FormField
                          control={form.control}
                          name="custom_pixel_id"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Custom Facebook Pixel ID</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="123456789012345"
                                  {...field}
                                  value={field.value || ""}
                                  data-testid="input-custom-pixel-id"
                                />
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
                              <FormLabel>Custom Pixel Access Token</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="EAAxxxxxxxxxxxxx"
                                  {...field}
                                  value={field.value || ""}
                                  data-testid="input-custom-access-token"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="custom_gtm_id"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Custom Google Tag Manager ID</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="GTM-XXXXXX"
                                  {...field}
                                  value={field.value || ""}
                                  data-testid="input-custom-gtm-id"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </CollapsibleContent>
                    </Collapsible>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                      disabled={createChannelMutation.isPending}
                      data-testid="button-create-channel"
                    >
                      {createChannelMutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Creating...
                        </>
                      ) : (
                        "Create Landing Page"
                      )}
                    </Button>
                  </form>
                </Form>
              </FormProvider>
            </Card>
          </div>
          )}

          {/* Preview Side */}
          <div className={deviceView === "desktop" && !showForm ? "w-full min-h-screen" : "lg:sticky lg:top-24 lg:h-fit"}>
            {deviceView === "desktop" && !showForm ? (
              // Full screen desktop preview
              <div className="bg-white min-h-screen">
                <TemplateComponent
                  channel={previewChannel}
                  onTelegramClick={(e: React.MouseEvent) => e.preventDefault()}
                  agencyInfo={{
                    name: "MarketIQ",
                    url: "/",
                    footerPrefix: "Powered By",
                  }}
                  isPreview={true}
                />
              </div>
            ) : (
              // Mobile preview or desktop with form
              <div className="bg-white rounded-lg shadow-sm border p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">Live Preview</h3>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {deviceView === "mobile" ? "375px width" : "100% width"}
                  </span>
                </div>

                <div
                  className={`bg-gray-50 rounded-lg overflow-hidden border ${
                    deviceView === "mobile" ? "mx-auto" : ""
                  }`}
                  style={{ maxWidth: deviceView === "mobile" ? "375px" : "100%" }}
                >
                  <div className="bg-white overflow-y-auto" style={{ maxHeight: "80vh" }}>
                    <TemplateComponent
                      channel={previewChannel}
                      onTelegramClick={(e: React.MouseEvent) => e.preventDefault()}
                      agencyInfo={{
                        name: "MarketIQ",
                        url: "/",
                        footerPrefix: "Powered By",
                      }}
                      isPreview={true}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
