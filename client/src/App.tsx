import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/hooks/use-auth";
import { ProtectedRoute } from "./lib/protected-route";
import NotFound from "@/pages/not-found";
import AuthPage from "@/pages/auth-page";
import Dashboard from "@/pages/dashboard";
import LandingPage from "@/pages/landing-page";
import AdminPage from "@/pages/admin-page";
import TemplatesPage from "@/pages/templates-page";
import HomePage from "@/pages/home";
import ServicesPage from "@/pages/services";
import ContactPage from "@/pages/contact";
import AboutPage from "@/pages/about";
import PortfolioPage from "@/pages/portfolio";
import PricingPage from "@/pages/pricing";
import FacebookAdsPage from "@/pages/service-facebook-ads";
import GoogleAdsPage from "@/pages/service-google-ads";
import TelegramAdsPage from "@/pages/service-telegram-ads";
import BotSolutionsPage from "@/pages/service-bot-solutions";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/services" component={ServicesPage} />
      <Route path="/services/facebook-ads" component={FacebookAdsPage} />
      <Route path="/services/google-ads" component={GoogleAdsPage} />
      <Route path="/services/telegram-ads" component={TelegramAdsPage} />
      <Route path="/services/bot-solutions" component={BotSolutionsPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/portfolio" component={PortfolioPage} />
      <Route path="/pricing" component={PricingPage} />
      <Route path="/contact" component={ContactPage} />
      <ProtectedRoute path="/dashboard" component={Dashboard} />
      <ProtectedRoute path="/admin" component={AdminPage} />
      <ProtectedRoute path="/templates" component={TemplatesPage} />
      <Route path="/auth" component={AuthPage} />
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