import { ArrowRight, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";
import { useLocation } from "wouter";

export default function Landing() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center text-center space-y-6">
          <Logo size="lg" showText={false} />
          <h1 className="text-3xl font-bold">TrybeUP</h1>
        </div>

        <div className="space-y-6 mt-12">
          <Button
            onClick={() => setLocation("/login")}
            className="w-full rounded-full text-lg py-6 bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))]"
            data-testid="button-join"
          >
            Join your Trybe
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>

          <div className="text-center space-y-2">
            <p className="text-primary font-medium text-lg">Talk Is Cheap</p>
            <p className="text-foreground font-semibold text-xl">Step Up your game</p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground bg-accent/20 p-4 rounded-lg mt-8">
          <Brain className="w-5 h-5 text-accent-foreground" />
          <span>Now with a neural coach that cares for you</span>
        </div>
      </div>
    </div>
  );
}
