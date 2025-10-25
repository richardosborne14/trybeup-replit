import { useState } from "react";
import { DollarSign, MessageSquare, Bell, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";
import TabNavigation from "@/components/TabNavigation";
import MyHabits from "./MyHabits";
import MyTrybe from "./MyTrybe";
import MyCoach from "./MyCoach";
import PricingModal from "@/components/PricingModal";
import { useLocation } from "wouter";

export default function MainApp() {
  const [activeTab, setActiveTab] = useState("habits");
  const [showPricing, setShowPricing] = useState(false);
  const [, setLocation] = useLocation();
  const [aiCoachMessage, setAiCoachMessage] = useState("");

  const handleAskAICoach = (habitDraft: any) => {
    const message = `Help me with this habit:\n\nTitle: ${habitDraft.title || "Not set"}\nCategory: ${habitDraft.category}\nDescription: ${habitDraft.description || "Not set"}\nTarget: ${habitDraft.target} ${habitDraft.unit}\nFrequency: ${habitDraft.frequency}\n\nWhat advice do you have?`;
    setAiCoachMessage(message);
    setActiveTab("coach");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))] px-4 py-3 flex items-center justify-between">
        <Logo size="sm" showText />
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/20"
            onClick={() => setShowPricing(true)}
            data-testid="button-payments"
          >
            <DollarSign className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/20"
            onClick={() => setLocation("/messages")}
            data-testid="button-messages"
          >
            <MessageSquare className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/20"
            onClick={() => setLocation("/notifications")}
            data-testid="button-notifications"
          >
            <Bell className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/20"
            onClick={() => setLocation("/profile")}
            data-testid="button-profile"
          >
            <User className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 px-4 py-6 max-w-2xl mx-auto w-full">
        {activeTab === "habits" && <MyHabits onAskAICoach={handleAskAICoach} />}
        {activeTab === "trybe" && <MyTrybe onAskAICoach={handleAskAICoach} />}
        {activeTab === "coach" && <MyCoach initialMessage={aiCoachMessage} onMessageSent={() => setAiCoachMessage("")} />}
      </main>

      <PricingModal open={showPricing} onClose={() => setShowPricing(false)} />
    </div>
  );
}
