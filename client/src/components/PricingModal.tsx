import { X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SiApplepay, SiGooglepay } from "react-icons/si";

interface PricingModalProps {
  open: boolean;
  onClose: () => void;
}

const freeFeatures = [
  "Create habits and sync with the cloud",
  "Track your progress with the journal and streaks",
  "Create and join public Trybes for community support and challenges",
  "10 free messages a month with the AI Coach",
];

const premiumFeatures = [
  "All features from the free plan",
  "Create private Trybes for friends and family",
  "Unlimited conversations with the AI coach",
  "Become a Trybe mentor and unlock new abilities inside Trybe spaces",
];

export default function PricingModal({ open, onClose }: PricingModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="modal-pricing">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl">Choose Your Plan</DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-4"
            onClick={onClose}
            data-testid="button-close"
          >
            <X className="w-4 h-4" />
          </Button>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-6 pt-4">
          {/* Free Plan */}
          <div className="bg-card border-2 border-card-border rounded-2xl p-6 flex flex-col">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold mb-2">Free</h3>
              <div className="text-4xl font-bold mb-2">$0</div>
              <p className="text-sm text-muted-foreground">Forever free</p>
            </div>

            <div className="flex-1 space-y-3 mb-6">
              {freeFeatures.map((feature, index) => (
                <div key={index} className="flex gap-3" data-testid={`free-feature-${index}`}>
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>

            <Button
              variant="outline"
              className="w-full py-6"
              disabled
              data-testid="button-free-plan"
            >
              Current Plan
            </Button>
          </div>

          {/* Premium Plan */}
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 border-2 border-primary rounded-2xl p-6 flex flex-col relative">
            <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))] text-white">
              Most Popular
            </Badge>

            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold mb-2">Premium</h3>
              <div className="text-4xl font-bold mb-2">
                $10
                <span className="text-lg font-normal text-muted-foreground">/month</span>
              </div>
              <p className="text-sm text-muted-foreground">Unlock your full potential</p>
            </div>

            <div className="flex-1 space-y-3 mb-6">
              {premiumFeatures.map((feature, index) => (
                <div key={index} className="flex gap-3" data-testid={`premium-feature-${index}`}>
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary flex items-center justify-center mt-0.5">
                    <Check className="w-3 h-3 text-primary-foreground" />
                  </div>
                  <span className="text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <Button
                className="w-full py-6 bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))]"
                data-testid="button-subscribe"
              >
                Subscribe Now
              </Button>

              <div className="text-center text-xs text-muted-foreground">Pay with</div>

              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  className="gap-2 py-4"
                  data-testid="button-apple-pay"
                >
                  <SiApplepay className="w-8 h-8" />
                </Button>
                <Button
                  variant="outline"
                  className="gap-2 py-4"
                  data-testid="button-google-pay"
                >
                  <SiGooglepay className="w-8 h-8" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs text-center text-muted-foreground mt-4">
          Your subscription will automatically renew monthly. Cancel anytime from your account settings.
        </p>
      </DialogContent>
    </Dialog>
  );
}
