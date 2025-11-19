import { useAuth } from "@/hooks/use-auth";
import { Loader2 } from "lucide-react";
import { Route, useLocation } from "wouter";
import { useEffect } from "react";

export function ProtectedRoute({
  path,
  component: Component,
  layout: Layout,
}: {
  path: string;
  component: () => React.JSX.Element;
  layout?: (props: { children: React.ReactNode }) => React.JSX.Element;
}) {
  return (
    <Route path={path}>
      <ProtectedContent Component={Component} layout={Layout} />
    </Route>
  );
}

function ProtectedContent({ 
  Component, 
  layout: Layout 
}: { 
  Component: () => React.JSX.Element;
  layout?: (props: { children: React.ReactNode }) => React.JSX.Element;
}) {
  const { user, isLoading } = useAuth();
  const [location, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && !user && location !== "/") {
      setLocation("/");
    }
  }, [user, isLoading, location, setLocation]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-border" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  if (Layout) {
    return (
      <Layout>
        <Component />
      </Layout>
    );
  }

  return <Component />;
}
