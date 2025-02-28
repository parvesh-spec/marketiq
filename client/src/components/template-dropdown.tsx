import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import { useAuth } from "@/hooks/use-auth";
import { Plus, View } from "lucide-react";
import { useCallback } from "react";
import { Link } from "wouter";

export function TemplateDropdown() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const handleCreateTemplate = useCallback(() => {
    // Will implement the create template modal functionality later
    console.log("Create template clicked");
  }, []);

  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Templates</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="w-[200px] p-2 space-y-1">
              {isAdmin && (
                <button
                  onClick={handleCreateTemplate}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-accent hover:text-accent-foreground"
                >
                  <Plus className="w-4 h-4" />
                  Create Template
                </button>
              )}
              <Link href="/templates">
                <a className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-accent hover:text-accent-foreground">
                  <View className="w-4 h-4" />
                  View Templates
                </a>
              </Link>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
