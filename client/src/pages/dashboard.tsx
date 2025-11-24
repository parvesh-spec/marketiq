import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useAuth } from "@/hooks/use-auth";
import { useMutation, useQuery } from "@tanstack/react-query";
import { type Channel, type TemplateCategory, type Template, type Destination } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Loader2,
  Plus,
  Users,
  Trash2,
  Edit,
  Search,
  Copy,
  Check,
  LogOut,
  Layout
} from "lucide-react";
import { Link, useLocation } from "wouter";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";
import { ChannelForm } from "@/components/channel-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatIndianNumber } from "@/lib/utils";


// Quick Create Dialog Component
function QuickCreateDialog({
  isOpen,
  onOpenChange
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [selectedDestinationId, setSelectedDestinationId] = useState<number | null>(null);
  const [selectedTemplateSlug, setSelectedTemplateSlug] = useState<string | null>(null);

  const destinationsQuery = useQuery<Destination[]>({
    queryKey: ["/api/destinations"],
    enabled: isOpen,
  });

  const templatesQuery = useQuery<Template[]>({
    queryKey: ["/api/templates"],
    enabled: isOpen,
  });

  // Filter templates by selected destination
  const filteredTemplates = templatesQuery.data?.filter(
    template => selectedDestinationId === null || template.destinationId === selectedDestinationId
  ) || [];

  // Get destinations that have at least one template
  const destinationsWithTemplates = destinationsQuery.data?.filter(destination =>
    templatesQuery.data?.some(template => template.destinationId === destination.id)
  ) || [];

  // Auto-select first destination that has templates
  useEffect(() => {
    if (destinationsWithTemplates.length > 0 && !selectedDestinationId) {
      setSelectedDestinationId(destinationsWithTemplates[0].id);
    }
  }, [destinationsWithTemplates.length, selectedDestinationId]);

  // Reset template selection when destination changes
  useEffect(() => {
    if (filteredTemplates.length > 0) {
      setSelectedTemplateSlug(filteredTemplates[0].slug);
    } else {
      setSelectedTemplateSlug(null);
    }
  }, [selectedDestinationId, filteredTemplates.length]);

  const handleProceed = () => {
    if (selectedTemplateSlug && selectedDestinationId) {
      // Find destination slug for URL param
      const destination = destinationsQuery.data?.find(d => d.id === selectedDestinationId);
      const destinationSlug = destination?.slug || 'telegram';
      setLocation(`/channels/new?template=${selectedTemplateSlug}&destination=${destinationSlug}`);
      onOpenChange(false);
    }
  };

  const isLoading = destinationsQuery.isLoading || templatesQuery.isLoading;
  const hasError = destinationsQuery.isError || templatesQuery.isError;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" data-testid="dialog-quick-create">
        <DialogHeader>
          <DialogTitle>Create New Landing Page</DialogTitle>
          <DialogDescription>
            Select a destination and template to get started with your landing page.
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
          </div>
        ) : hasError ? (
          <div className="text-center py-8 text-red-600">
            Failed to load templates. Please try again.
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Destination</label>
              <Select
                value={selectedDestinationId?.toString()}
                onValueChange={(value) => setSelectedDestinationId(parseInt(value))}
              >
                <SelectTrigger data-testid="select-destination">
                  <SelectValue placeholder="Select a destination" />
                </SelectTrigger>
                <SelectContent>
                  {destinationsWithTemplates.map((destination) => (
                    <SelectItem key={destination.id} value={destination.id.toString()}>
                      {destination.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Template</label>
              <Select
                value={selectedTemplateSlug || ""}
                onValueChange={setSelectedTemplateSlug}
                disabled={filteredTemplates.length === 0}
              >
                <SelectTrigger data-testid="select-template">
                  <SelectValue placeholder={filteredTemplates.length === 0 ? "No templates available" : "Select a template"} />
                </SelectTrigger>
                <SelectContent>
                  {filteredTemplates.map((template) => (
                    <SelectItem key={template.id} value={template.slug}>
                      {template.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {filteredTemplates.length === 0 && (
                <p className="text-xs text-gray-500">
                  No templates available for this destination
                </p>
              )}
            </div>

            <div className="flex gap-2 pt-4">
              <Button
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="flex-1"
                data-testid="button-cancel-create"
              >
                Cancel
              </Button>
              <Button
                onClick={handleProceed}
                disabled={!selectedTemplateSlug}
                className="flex-1 bg-blue-500 hover:bg-blue-600"
                data-testid="button-proceed-create"
              >
                Proceed
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

// Create Channel Dialog Component
function CreateChannelDialog({
  isOpen,
  onOpenChange
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { toast } = useToast();

  // Fix cache handling in create channel mutation
  const createChannelMutation = useMutation({
    mutationFn: async (formData: FormData) => {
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
      // Instead of directly setting cache, invalidate the query to trigger a fresh fetch
      queryClient.invalidateQueries({ queryKey: ["/api/channels"] });

      toast({
        title: "Channel created",
        description: "Your landing page has been generated successfully.",
      });
      onOpenChange(false);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  return (
    <Dialog
      open={isOpen}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="max-h-[90vh] flex flex-col gap-0 p-0">
        <DialogHeader className="p-6 pb-4">
          <DialogTitle>Create New Channel Landing Page</DialogTitle>
          <DialogDescription>
            Fill in the details below to create a new landing page for your Telegram channel.
          </DialogDescription>
        </DialogHeader>
        <div className="flex-1 overflow-y-auto px-6">
          <ChannelForm
            onSubmit={(formData) => createChannelMutation.mutate(formData)}
            isLoading={createChannelMutation.isPending}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Main Dashboard Component
export default function Dashboard() {
  const { toast } = useToast();
  const { user, isLoading, logoutMutation } = useAuth();
  const [, setLocation] = useLocation();
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDestinationId, setSelectedDestinationId] = useState<string>("all");
  const [selectedTemplateSlug, setSelectedTemplateSlug] = useState<string>("all");

  const channelsQuery = useQuery<Channel[]>({
    queryKey: ["/api/channels"],
  });

  const destinationsQuery = useQuery<Destination[]>({
    queryKey: ["/api/destinations"],
  });

  const templatesQuery = useQuery<Template[]>({
    queryKey: ["/api/templates"],
  });

  const deleteChannelMutation = useMutation({
    mutationFn: async (id: number) => {
      console.log('Attempting to delete channel:', id);
      const res = await fetch(`/api/channels/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) {
        const errorText = await res.text();
        console.error('Delete channel failed:', errorText);
        throw new Error(errorText);
      }
      return id;
    },
    onSuccess: (deletedId) => {
      console.log('Channel deleted successfully:', deletedId);
      // Update the channels data in the cache by filtering out the deleted channel
      const currentChannels = queryClient.getQueryData<Channel[]>(["/api/channels"]) || [];
      queryClient.setQueryData(
        ["/api/channels"],
        currentChannels.filter(channel => channel.id !== deletedId)
      );

      toast({
        title: "Channel deleted",
        description: "Your landing page has been deleted successfully.",
      });
    },
    onError: (error: Error) => {
      console.error('Delete channel mutation error:', error);
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Get templates that have at least one channel
  const templatesWithChannels = templatesQuery.data?.filter(template =>
    channelsQuery.data?.some(channel => channel.template === template.slug)
  ) || [];

  // Filter channels based on search query, destination, and template
  const filteredChannels = channelsQuery.data?.filter(channel => {
    const matchesSearch = channel.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDestination = selectedDestinationId === "all" || channel.destination_id === parseInt(selectedDestinationId);
    const matchesTemplate = selectedTemplateSlug === "all" || channel.template === selectedTemplateSlug;
    return matchesSearch && matchesDestination && matchesTemplate;
  }) || [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-border" />
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Landing Pages</h2>
            <p className="text-sm sm:text-base text-gray-600">Manage your Telegram channel landing pages</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
              <Input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-white border-gray-200 focus-visible:ring-blue-500"
              />
            </div>
            
            <Select value={selectedDestinationId} onValueChange={setSelectedDestinationId}>
              <SelectTrigger className="w-full sm:w-40 bg-white" data-testid="select-destination-filter">
                <SelectValue placeholder="Destination" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Destinations</SelectItem>
                {destinationsQuery.data?.map((destination) => (
                  <SelectItem key={destination.id} value={destination.id.toString()}>
                    {destination.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedTemplateSlug} onValueChange={setSelectedTemplateSlug}>
              <SelectTrigger className="w-full sm:w-40 bg-white" data-testid="select-template-filter">
                <SelectValue placeholder="Template" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Templates</SelectItem>
                {templatesWithChannels.map((template) => (
                  <SelectItem key={template.id} value={template.slug}>
                    {template.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Button
              onClick={() => setIsCreateDialogOpen(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white shadow-md"
              data-testid="button-create-new"
            >
              <Plus className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Create New</span>
              <span className="sm:hidden">Create</span>
            </Button>
          </div>
        </div>

          {filteredChannels.length === 0 ? (
            <div className="text-center py-16 px-4">
              <div className="max-w-md mx-auto">
                <div className="rounded-full bg-blue-100 p-3 w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                  <Plus className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">No Landing Pages Yet</h3>
                <p className="text-gray-600 mb-6">
                  Create your first landing page to start converting Telegram channel visitors into subscribers.
                </p>
                <Button 
                  onClick={() => setIsCreateDialogOpen(true)}
                  className="bg-blue-500 hover:bg-blue-600 text-white shadow-md"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Landing Page
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filteredChannels.map((channel) => (
                <Card
                  key={channel.id}
                  className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-white border-gray-200"
                >
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <img src={channel.logo} alt={channel.name} className="w-12 h-12 rounded-full object-cover shadow-md" />
                      <div>
                        <CardTitle className="text-gray-800">{channel.name}</CardTitle>
                        {channel.nickname && (
                          <p className="text-sm text-gray-500">({channel.nickname})</p>
                        )}
                        <p className="text-sm text-gray-500">{formatIndianNumber(channel.subscribers)} subscribers</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        className="flex-1 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200"
                        onClick={() => {
                          const url = `${window.location.origin}/channels/${channel.uuid}`;
                          navigator.clipboard.writeText(url);
                          toast({
                            title: "URL copied",
                            description: "Landing page URL copied to clipboard",
                          });
                        }}
                      >
                        Copy URL
                      </Button>
                      <Button
                        variant="outline"
                        className="hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200"
                        onClick={() => {
                          setLocation(`/channels/${channel.uuid}/edit`);
                        }}
                        data-testid="button-edit-channel"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        className="hover:bg-red-50 hover:text-red-600 hover:border-red-200"
                        onClick={() => {
                          if (confirm("Are you sure you want to delete this channel?")) {
                            deleteChannelMutation.mutate(channel.id);
                          }
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
      </div>

      <QuickCreateDialog
        isOpen={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
      />
    </>
  );
}