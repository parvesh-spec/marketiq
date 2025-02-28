import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useLocation } from "wouter";
import { loginUserSchema, insertUserSchema, type InsertUser } from "@shared/schema";
import { Loader2, Eye, EyeOff } from "lucide-react";
import { useState, useEffect } from "react";

export default function AuthPage() {
  const { user, loginMutation, registerMutation } = useAuth();
  const [, setLocation] = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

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

  if (!user) {
    return (
      <div className="min-h-screen grid lg:grid-cols-2">
        <div className="flex items-center justify-center p-8">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Welcome to Adova Marketing</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center gap-4 mb-6">
                <Button
                  variant={isLogin ? "default" : "outline"}
                  onClick={() => setIsLogin(true)}
                  className="w-24 transition-all duration-200"
                  aria-pressed={isLogin}
                  aria-label="Switch to login form"
                >
                  Login
                </Button>
                <Button
                  variant={!isLogin ? "default" : "outline"}
                  onClick={() => setIsLogin(false)}
                  className="w-24 transition-all duration-200"
                  aria-pressed={!isLogin}
                  aria-label="Switch to registration form"
                >
                  Register
                </Button>
              </div>

              {isLogin ? (
                <form
                  onSubmit={loginForm.handleSubmit((data) => {
                    loginMutation.mutate(data);
                  })}
                  className="space-y-4 transform transition-all duration-200 ease-in-out"
                  aria-label="Login form"
                >
                  <div>
                    <Label htmlFor="username">Username</Label>
                    <Input 
                      {...loginForm.register("username")}
                      aria-invalid={!!loginForm.formState.errors.username}
                      aria-describedby={loginForm.formState.errors.username ? "username-error" : undefined}
                    />
                    {loginForm.formState.errors.username && (
                      <p 
                        className="text-sm text-red-500 mt-1 animate-in slide-in-from-left-1" 
                        id="username-error"
                        role="alert"
                      >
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
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4 text-gray-500" />
                        ) : (
                          <Eye className="h-4 w-4 text-gray-500" />
                        )}
                      </Button>
                    </div>
                    {loginForm.formState.errors.password && (
                      <p 
                        className="text-sm text-red-500 mt-1 animate-in slide-in-from-left-1" 
                        id="password-error"
                        role="alert"
                      >
                        {loginForm.formState.errors.password.message}
                      </p>
                    )}
                  </div>
                  <Button
                    type="submit"
                    className="w-full transform transition hover:scale-[1.02]"
                    disabled={loginMutation.isPending}
                  >
                    {loginMutation.isPending && (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    )}
                    Login
                  </Button>
                  {loginMutation.isError && (
                    <p 
                      className="text-sm text-red-500 text-center animate-in fade-in-50" 
                      role="alert"
                    >
                      {loginMutation.error.message}
                    </p>
                  )}
                </form>
              ) : (
                <form
                  onSubmit={registerForm.handleSubmit((data) => {
                    registerMutation.mutate(data as InsertUser);
                  })}
                  className="space-y-4 transform transition-all duration-200 ease-in-out"
                  aria-label="Registration form"
                >
                  <div>
                    <Label htmlFor="username">Username</Label>
                    <Input 
                      {...registerForm.register("username")}
                      aria-invalid={!!registerForm.formState.errors.username}
                      aria-describedby={registerForm.formState.errors.username ? "reg-username-error" : undefined}
                    />
                    {registerForm.formState.errors.username && (
                      <p 
                        className="text-sm text-red-500 mt-1 animate-in slide-in-from-left-1" 
                        id="reg-username-error"
                        role="alert"
                      >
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
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4 text-gray-500" />
                        ) : (
                          <Eye className="h-4 w-4 text-gray-500" />
                        )}
                      </Button>
                    </div>
                    {registerForm.formState.errors.password && (
                      <p 
                        className="text-sm text-red-500 mt-1 animate-in slide-in-from-left-1" 
                        id="reg-password-error"
                        role="alert"
                      >
                        {registerForm.formState.errors.password.message}
                      </p>
                    )}
                  </div>
                  <Button
                    type="submit"
                    className="w-full transform transition hover:scale-[1.02]"
                    disabled={registerMutation.isPending}
                  >
                    {registerMutation.isPending && (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    )}
                    Register
                  </Button>
                  {registerMutation.isError && (
                    <p 
                      className="text-sm text-red-500 text-center animate-in fade-in-50" 
                      role="alert"
                    >
                      {registerMutation.error.message}
                    </p>
                  )}
                </form>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="hidden lg:flex items-center justify-center bg-gray-50 p-8">
          <div className="max-w-md text-center">
            <h1 className="text-4xl font-bold mb-4">
              Professional Channel Marketing Platform
            </h1>
            <p className="text-gray-600">
              Generate high-converting landing pages for your Telegram channels and track performance with advanced Facebook Pixel integration.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}