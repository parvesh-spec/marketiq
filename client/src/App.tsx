import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/hooks/use-auth";
import { ProtectedRoute } from "./lib/protected-route";
import { AuthenticatedLayout } from "@/components/authenticated-layout";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import LandingPage from "@/pages/landing-page";
import AdminPage from "@/pages/admin-page";
import TemplatesPage from "@/pages/templates-page";
import ChannelCreatePage from "@/pages/channel-create-page";
import ChannelEditPage from "@/pages/channel-edit-page";
import SettingsPage from "@/pages/settings";
import HomePage from "@/pages/home";
import ServicesPage from "@/pages/services";
import ContactPage from "@/pages/contact";
import FacebookAdsPage from "@/pages/service-facebook-ads";
import GoogleAdsPage from "@/pages/service-google-ads";
import TelegramAdsPage from "@/pages/service-telegram-ads";
import BotSolutionsPage from "@/pages/service-bot-solutions";
import PrivacyPolicyPage from "@/pages/privacy-policy";
import TermsOfServicePage from "@/pages/terms-of-service";
import RefundPolicyPage from "@/pages/refund-policy";
import WebsiteDevelopmentPage from "@/pages/website-development";
import LeadGenerationPage from "@/pages/lead-generation";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/services" component={ServicesPage} />
      <Route path="/services/facebook-ads" component={FacebookAdsPage} />
      <Route path="/services/google-ads" component={GoogleAdsPage} />
      <Route path="/services/telegram-ads" component={TelegramAdsPage} />
      <Route path="/services/bot-solutions" component={BotSolutionsPage} />
      <Route path="/services/website-development" component={WebsiteDevelopmentPage} />
      <Route path="/services/lead-generation" component={LeadGenerationPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/privacy-policy" component={PrivacyPolicyPage} />
      <Route path="/terms-of-service" component={TermsOfServicePage} />
      <Route path="/refund-policy" component={RefundPolicyPage} />
      <ProtectedRoute path="/dashboard" component={Dashboard} layout={AuthenticatedLayout} />
      <ProtectedRoute path="/settings" component={SettingsPage} layout={AuthenticatedLayout} />
      <ProtectedRoute path="/admin" component={AdminPage} layout={AuthenticatedLayout} />
      <ProtectedRoute path="/templates" component={TemplatesPage} layout={AuthenticatedLayout} />
      <ProtectedRoute path="/channels/new" component={ChannelCreatePage} layout={AuthenticatedLayout} />
      <ProtectedRoute path="/channels/:uuid/edit" component={ChannelEditPage} layout={AuthenticatedLayout} />
      <Route path="/channels/:uuid" component={LandingPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router />
        <Toaster />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;