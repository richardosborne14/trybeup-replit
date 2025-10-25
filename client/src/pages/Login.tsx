import { useState } from "react";
import { X, ArrowLeft, ArrowRight, Mail, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Logo from "@/components/Logo";
import { useLocation } from "wouter";
import { SiGoogle } from "react-icons/si";

export default function Login() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    console.log("Login with:", email, password);
    setLocation("/app");
  };

  const handleGoogleLogin = () => {
    console.log("Google login");
    setLocation("/app");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background">
      <div className="w-full max-w-md space-y-8">
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 rounded-full"
          onClick={() => setLocation("/")}
          data-testid="button-close"
        >
          <X className="w-5 h-5" />
        </Button>

        <div className="flex flex-col items-center text-center space-y-6">
          <Logo size="md" showText={false} />
          <h2 className="text-2xl font-bold">Log In</h2>
        </div>

        <div className="space-y-6">
          <Button
            variant="outline"
            onClick={handleGoogleLogin}
            className="w-full py-6 rounded-full border-2"
            data-testid="button-google"
          >
            <SiGoogle className="mr-2 w-5 h-5" />
            Continue with google
          </Button>

          <div className="bg-muted/30 rounded-2xl p-6 space-y-4">
            <div>
              <label className="block mb-2 text-sm font-medium text-accent-foreground">
                Email
              </label>
              <div className="relative">
                <Input
                  type="email"
                  placeholder="Type here"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pr-20"
                  data-testid="input-email"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                  </Button>
                </div>
              </div>
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-accent-foreground">
                Password
              </label>
              <div className="relative">
                <Input
                  type="password"
                  placeholder="Type here"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pr-20"
                  data-testid="input-password"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Lock className="w-4 h-4 text-muted-foreground" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <p className="text-center text-muted-foreground">
            Not a member yet? <span className="text-foreground font-medium">Sign up</span>
          </p>

          <div className="flex gap-4">
            <Button
              variant="secondary"
              onClick={() => setLocation("/")}
              className="flex-1 py-6 rounded-full"
              data-testid="button-back"
            >
              <ArrowLeft className="mr-2 w-5 h-5" />
              Back
            </Button>
            <Button
              onClick={handleLogin}
              className="flex-1 py-6 rounded-full"
              data-testid="button-login"
            >
              Log In
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
