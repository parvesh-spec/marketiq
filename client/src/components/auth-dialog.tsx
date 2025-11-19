import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Eye, EyeOff, CheckCircle2, XCircle } from "lucide-react";

interface AuthDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const loginSchema = z.object({
  identifier: z.string().min(1, "Username, email, or phone is required"),
  password: z.string().min(1, "Password is required"),
});

const passwordRegex = {
  minLength: /.{8,}/,
  hasUpperCase: /[A-Z]/,
  hasLowerCase: /[a-z]/,
  hasNumber: /[0-9]/,
  hasSymbol: /[!@#$%^&*(),.?":{}|<>]/,
};

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string()
    .min(8, "Password must be at least 8 characters")
    .regex(passwordRegex.hasUpperCase, "Password must contain at least one uppercase letter")
    .regex(passwordRegex.hasLowerCase, "Password must contain at least one lowercase letter")
    .regex(passwordRegex.hasNumber, "Password must contain at least one number")
    .regex(passwordRegex.hasSymbol, "Password must contain at least one symbol"),
  confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type LoginForm = z.infer<typeof loginSchema>;
type RegisterForm = z.infer<typeof registerSchema>;

export function AuthDialog({ open, onOpenChange }: AuthDialogProps) {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { loginMutation, registerMutation } = useAuth();
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const loginForm = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: "",
      password: "",
    },
  });

  const registerForm = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      username: "",
      password: "",
      confirmPassword: "",
    },
  });

  const watchPassword = registerForm.watch("password");

  const passwordStrength = {
    minLength: passwordRegex.minLength.test(watchPassword || ""),
    hasUpperCase: passwordRegex.hasUpperCase.test(watchPassword || ""),
    hasLowerCase: passwordRegex.hasLowerCase.test(watchPassword || ""),
    hasNumber: passwordRegex.hasNumber.test(watchPassword || ""),
    hasSymbol: passwordRegex.hasSymbol.test(watchPassword || ""),
  };

  useEffect(() => {
    if (open && (loginMutation.isSuccess || registerMutation.isSuccess)) {
      onOpenChange(false);
      setLocation("/dashboard");
      loginMutation.reset();
      registerMutation.reset();
    }
  }, [open, loginMutation.isSuccess, registerMutation.isSuccess]);

  const handleLogin = async (data: LoginForm) => {
    loginMutation.mutate({
      username: data.identifier,
      password: data.password,
    });
  };

  const handleRegister = async (data: RegisterForm) => {
    registerMutation.mutate({
      username: data.username,
      password: data.password,
    });
  };

  const PasswordRequirement = ({ met, text }: { met: boolean; text: string }) => (
    <div className="flex items-center gap-2 text-xs">
      {met ? (
        <CheckCircle2 className="h-3 w-3 text-green-500" />
      ) : (
        <XCircle className="h-3 w-3 text-gray-400" />
      )}
      <span className={met ? "text-green-600" : "text-gray-500"}>{text}</span>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Welcome to MarketIQ</DialogTitle>
          <DialogDescription>
            Login to your account or create a new one to get started
          </DialogDescription>
        </DialogHeader>
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "login" | "register")}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="register">Register</TabsTrigger>
          </TabsList>
          <TabsContent value="login">
            <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-4">
              <div>
                <Label htmlFor="login-identifier">Username, Email, or Phone</Label>
                <Input
                  id="login-identifier"
                  placeholder="Enter username, email, or phone"
                  {...loginForm.register("identifier")}
                  data-testid="input-login-identifier"
                />
                {loginForm.formState.errors.identifier && (
                  <p className="text-sm text-red-500 mt-1">
                    {loginForm.formState.errors.identifier.message}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="login-password">Password</Label>
                <div className="relative">
                  <Input
                    id="login-password"
                    type={showLoginPassword ? "text" : "password"}
                    {...loginForm.register("password")}
                    data-testid="input-login-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    data-testid="button-toggle-login-password"
                  >
                    {showLoginPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {loginForm.formState.errors.password && (
                  <p className="text-sm text-red-500 mt-1">
                    {loginForm.formState.errors.password.message}
                  </p>
                )}
              </div>
              <div className="flex items-start gap-2">
                <input
                  type="checkbox"
                  checked
                  disabled
                  className="mt-1 h-4 w-4 rounded border-gray-300 bg-gray-100 cursor-not-allowed"
                  data-testid="checkbox-terms-login"
                />
                <label className="text-sm text-gray-600">
                  I accept the Terms & Conditions and Privacy Policy
                </label>
              </div>
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600"
                data-testid="button-login-submit"
                disabled={loginMutation.isPending}
              >
                {loginMutation.isPending ? "Logging in..." : "Login"}
              </Button>
            </form>
          </TabsContent>
          <TabsContent value="register">
            <form onSubmit={registerForm.handleSubmit(handleRegister)} className="space-y-4">
              <div>
                <Label htmlFor="register-name">Full Name</Label>
                <Input
                  id="register-name"
                  placeholder="John Doe"
                  {...registerForm.register("name")}
                  data-testid="input-register-name"
                />
                {registerForm.formState.errors.name && (
                  <p className="text-sm text-red-500 mt-1">
                    {registerForm.formState.errors.name.message}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="register-email">Email</Label>
                <Input
                  id="register-email"
                  type="email"
                  placeholder="john@example.com"
                  {...registerForm.register("email")}
                  data-testid="input-register-email"
                />
                {registerForm.formState.errors.email && (
                  <p className="text-sm text-red-500 mt-1">
                    {registerForm.formState.errors.email.message}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="register-phone">Phone Number</Label>
                <Input
                  id="register-phone"
                  placeholder="+91 98765 43210"
                  {...registerForm.register("phone")}
                  data-testid="input-register-phone"
                />
                {registerForm.formState.errors.phone && (
                  <p className="text-sm text-red-500 mt-1">
                    {registerForm.formState.errors.phone.message}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="register-username">Username</Label>
                <Input
                  id="register-username"
                  placeholder="johndoe"
                  {...registerForm.register("username")}
                  data-testid="input-register-username"
                />
                {registerForm.formState.errors.username && (
                  <p className="text-sm text-red-500 mt-1">
                    {registerForm.formState.errors.username.message}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="register-password">Password</Label>
                <div className="relative">
                  <Input
                    id="register-password"
                    type={showRegisterPassword ? "text" : "password"}
                    {...registerForm.register("password")}
                    data-testid="input-register-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    data-testid="button-toggle-register-password"
                  >
                    {showRegisterPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {watchPassword && (
                  <div className="mt-2 p-3 bg-gray-50 rounded-lg space-y-1">
                    <p className="text-xs font-semibold text-gray-700 mb-2">Password Requirements:</p>
                    <PasswordRequirement met={passwordStrength.minLength} text="At least 8 characters" />
                    <PasswordRequirement met={passwordStrength.hasUpperCase} text="One uppercase letter (A-Z)" />
                    <PasswordRequirement met={passwordStrength.hasLowerCase} text="One lowercase letter (a-z)" />
                    <PasswordRequirement met={passwordStrength.hasNumber} text="One number (0-9)" />
                    <PasswordRequirement met={passwordStrength.hasSymbol} text="One symbol (!@#$%...)" />
                  </div>
                )}
                {registerForm.formState.errors.password && (
                  <p className="text-sm text-red-500 mt-1">
                    {registerForm.formState.errors.password.message}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="register-confirm-password">Confirm Password</Label>
                <div className="relative">
                  <Input
                    id="register-confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    {...registerForm.register("confirmPassword")}
                    data-testid="input-register-confirm-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    data-testid="button-toggle-confirm-password"
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {registerForm.formState.errors.confirmPassword && (
                  <p className="text-sm text-red-500 mt-1">
                    {registerForm.formState.errors.confirmPassword.message}
                  </p>
                )}
              </div>
              <div className="flex items-start gap-2">
                <input
                  type="checkbox"
                  checked
                  disabled
                  className="mt-1 h-4 w-4 rounded border-gray-300 bg-gray-100 cursor-not-allowed"
                  data-testid="checkbox-terms"
                />
                <label className="text-sm text-gray-600">
                  I accept the Terms & Conditions and Privacy Policy
                </label>
              </div>
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600"
                data-testid="button-register-submit"
                disabled={registerMutation.isPending}
              >
                {registerMutation.isPending ? "Creating..." : "Create Account"}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
