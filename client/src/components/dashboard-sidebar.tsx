import { Button } from "@/components/ui/button";
import { LayoutDashboard, LogOut, Menu, X, Settings, Layout } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { Link, useLocation } from "wouter";

interface DashboardSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function DashboardSidebar({ isOpen, onToggle }: DashboardSidebarProps) {
  const { user, logoutMutation } = useAuth();
  const [location] = useLocation();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <div className={`
        w-64 bg-white border-r border-gray-200 flex flex-col h-screen fixed left-0 top-0 z-50
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">M</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              MarketIQ
            </span>
          </div>
          <button 
            className="lg:hidden p-2 text-gray-700 hover:text-blue-600"
            onClick={onToggle}
          >
            <X className="h-6 w-6" />
          </button>
        </div>

      {/* Navigation */}
      <div className="flex-1 p-4">
        <nav className="space-y-2">
          <Link href="/dashboard" onClick={() => onToggle()}>
            <Button
              variant={location === "/dashboard" ? "default" : "ghost"}
              className={`w-full justify-start ${location === "/dashboard" ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white" : "text-gray-700 hover:bg-gray-100"}`}
              data-testid="sidebar-landing-pages"
            >
              <LayoutDashboard className="h-5 w-5 mr-3" />
              Landing Pages
            </Button>
          </Link>

          <Link href="/templates" onClick={() => onToggle()}>
            <Button
              variant={location === "/templates" ? "default" : "ghost"}
              className={`w-full justify-start ${location === "/templates" ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white" : "text-gray-700 hover:bg-gray-100"}`}
              data-testid="sidebar-templates"
            >
              <Layout className="h-5 w-5 mr-3" />
              Templates
            </Button>
          </Link>
          
          <Link href="/settings" onClick={() => onToggle()}>
            <Button
              variant={location === "/settings" ? "default" : "ghost"}
              className={`w-full justify-start ${location === "/settings" ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white" : "text-gray-700 hover:bg-gray-100"}`}
              data-testid="sidebar-settings"
            >
              <Settings className="h-5 w-5 mr-3" />
              Settings
            </Button>
          </Link>
        </nav>
      </div>

      {/* User Info & Logout */}
      <div className="p-4 border-t border-gray-200">
        <div className="mb-3 px-3 py-2 bg-gray-50 rounded-lg">
          <div className="text-sm font-medium text-gray-700">
            {user?.username}
          </div>
          <div className="text-xs text-gray-500 capitalize">
            {user?.role}
          </div>
        </div>
        <Button
          variant="outline"
          className="w-full justify-start text-gray-700 hover:text-red-600 hover:border-red-600"
          onClick={() => logoutMutation.mutate()}
          disabled={logoutMutation.isPending}
          data-testid="button-logout"
        >
          <LogOut className="h-5 w-5 mr-3" />
          {logoutMutation.isPending ? "Logging out..." : "Logout"}
        </Button>
      </div>
      </div>
    </>
  );
}
