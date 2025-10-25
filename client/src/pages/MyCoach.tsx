import { useState } from "react";
import { Send, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ChatMessage from "@/components/ChatMessage";
import ConversationItem from "@/components/ConversationItem";

//todo: remove mock functionality
const mockConversations = [
  {
    id: "1",
    title: "I'm struggling with the kettle bell exercises. I can do the 30 mins but I'm having a hard time finding slots 3 times a week to do it",
    date: "23 days ago",
    messageCount: 5,
  },
  {
    id: "2",
    title: "I'm struggling with the kettle bell exercises. I can do the 30 mins but I'm having a hard time finding slots 3 times a week to do it",
    date: "23 days ago",
    messageCount: 8,
  },
  {
    id: "3",
    title: "I want to do more kettle bell exercises, they're awesome. What would you recommend?",
    date: "1 month ago",
    messageCount: 8,
  },
];

const mockMessages = [
  {
    type: "coach" as const,
    content: "That's a brilliant insight! Having 10 minutes available every lunchtime Monday to Friday is actually a fantastic opportunity - that's 50 minutes total per week, which is more than your current target of 90 minutes (3x30 mins).\n\nThis could work really well because:\n• It's consistent and predictable\n• Lunchtime workouts can boost your afternoon energy\n• 10 minutes is much easier to fit in and less intimidating\n• You'd actually be exercising more frequently, which can be great for habit formation\n\nI can see you have two similar kettle bell habits in your list. Would you like me to update one of them to reflect this new approach? We could change it to:\n\n\"Daily kettle bell exercises during lunch break\"\n\nFrequency: Daily (Monday-Friday)\nDuration: 10 minutes\nDescription: Quick kettle bell routine during lunch break - focus on key exercises that give maximum benefit in minimal time.",
  },
  {
    type: "user" as const,
    content: "I'm struggling with the kettle bell exercises. I can do the 30 mins but I'm having a hard time finding slots 3 times a week to do it",
  },
];

interface MyCoachProps {
  initialMessage?: string;
  onMessageSent?: () => void;
}

export default function MyCoach({ initialMessage = "", onMessageSent }: MyCoachProps) {
  const [selectedView, setSelectedView] = useState<"history" | "chat">("history");
  const [message, setMessage] = useState(initialMessage);

  if (selectedView === "chat" || initialMessage) {
    if (initialMessage && selectedView !== "chat") {
      setSelectedView("chat");
    }
    return (
      <div className="flex flex-col h-[calc(100vh-200px)]">
        <Button
          variant="ghost"
          onClick={() => setSelectedView("history")}
          className="mb-4 self-start"
          data-testid="button-back-to-history"
        >
          ← Back to history
        </Button>

        <div className="flex-1 overflow-y-auto space-y-4 mb-4">
          {mockMessages.map((msg, i) => (
            <ChatMessage key={i} type={msg.type} content={msg.content} />
          ))}
        </div>

        <div className="relative">
          <Input
            placeholder="Type here..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="pr-12 rounded-full"
            data-testid="input-message"
          />
          <Button
            size="icon"
            className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full"
            onClick={() => {
              console.log("Send message:", message);
              setMessage("");
              onMessageSent?.();
            }}
            data-testid="button-send"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-6">
      <h2 className="text-xl font-bold mb-6">Conversation history</h2>

      <div className="space-y-3 mb-6">
        {mockConversations.map((conv) => (
          <ConversationItem
            key={conv.id}
            {...conv}
            onClick={() => setSelectedView("chat")}
          />
        ))}
      </div>

      <div className="bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))] rounded-2xl p-6 text-white text-center">
        <p className="mb-4 text-sm">
          Hey test 114 how can i help you today
        </p>
        <div className="relative">
          <Input
            placeholder="Help me with ..."
            className="bg-white/20 border-white/30 text-white placeholder:text-white/70 pr-12"
            data-testid="input-new-chat"
          />
          <Button
            size="icon"
            className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full bg-card text-foreground"
            onClick={() => setSelectedView("chat")}
            data-testid="button-start-chat"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
