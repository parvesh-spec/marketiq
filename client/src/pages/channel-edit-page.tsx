import { useState, useEffect, useMemo } from "react";
import { useLocation, useParams } from "wouter";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertChannelSchema, type InsertChannel, type Channel } from "@shared/schema";
import { useMutation, useQuery } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FormField, FormItem, FormLabel, FormControl, FormMessage, Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Smartphone, Monitor, ArrowLeft, ChevronDown } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { DefaultTemplate } from "@/templates/DefaultTemplate";
import { WhatsAppTemplate } from "@/templates/WhatsAppTemplate";
import { LandingPageTemplateProps } from "@/templates/types";

const TEMPLATE_COMPONENTS: Record<string, React.ComponentType<LandingPageTemplateProps>> = {
  default: DefaultTemplate,
  whatsapp: WhatsAppTemplate,
};

type DeviceView = "mobile" | "desktop";

export default function ChannelEditPage() {
  const params = useParams();
  const channelUuid = params.uuid;
  const [, setLocation] = useLocation();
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

  // Fetch existing channel data
  const channelQuery = useQuery<Channel>({
    queryKey: ["/api/channels", channelUuid],
    queryFn: async () => {
      if (!channelUuid) throw new Error("Channel UUID is required");
      console.log('🔄 Fetching channel data for UUID:', channelUuid);
      const res = await fetch(`/api/channels/${channelUuid}`, {
        credentials: "include",
        cache: "no-store", // Force browser to not use cache
      });
      if (!res.ok) throw new Error("Failed to fetch channel");
      const data = await res.json();
      console.log('✅ Received channel data:', { name: data.name, id: data.id });
      return data;
    },
    enabled: !!channelUuid,
    staleTime: 0, // Always fetch fresh data when edit page opens
    gcTime: 0, // Don't cache data for edit page
    refetchOnMount: true, // Always refetch when component mounts
    refetchOnWindowFocus: false, // Don't refetch on window focus to avoid unnecessary calls
  });

  const form = useForm<InsertChannel>({
    resolver: zodResolver(insertChannelSchema),
    defaultValues: {
      name: "",
      nickname: "",
      subscribers: 1000,
      invite_link: "",
      description: "",
      template: "default",
      destination: "telegram",
      whatsapp_number: "",
      whatsapp_message: "",
      custom_pixel_id: "",
      custom_access_token: "",
      custom_gtm_id: "",
    },
  });

  // Pre-fill form when channel data loads
  useEffect(() => {
    if (channelQuery.data) {
      const channel = channelQuery.data;
      console.log('📝 Resetting form with channel data:', { name: channel.name, id: channel.id });
      
      const templateValue = (channel.template === "default" || channel.template === "whatsapp") 
        ? channel.template 
        : "default" as const;
      const destinationValue = (channel.destination === "telegram" || channel.destination === "whatsapp" || channel.destination === "form")
        ? channel.destination
        : "telegram" as const;
      
      form.reset({
        name: channel.name,
        nickname: channel.nickname || "",
        subscribers: channel.subscribers,
        invite_link: channel.invite_link,
        description: channel.description || "",
        template: templateValue,
        destination: destinationValue,
        whatsapp_number: channel.whatsapp_number || "",
        whatsapp_message: channel.whatsapp_message || "",
        custom_pixel_id: channel.custom_pixel_id || "",
        custom_access_token: channel.custom_access_token || "",
        custom_gtm_id: channel.custom_gtm_id || "",
      });
      setLogoPreview(channel.logo);
      console.log('✅ Form reset complete');
    }
  }, [channelQuery.data]);

  const watchedValues = form.watch();
  const destinationSlug = watchedValues.destination || "telegram";

  // Create preview channel object from form values
  const previewChannel = useMemo<Channel>(() => ({
    id: channelQuery.data?.id || 0,
    uuid: channelQuery.data?.uuid || "preview",
    name: watchedValues.name || "Your Business Name",
    nickname: watchedValues.nickname || "business-name",
    subscribers: watchedValues.subscribers || 1000,
    logo: logoPreview || channelQuery.data?.logo || "https://via.placeholder.com/150",
    invite_link: watchedValues.invite_link || "#preview",
    description: watchedValues.description || "Your business description will appear here.",
    created_at: channelQuery.data?.created_at || new Date(),
    user_id: channelQuery.data?.user_id || 0,
    custom_pixel_id: watchedValues.custom_pixel_id || null,
    custom_access_token: watchedValues.custom_access_token || null,
    custom_gtm_id: watchedValues.custom_gtm_id || null,
    deleted: false,
    template: watchedValues.template || "default",
    destination: watchedValues.destination || "telegram",
    whatsapp_number: watchedValues.whatsapp_number || null,
    whatsapp_message: watchedValues.whatsapp_message || null,
    template_data: channelQuery.data?.template_data || null,
    template_id: channelQuery.data?.template_id || null,
    template_category_id: channelQuery.data?.template_category_id || null,
    destination_id: channelQuery.data?.destination_id || null,
  }), [watchedValues, logoPreview, channelQuery.data]);

  const updateChannelMutation = useMutation({
    mutationFn: async (data: InsertChannel) => {
      if (!channelQuery.data?.id) throw new Error("Channel ID is required");
      
      const formData = new FormData();
      
      // Add logo file if changed
      if (logoFile) {
        formData.append("logo", logoFile);
      }
      
      // Add other form fields
      Object.entries(data).forEach(([key, value]) => {
        if (key !== "logo" && value !== undefined && value !== null && value !== "") {
          formData.append(key, String(value));
        }
      });

      const res = await fetch(`/api/channels/${channelQuery.data.id}`, {
        method: "PATCH",
        body: formData,
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error(await res.text());
      }

      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/channels"] });
      queryClient.invalidateQueries({ queryKey: ["/api/channels", channelUuid] });
      toast({
        title: "Landing page updated!",
        description: "Your changes have been saved successfully.",
      });
      setLocation("/dashboard");
    },
    onError: (error: Error) => {
      toast({
        title: "Error updating channel",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertChannel) => {
    // Ensure WhatsApp destinations have safe defaults for hidden fields
    if (data.destination === "whatsapp") {
      if (!data.subscribers) data.subscribers = 1000;
      if (!data.invite_link) data.invite_link = "N/A";
      if (!data.nickname) data.nickname = "";
    }

    updateChannelMutation.mutate(data);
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

  const TemplateComponent = TEMPLATE_COMPONENTS[watchedValues.template || "default"] || DefaultTemplate;

  if (channelQuery.isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }

  if (!channelQuery.data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Channel not found</h2>
        <Button onClick={() => setLocation("/dashboard")} variant="outline">
          Back to Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div>
      <div className="bg-white border-b sticky top-0 z-20 shadow-sm">
        <div className="max-w-screen-2xl mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/dashboard")}
              data-testid="button-back-to-dashboard"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div className="hidden sm:block">
              <h1 className="text-lg font-semibold text-gray-900">Edit Landing Page</h1>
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
                      <FormLabel htmlFor="logo-input">Business Logo</FormLabel>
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
                      disabled={updateChannelMutation.isPending}
                      data-testid="button-update-channel"
                    >
                      {updateChannelMutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Updating...
                        </>
                      ) : (
                        "Update Landing Page"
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
