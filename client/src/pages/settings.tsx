import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2, User as UserIcon, BarChart3, Save, Building2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { queryClient } from "@/lib/queryClient";

interface UserSettings {
  userPixelId?: string;
  userAccessToken?: string;
  gtmContainerId?: string;
}

interface AgencySettings {
  agencyName: string;
  agencyUrl: string;
  agencyFooterPrefix: string;
}

export default function SettingsPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  
  // Fetch user settings
  const { data: settings, isLoading } = useQuery<UserSettings>({
    queryKey: ["/api/settings"],
  });

  // Fetch agency settings
  const { data: agencySettings, isLoading: isLoadingAgency } = useQuery<AgencySettings>({
    queryKey: ["/api/agency-settings"],
  });

  // Profile form state
  const [profileData, setProfileData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  // Tracking settings form state
  const [trackingData, setTrackingData] = useState<UserSettings>({
    userPixelId: "",
    userAccessToken: "",
    gtmContainerId: ""
  });

  // Agency settings form state
  const [agencyData, setAgencyData] = useState<AgencySettings>({
    agencyName: "",
    agencyUrl: "",
    agencyFooterPrefix: ""
  });

  // Update tracking settings when data loads
  useEffect(() => {
    if (settings) {
      setTrackingData({
        userPixelId: settings.userPixelId || "",
        userAccessToken: settings.userAccessToken || "",
        gtmContainerId: settings.gtmContainerId || ""
      });
    }
  }, [settings]);

  // Update password mutation
  const updatePasswordMutation = useMutation({
    mutationFn: async (data: { currentPassword: string; newPassword: string }) => {
      const res = await fetch("/api/settings/password", {
        method: "PATCH",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
        credentials: "include"
      });
      if (!res.ok) throw new Error(await res.text());
      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Password updated",
        description: "Your password has been changed successfully"
      });
      setProfileData({ currentPassword: "", newPassword: "", confirmPassword: "" });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive"
      });
    }
  });

  // Update tracking settings mutation
  const updateTrackingMutation = useMutation({
    mutationFn: async (data: UserSettings) => {
      const res = await fetch("/api/settings/tracking", {
        method: "PATCH",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
        credentials: "include"
      });
      if (!res.ok) throw new Error(await res.text());
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
      toast({
        title: "Settings saved",
        description: "Your tracking settings have been updated successfully"
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive"
      });
    }
  });

  const handlePasswordUpdate = () => {
    if (profileData.newPassword !== profileData.confirmPassword) {
      toast({
        title: "Error",
        description: "New passwords do not match",
        variant: "destructive"
      });
      return;
    }
    if (profileData.newPassword.length < 8) {
      toast({
        title: "Error",
        description: "Password must be at least 8 characters",
        variant: "destructive"
      });
      return;
    }
    updatePasswordMutation.mutate({
      currentPassword: profileData.currentPassword,
      newPassword: profileData.newPassword
    });
  };

  const handleTrackingUpdate = () => {
    updateTrackingMutation.mutate(trackingData);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Settings</h2>
        <p className="text-sm sm:text-base text-gray-600">Manage your account and tracking settings</p>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <UserIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Profile</span>
          </TabsTrigger>
          <TabsTrigger value="tracking" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            <span className="hidden sm:inline">Meta Pixel & GTM</span>
            <span className="sm:hidden">Tracking</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>View and update your account details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Username</Label>
                <Input value={user?.username || ""} disabled className="bg-gray-100" />
                <p className="text-xs text-gray-500">Username cannot be changed</p>
              </div>

              <div className="space-y-2">
                <Label>Role</Label>
                <Input value={user?.role || ""} disabled className="bg-gray-100 capitalize" />
              </div>

              <div className="border-t pt-6 space-y-4">
                <h3 className="font-semibold text-lg">Change Password</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="current-password">Current Password</Label>
                  <Input
                    id="current-password"
                    type="password"
                    value={profileData.currentPassword}
                    onChange={(e) => setProfileData({ ...profileData, currentPassword: e.target.value })}
                    placeholder="Enter current password"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="new-password">New Password</Label>
                  <Input
                    id="new-password"
                    type="password"
                    value={profileData.newPassword}
                    onChange={(e) => setProfileData({ ...profileData, newPassword: e.target.value })}
                    placeholder="Enter new password (min 8 characters)"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm New Password</Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    value={profileData.confirmPassword}
                    onChange={(e) => setProfileData({ ...profileData, confirmPassword: e.target.value })}
                    placeholder="Confirm new password"
                  />
                </div>

                <Button
                  onClick={handlePasswordUpdate}
                  disabled={updatePasswordMutation.isPending || !profileData.currentPassword || !profileData.newPassword}
                  className="w-full sm:w-auto"
                >
                  {updatePasswordMutation.isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                  <Save className="h-4 w-4 mr-2" />
                  Update Password
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tracking" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Global Tracking Settings</CardTitle>
              <CardDescription>
                These settings will automatically apply to all your landing pages. You can override them per landing page if needed.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Meta Pixel (Facebook Conversion API)</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="pixel-id">Pixel ID</Label>
                  <Input
                    id="pixel-id"
                    type="text"
                    value={trackingData.userPixelId}
                    onChange={(e) => setTrackingData({ ...trackingData, userPixelId: e.target.value })}
                    placeholder="Enter your Facebook Pixel ID"
                  />
                  <p className="text-xs text-gray-500">Your Meta Pixel ID from Facebook Events Manager</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="access-token">Conversion API Access Token</Label>
                  <Input
                    id="access-token"
                    type="password"
                    value={trackingData.userAccessToken}
                    onChange={(e) => setTrackingData({ ...trackingData, userAccessToken: e.target.value })}
                    placeholder="Enter your access token (kept secure)"
                  />
                  <p className="text-xs text-gray-500">
                    Required for server-side tracking. Your token is encrypted and never exposed.
                  </p>
                </div>
              </div>

              <div className="border-t pt-6 space-y-4">
                <h3 className="font-semibold text-lg">Google Tag Manager</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="gtm-id">GTM Container ID</Label>
                  <Input
                    id="gtm-id"
                    type="text"
                    value={trackingData.gtmContainerId}
                    onChange={(e) => setTrackingData({ ...trackingData, gtmContainerId: e.target.value })}
                    placeholder="GTM-XXXXXXX"
                  />
                  <p className="text-xs text-gray-500">Your Google Tag Manager container ID (e.g., GTM-XXXXXXX)</p>
                </div>
              </div>

              <div className="border-t pt-6">
                <Button
                  onClick={handleTrackingUpdate}
                  disabled={updateTrackingMutation.isPending}
                  className="w-full sm:w-auto bg-blue-500 hover:bg-blue-600"
                >
                  {updateTrackingMutation.isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                  <Save className="h-4 w-4 mr-2" />
                  Save Tracking Settings
                </Button>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
                <p className="font-semibold mb-2">How it works:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Your settings apply to all landing pages automatically</li>
                  <li>Platform analytics are always tracked (for your dashboard metrics)</li>
                  <li>You can add channel-specific tracking codes when creating landing pages</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
