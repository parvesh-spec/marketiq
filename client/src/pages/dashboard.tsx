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
import { type Channel } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Loader2,
  Plus,
  Users,
  Trash2,
  Info,
  Search,
  Copy,
  Check,
  LogOut,
  Settings
} from "lucide-react";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";
import { ChannelForm } from "@/components/channel-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { formatIndianNumber } from "@/lib/utils";
import { TemplateDropdown } from "@/components/template-dropdown";


// Channel Info Dialog Component
function ChannelInfoDialog({
  channel,
  isOpen,
  onOpenChange
}: {
  channel: Channel | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { toast } = useToast();
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedChannel, setEditedChannel] = useState<Partial<Channel>>({});
  const [newLogo, setNewLogo] = useState<File | null>(null);

  const updateChannelMutation = useMutation({
    mutationFn: async (data: Partial<Channel>) => {
      const formData = new FormData();

      // Add all fields to formData
      if (data.name) formData.append('name', data.name);
      if (data.nickname) formData.append('nickname', data.nickname);
      if (data.subscribers) formData.append('subscribers', String(data.subscribers));
      if (data.description) formData.append('description', data.description);
      if (data.invite_link) formData.append('invite_link', data.invite_link);

      // Add logo if changed
      if (newLogo) {
        formData.append('logo', newLogo);
      }

      const res = await fetch(`/api/channels/${channel?.id}`, {
        method: "PATCH",
        body: formData,
        credentials: "include",
      });
      if (!res.ok) {
        throw new Error(await res.text());
      }
      return res.json();
    },
    onSuccess: (updatedChannel) => {
      // Update the channels data in the cache
      const currentChannels = queryClient.getQueryData<Channel[]>(["/api/channels"]) || [];
      queryClient.setQueryData(
        ["/api/channels"],
        currentChannels.map(c => c.id === updatedChannel.id ? updatedChannel : c)
      );

      toast({
        title: "Channel updated",
        description: "Changes have been saved successfully.",
      });
      setIsEditing(false);
      setNewLogo(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleCopy = (text: string | undefined | null, field: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    toast({
      title: "Copied!",
      description: "Text copied to clipboard",
    });
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSave = () => {
    if (!channel || Object.keys(editedChannel).length === 0) return;
    updateChannelMutation.mutate(editedChannel);
  };

  useEffect(() => {
    if (channel && isEditing) {
      setEditedChannel({
        name: channel.name,
        nickname: channel.nickname,
        subscribers: channel.subscribers,
        description: channel.description,
        invite_link: channel.invite_link,
      });
    } else {
      setEditedChannel({});
    }
  }, [channel, isEditing]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Channel Details</DialogTitle>
          <div className="flex justify-end">
            <Button
              variant="outline"
              onClick={() => {
                if (isEditing) {
                  setIsEditing(false);
                  setEditedChannel({});
                  setNewLogo(null);
                } else {
                  setIsEditing(true);
                }
              }}
            >
              {isEditing ? "Cancel" : "Edit"}
            </Button>
          </div>
        </DialogHeader>
        <div className="overflow-y-auto pr-6 max-h-[calc(80vh-8rem)]">
          {channel && (
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src={newLogo ? URL.createObjectURL(newLogo) : channel.logo}
                    alt={channel.name}
                    className="w-16 h-16 rounded-full"
                  />
                  {isEditing && (
                    <Input
                      type="file"
                      accept="image/*"
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          setNewLogo(file);
                        }
                      }}
                    />
                  )}
                </div>
                <div>
                  {isEditing ? (
                    <div className="space-y-2">
                      <Input
                        value={editedChannel.name || ""}
                        onChange={(e) => setEditedChannel(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Channel name"
                      />
                      <Input
                        value={editedChannel.nickname || ""}
                        onChange={(e) => setEditedChannel(prev => ({ ...prev, nickname: e.target.value }))}
                        placeholder="Nickname (optional)"
                      />
                      <Input
                        type="number"
                        value={editedChannel.subscribers || 0}
                        onChange={(e) => setEditedChannel(prev => ({ ...prev, subscribers: parseInt(e.target.value) }))}
                        placeholder="Subscribers"
                      />
                    </div>
                  ) : (
                    <>
                      <h3 className="font-semibold">{channel.name}</h3>
                      {channel.nickname && (
                        <p className="text-sm text-gray-500">({channel.nickname})</p>
                      )}
                      <p className="text-sm text-gray-500">{formatIndianNumber(channel.subscribers)} subscribers</p>
                    </>
                  )}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold">Description</h4>
                  {!isEditing && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() => handleCopy(channel.description, 'description')}
                    >
                      {copiedField === 'description' ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  )}
                </div>
                {isEditing ? (
                  <Textarea
                    value={editedChannel.description || ""}
                    onChange={(e) => setEditedChannel(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Channel description"
                    className="mt-1"
                  />
                ) : (
                  <p className="text-gray-600 whitespace-pre-line mt-1">{channel.description}</p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold">Invite Link</h4>
                  {!isEditing && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() => handleCopy(channel.invite_link, 'inviteLink')}
                    >
                      {copiedField === 'inviteLink' ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  )}
                </div>
                {isEditing ? (
                  <Input
                    value={editedChannel.invite_link || ""}
                    onChange={(e) => setEditedChannel(prev => ({ ...prev, invite_link: e.target.value }))}
                    placeholder="Telegram invite link"
                    className="mt-1"
                  />
                ) : (
                  <p className="text-sm text-gray-600 break-all mt-1">{channel.invite_link}</p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold">Channel URL</h4>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={() => handleCopy(`${window.location.origin}/channels/${channel.uuid}`, 'channelUrl')}
                  >
                    {copiedField === 'channelUrl' ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
                <p className="text-sm text-gray-600 break-all mt-1">
                  {`${window.location.origin}/channels/${channel.uuid}`}
                </p>
              </div>

              {channel.custom_pixel_id && (
                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold">Custom Pixel ID</h4>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() => handleCopy(channel.custom_pixel_id, 'pixelId')}
                    >
                      {copiedField === 'pixelId' ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{channel.custom_pixel_id}</p>
                </div>
              )}

              {channel.custom_access_token && (
                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold">Custom Access Token</h4>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() => handleCopy(channel.custom_access_token, 'accessToken')}
                    >
                      {copiedField === 'accessToken' ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{channel.custom_access_token}</p>
                </div>
              )}

              {isEditing && (
                <div className="sticky bottom-0 pt-4 bg-white">
                  <Button
                    className="w-full"
                    onClick={handleSave}
                    disabled={updateChannelMutation.isPending}
                  >
                    {updateChannelMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Save Changes
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Agency Settings Dialog Component
function AgencySettingsDialog({
  isOpen,
  onOpenChange
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { toast } = useToast();
  const [agencyName, setAgencyName] = useState("");
  const [agencyUrl, setAgencyUrl] = useState("");
  const [agencyFooterPrefix, setAgencyFooterPrefix] = useState("Managed By");
  const [isLoading, setIsLoading] = useState(false);

  const fetchAgencySettings = async () => {
    try {
      const response = await fetch("/api/agency-settings", {
        credentials: "include"
      });
      
      if (response.ok) {
        const data = await response.json();
        setAgencyName(data.agencyName || "MarketIQ");
        setAgencyUrl(data.agencyUrl || "https://marketiq.agency/contact");
        setAgencyFooterPrefix(data.agencyFooterPrefix || "Managed By");
      } else {
        console.error("Failed to fetch agency settings");
        toast({
          title: "Error",
          description: "Failed to load agency settings",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error fetching agency settings:", error);
      toast({
        title: "Error",
        description: "An error occurred while loading agency settings",
        variant: "destructive",
      });
    }
  };

  const saveAgencySettings = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/agency-settings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          agencyName,
          agencyUrl,
          agencyFooterPrefix
        }),
      });
      
      if (response.ok) {
        // Invalidate all channel queries to ensure new footer info is displayed
        queryClient.invalidateQueries({ queryKey: ["/api/channels"] });
        // Also invalidate any individual channel pages
        queryClient.invalidateQueries({ queryKey: ["/api/channels/"] });
        
        toast({
          title: "Settings saved",
          description: "Your agency information has been updated successfully",
        });
        onOpenChange(false);
      } else {
        const errorData = await response.json();
        toast({
          title: "Error",
          description: errorData.error || "Failed to save agency settings",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error saving agency settings:", error);
      toast({
        title: "Error",
        description: "An error occurred while saving agency settings",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchAgencySettings();
    }
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Agency Settings</DialogTitle>
          <DialogDescription>
            Customize the agency information displayed in landing page footers
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="agencyName" className="text-right text-sm font-medium">
              Agency Name
            </label>
            <Input
              id="agencyName"
              value={agencyName}
              onChange={(e) => setAgencyName(e.target.value)}
              className="col-span-3"
              placeholder="Your agency name"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="agencyUrl" className="text-right text-sm font-medium">
              Agency URL
            </label>
            <Input
              id="agencyUrl"
              value={agencyUrl}
              onChange={(e) => setAgencyUrl(e.target.value)}
              className="col-span-3"
              placeholder="https://youragency.com"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="agencyFooterPrefix" className="text-right text-sm font-medium">
              Footer Prefix
            </label>
            <Input
              id="agencyFooterPrefix"
              value={agencyFooterPrefix}
              onChange={(e) => setAgencyFooterPrefix(e.target.value)}
              className="col-span-3"
              placeholder="Managed By"
            />
          </div>
        </div>
        <DialogHeader className="sm:flex-row sm:justify-end sm:space-x-2 pt-2 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={saveAgencySettings} disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save Changes
          </Button>
        </DialogHeader>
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
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isAgencySettingsOpen, setIsAgencySettingsOpen] = useState(false);
  const [selectedChannel, setSelectedChannel] = useState<Channel | null>(null);
  const [isInfoDialogOpen, setIsInfoDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const channelsQuery = useQuery<Channel[]>({
    queryKey: ["/api/channels"],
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

  // Filter channels based on search query
  const filteredChannels = channelsQuery.data?.filter(channel =>
    channel.name.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-border" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="bg-gradient-to-r from-blue-600 to-blue-500 shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-white">MarketIQ</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-white/90">Welcome, {user?.username}</span>
              {user?.role === "admin" && (
                <Button variant="secondary" className="hover:bg-blue-100" asChild>
                  <a href="/admin">
                    <Users className="h-4 w-4 mr-2" />
                    Manage Team
                  </a>
                </Button>
              )}
              <Button
                variant="secondary"
                className="hover:bg-blue-100"
                onClick={() => setIsAgencySettingsOpen(true)}
              >
                <Settings className="h-4 w-4 mr-2" />
                Agency Settings
              </Button>
              <Button
                variant="secondary"
                className="hover:bg-blue-100"
                onClick={() => logoutMutation.mutate()}
                disabled={logoutMutation.isPending}
              >
                {logoutMutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <LogOut className="h-4 w-4 mr-2" />
                )}
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Landing Pages</h2>
              <p className="text-gray-600">Manage your Telegram channel landing pages</p>
            </div>
            <div className="flex gap-4 w-full sm:w-auto">
              <TemplateDropdown />
              <div className="relative flex-1 sm:flex-initial">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                <Input
                  type="text"
                  placeholder="Search landing pages..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 bg-white border-gray-200 focus-visible:ring-blue-500"
                />
              </div>
              <Button
                onClick={() => setIsCreateDialogOpen(true)}
                className="bg-blue-500 hover:bg-blue-600 text-white shadow-md"
              >
                <Plus className="h-4 w-4 mr-2" />
                New Landing Page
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
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                        className="hover:bg-blue-50 hover:text:blue-600 hover:border-blue-200"
                        onClick={() => {
                          setSelectedChannel(channel);
                          setIsInfoDialogOpen(true);
                        }}
                      >
                        <Info className="h-4 w-4" />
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
      </div>

      <CreateChannelDialog
        isOpen={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
      />

      <ChannelInfoDialog
        channel={selectedChannel}
        isOpen={isInfoDialogOpen}
        onOpenChange={setIsInfoDialogOpen}
      />

      <AgencySettingsDialog
        isOpen={isAgencySettingsOpen}
        onOpenChange={setIsAgencySettingsOpen}
      />
    </div>
  );
}