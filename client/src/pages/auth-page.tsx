import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useLocation } from "wouter";
import { loginUserSchema, insertUserSchema } from "@shared/schema";
import { Loader2 } from "lucide-react";
import { useState } from "react";

export default function AuthPage() {
  const { user, loginMutation, registerMutation } = useAuth();
  const [, setLocation] = useLocation();
  const [isRegister, setIsRegister] = useState(false);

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

  // Redirect if already logged in
  if (user) {
    setLocation("/");
    return null;
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="flex flex-col items-center justify-center p-8">
        <Card className="w-full max-w-md mb-4">
          <CardHeader>
            <CardTitle>
              {isRegister ? "Create Your Account" : "Welcome Back"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isRegister ? (
              <form
                onSubmit={registerForm.handleSubmit((data) => {
                  registerMutation.mutate(data);
                })}
                className="space-y-4"
              >
                <div>
                  <Label htmlFor="username">Username</Label>
                  <Input {...registerForm.register("username")} />
                  {registerForm.formState.errors.username && (
                    <p className="text-sm text-red-500 mt-1">
                      {registerForm.formState.errors.username.message}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="password">Password</Label>
                  <Input 
                    type="password" 
                    {...registerForm.register("password")} 
                  />
                  {registerForm.formState.errors.password && (
                    <p className="text-sm text-red-500 mt-1">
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
            ) : (
              <form
                onSubmit={loginForm.handleSubmit((data) => {
                  loginMutation.mutate(data);
                })}
                className="space-y-4"
              >
                <div>
                  <Label htmlFor="username">Username</Label>
                  <Input {...loginForm.register("username")} />
                  {loginForm.formState.errors.username && (
                    <p className="text-sm text-red-500 mt-1">
                      {loginForm.formState.errors.username.message}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="password">Password</Label>
                  <Input 
                    type="password" 
                    {...loginForm.register("password")} 
                  />
                  {loginForm.formState.errors.password && (
                    <p className="text-sm text-red-500 mt-1">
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
                  Sign In
                </Button>
                {loginMutation.isError && (
                  <p className="text-sm text-red-500 text-center">
                    {loginMutation.error.message}
                  </p>
                )}
              </form>
            )}
          </CardContent>
        </Card>
        <Button 
          variant="link" 
          onClick={() => setIsRegister(!isRegister)}
          className="text-blue-600 hover:text-blue-800"
        >
          {isRegister 
            ? "Already have an account? Sign in" 
            : "Don't have an account? Create one"}
        </Button>
      </div>

      <div className="hidden lg:flex items-center justify-center bg-gradient-to-r from-blue-600 to-blue-500 p-8">
        <div className="max-w-md text-center text-white">
          <h1 className="text-4xl font-bold mb-4">
            Professional Channel Marketing Platform
          </h1>
          <p className="text-white/90 text-lg">
            Create high-converting landing pages for your Telegram channels and track performance with advanced Facebook Pixel integration.
          </p>
        </div>
      </div>
    </div>
  );
}