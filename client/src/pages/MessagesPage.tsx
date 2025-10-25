import { useState } from "react";
import { ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";
import ConversationList from "@/components/ConversationList";
import MessageThread from "@/components/MessageThread";

//todo: remove mock functionality
const mockConversations = [
  {
    id: "1",
    recipientName: "Sarah Johnson",
    lastMessage: "Thanks for the motivation! 💪",
    timestamp: "2h ago",
    unreadCount: 2,
  },
  {
    id: "2",
    recipientName: "Mike Chen",
    lastMessage: "Check out @[Fitness Warriors](trybe:fitness-warriors)",
    timestamp: "5h ago",
    unreadCount: 0,
  },
  {
    id: "3",
    recipientName: "Emma Davis",
    lastMessage: "I'll join the challenge!",
    timestamp: "1d ago",
    unreadCount: 0,
  },
];

const mockMessages: Record<string, any[]> = {
  "1": [
    {
      id: "1",
      senderId: "sarah",
      senderName: "Sarah Johnson",
      content: "Hey! How's your meditation habit going?",
      timestamp: "10:30 AM",
      isCurrentUser: false,
    },
    {
      id: "2",
      senderId: "me",
      senderName: "Me",
      content: "It's going great! I've hit a 7-day streak 🎉",
      timestamp: "10:32 AM",
      isCurrentUser: true,
    },
    {
      id: "3",
      senderId: "sarah",
      senderName: "Sarah Johnson",
      content: "That's awesome! Keep it up!",
      timestamp: "10:35 AM",
      isCurrentUser: false,
    },
    {
      id: "4",
      senderId: "me",
      senderName: "Me",
      content: "Thanks for the motivation! 💪",
      timestamp: "10:36 AM",
      isCurrentUser: true,
    },
  ],
  "2": [
    {
      id: "1",
      senderId: "mike",
      senderName: "Mike Chen",
      content: "Hey, you should check out this Trybe!",
      timestamp: "Yesterday",
      isCurrentUser: false,
    },
    {
      id: "2",
      senderId: "mike",
      senderName: "Mike Chen",
      content: "Check out @[Fitness Warriors](trybe:fitness-warriors) - they have great workout challenges",
      timestamp: "Yesterday",
      isCurrentUser: false,
      trybesMentioned: [{ id: "fitness-warriors", name: "Fitness Warriors" }],
    },
    {
      id: "3",
      senderId: "me",
      senderName: "Me",
      content: "Thanks! I'll take a look",
      timestamp: "Yesterday",
      isCurrentUser: true,
    },
  ],
  "3": [
    {
      id: "1",
      senderId: "emma",
      senderName: "Emma Davis",
      content: "I saw you started a new running challenge!",
      timestamp: "2 days ago",
      isCurrentUser: false,
    },
    {
      id: "2",
      senderId: "me",
      senderName: "Me",
      content: "Yeah! Want to join? It's in @[Sports Buddies](trybe:sports-buddies)",
      timestamp: "2 days ago",
      isCurrentUser: true,
    },
    {
      id: "3",
      senderId: "emma",
      senderName: "Emma Davis",
      content: "I'll join the challenge!",
      timestamp: "1 day ago",
      isCurrentUser: false,
    },
  ],
};

export default function MessagesPage() {
  const [, setLocation] = useLocation();
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSelectConversation = (id: string) => {
    setSelectedConversation(id);
  };

  const handleSendMessage = (content: string) => {
    console.log("Sending message:", content);
  };

  if (selectedConversation) {
    const conversation = mockConversations.find((c) => c.id === selectedConversation);
    const messages = mockMessages[selectedConversation] || [];

    return (
      <div className="h-screen flex flex-col bg-background">
        <MessageThread
          recipientName={conversation?.recipientName || ""}
          recipientId={selectedConversation}
          messages={messages}
          onBack={() => setSelectedConversation(null)}
          onSendMessage={handleSendMessage}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))] px-4 py-4 flex items-center gap-3 text-white">
        <Button
          variant="ghost"
          size="icon"
          className="text-white hover:bg-white/20"
          onClick={() => setLocation("/app")}
          data-testid="button-back"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-xl font-bold">Messages</h1>
      </header>

      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search conversations"
            className="pl-10 rounded-full"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-testid="input-search"
          />
        </div>
      </div>

      <ConversationList
        conversations={mockConversations}
        onSelectConversation={handleSelectConversation}
      />
    </div>
  );
}
