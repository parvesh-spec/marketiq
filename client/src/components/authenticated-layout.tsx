import { DashboardSidebar } from "./dashboard-sidebar";

interface AuthenticatedLayoutProps {
  children: React.ReactNode;
}

export function AuthenticatedLayout({ children }: AuthenticatedLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <DashboardSidebar />
      <main className="ml-64 px-8 py-8">
        {children}
      </main>
    </div>
  );
}
