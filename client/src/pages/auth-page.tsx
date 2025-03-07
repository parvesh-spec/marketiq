import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuth } from "@/hooks/use-auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useLocation } from "wouter";
import { loginUserSchema, insertUserSchema, type InsertUser } from "@shared/schema";
import { Loader2, Eye, EyeOff, Key } from "lucide-react";
import { useState, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

// Add type for API key response
interface ApiKeyResponse {
  apiKey: string;
}

// Add type for user data
interface UserData {
  apiKey?: string;
}

export default function AuthPage() {
  const { user, loginMutation, registerMutation } = useAuth();
  const [, setLocation] = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [showAuthDialog, setShowAuthDialog] = useState(false);

  const loginForm = useForm({
    resolver: zodResolver(loginUserSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const registerForm = useForm({
    resolver: zodResolver(insertUserSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  // Reset forms when switching between login and register
  useEffect(() => {
    loginForm.reset();
    registerForm.reset();
    setShowPassword(false);
  }, [isLogin]);

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      setLocation("/");
    }
  }, [user, setLocation]);

  // Add keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && e.ctrlKey) {
        const form = isLogin ? loginForm : registerForm;
        form.handleSubmit((data) => {
          if (isLogin) {
            loginMutation.mutate(data);
          } else {
            registerMutation.mutate(data as InsertUser);
          }
        })();
      }
    };

    window.addEventListener('keypress', handleKeyPress);
    return () => window.removeEventListener('keypress', handleKeyPress);
  }, [isLogin, loginForm, registerForm, loginMutation, registerMutation]);

  const AuthFormContent = () => (
    <div className="mb-6">
      <h2 className="text-2xl font-bold text-center">
        {isLogin ? "Welcome Back!" : "Create Your Account"}
      </h2>
      <p className="text-center text-gray-600 mt-2">
        {isLogin
          ? "Log in to manage your landing pages"
          : "Start creating high-converting landing pages"}
      </p>
      {isLogin ? (
        <form
          onSubmit={loginForm.handleSubmit((data) => {
            loginMutation.mutate(data);
          })}
          className="space-y-4 mt-6"
        >
          <div>
            <Label htmlFor="username">Username</Label>
            <Input
              {...loginForm.register("username")}
              aria-invalid={!!loginForm.formState.errors.username}
              aria-describedby={loginForm.formState.errors.username ? "username-error" : undefined}
            />
            {loginForm.formState.errors.username && (
              <p className="text-sm text-red-500 mt-1" id="username-error">
                {loginForm.formState.errors.username.message}
              </p>
            )}
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                {...loginForm.register("password")}
                aria-invalid={!!loginForm.formState.errors.password}
                aria-describedby={loginForm.formState.errors.password ? "password-error" : undefined}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-2 top-1/2 -translate-y-1/2 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4 text-gray-500" />
                ) : (
                  <Eye className="h-4 w-4 text-gray-500" />
                )}
              </Button>
            </div>
            {loginForm.formState.errors.password && (
              <p className="text-sm text-red-500 mt-1" id="password-error">
                {loginForm.formState.errors.password.message}
              </p>
            )}
          </div>
          <Button
            type="submit"
            className="w-full"
            disabled={loginMutation.isPending}
          >
            {loginMutation.isPending && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}
            Login
          </Button>
          {loginMutation.isError && (
            <p className="text-sm text-red-500 text-center">
              {loginMutation.error.message}
            </p>
          )}
        </form>
      ) : (
        <form
          onSubmit={registerForm.handleSubmit((data) => {
            registerMutation.mutate(data as InsertUser);
          })}
          className="space-y-4 mt-6"
        >
          <div>
            <Label htmlFor="username">Username</Label>
            <Input
              {...registerForm.register("username")}
              aria-invalid={!!registerForm.formState.errors.username}
              aria-describedby={registerForm.formState.errors.username ? "reg-username-error" : undefined}
            />
            {registerForm.formState.errors.username && (
              <p className="text-sm text-red-500 mt-1" id="reg-username-error">
                {registerForm.formState.errors.username.message}
              </p>
            )}
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                {...registerForm.register("password")}
                aria-invalid={!!registerForm.formState.errors.password}
                aria-describedby={registerForm.formState.errors.password ? "reg-password-error" : undefined}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-2 top-1/2 -translate-y-1/2 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4 text-gray-500" />
                ) : (
                  <Eye className="h-4 w-4 text-gray-500" />
                )}
              </Button>
            </div>
            {registerForm.formState.errors.password && (
              <p className="text-sm text-red-500 mt-1" id="reg-password-error">
                {registerForm.formState.errors.password.message}
              </p>
            )}
          </div>
          <Button
            type="submit"
            className="w-full"
            disabled={registerMutation.isPending}
          >
            {registerMutation.isPending && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}
            Create Account
          </Button>
          {registerMutation.isError && (
            <p className="text-sm text-red-500 text-center">
              {registerMutation.error.message}
            </p>
          )}
        </form>
      )}
    </div>
  );

  // Update API key generation mutation with proper types
  const generateApiKeyMutation = useMutation<ApiKeyResponse, Error>({
    mutationFn: async () => {
      const response = await fetch('/api/user/generate-api-key', {
        method: 'POST',
        credentials: 'include'
      });
      if (!response.ok) {
        throw new Error('Failed to generate API key');
      }
      return response.json();
    }
  });

  // Update API key query with proper type
  const { data: userData } = useQuery<UserData>({
    queryKey: ['/api/user'],
    enabled: !!user
  });


  if (!user) {
    return (
      <div className="min-h-screen">
        <nav className="bg-white border-b fixed w-full top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <h1 className="text-2xl font-bold text-blue-600">MarketIQ</h1>
              </div>
              <div className="flex gap-4">
                <Button
                  variant={isLogin ? "default" : "outline"}
                  onClick={() => {
                    setIsLogin(true);
                    setShowAuthDialog(true);
                  }}
                  className="w-24"
                >
                  Login
                </Button>
                <Button
                  variant={!isLogin ? "default" : "outline"}
                  onClick={() => {
                    setIsLogin(false);
                    setShowAuthDialog(true);
                  }}
                  className="w-24"
                >
                  Register
                </Button>
              </div>
            </div>
          </div>
        </nav>

        <Dialog open={showAuthDialog} onOpenChange={setShowAuthDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {isLogin ? "Welcome Back!" : "Create Your Account"}
              </DialogTitle>
            </DialogHeader>
            <AuthFormContent />
          </DialogContent>
        </Dialog>

        <main className="pt-20">
          {/* Hero Section */}
          <section className="bg-gradient-to-b from-blue-50 to-white py-20">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
                  Create High-Converting Telegram Channel Landing Pages
                </h1>
                <p className="text-xl text-gray-600 mb-8">
                  Generate professional landing pages with automated Facebook Conversion API integration. No technical setup required.
                </p>
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700"
                  onClick={() => {
                    setIsLogin(false);
                    setShowAuthDialog(true);
                  }}
                >
                  Get Started Free
                </Button>
              </div>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="py-20">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center mb-12">Why Choose MarketIQ?</h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center p-6">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Instant Setup</h3>
                  <p className="text-gray-600">Create your landing page in minutes. No coding or technical knowledge required.</p>
                </div>
                <div className="text-center p-6">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Conversion Tracking</h3>
                  <p className="text-gray-600">Automatic Facebook Pixel and Conversion API integration. Just add your details.</p>
                </div>
                <div className="text-center p-6">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Professional Templates</h3>
                  <p className="text-gray-600">Choose from multiple professionally designed templates that convert.</p>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    );
  }

  // Show API key section when logged in
  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="max-w-lg mx-auto">
        <CardContent className="p-6">
          <h2 className="text-2xl font-bold mb-4">API Key Management</h2>
          <p className="text-gray-600 mb-4">
            Use this API key to authenticate your requests when using the external API.
          </p>

          {userData?.apiKey ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Input
                  type="text"
                  value={userData.apiKey}
                  readOnly
                  className="font-mono"
                />
                <Button
                  variant="outline"
                  onClick={() => {
                    navigator.clipboard.writeText(userData.apiKey);
                  }}
                >
                  Copy
                </Button>
              </div>
              <Button
                onClick={() => generateApiKeyMutation.mutate()}
                disabled={generateApiKeyMutation.isPending}
                className="w-full"
              >
                {generateApiKeyMutation.isPending ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Key className="mr-2 h-4 w-4" />
                )}
                Regenerate API Key
              </Button>
            </div>
          ) : (
            <Button
              onClick={() => generateApiKeyMutation.mutate()}
              disabled={generateApiKeyMutation.isPending}
              className="w-full"
            >
              {generateApiKeyMutation.isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Key className="mr-2 h-4 w-4" />
              )}
              Generate API Key
            </Button>
          )}

          {generateApiKeyMutation.isError && (
            <p className="text-sm text-red-500 mt-2">
              Failed to generate API key. Please try again.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}