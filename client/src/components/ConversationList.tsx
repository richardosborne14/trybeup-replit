import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface Conversation {
  id: string;
  recipientName: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
}

interface ConversationListProps {
  conversations: Conversation[];
  onSelectConversation: (id: string) => void;
}

export default function ConversationList({
  conversations,
  onSelectConversation,
}: ConversationListProps) {
  return (
    <div className="divide-y divide-border">
      {conversations.map((conv) => (
        <div
          key={conv.id}
          className="p-4 hover-elevate active-elevate-2 cursor-pointer"
          onClick={() => onSelectConversation(conv.id)}
          data-testid={`conversation-${conv.id}`}
        >
          <div className="flex gap-3">
            <Avatar className="w-12 h-12 flex-shrink-0">
              <AvatarFallback>{conv.recipientName.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <h3 className="font-semibold truncate" data-testid="conversation-name">
                  {conv.recipientName}
                </h3>
                <span className="text-xs text-muted-foreground flex-shrink-0">
                  {conv.timestamp}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <p
                  className="text-sm text-muted-foreground truncate"
                  data-testid="last-message"
                >
                  {conv.lastMessage}
                </p>
                {conv.unreadCount > 0 && (
                  <Badge
                    className="bg-primary text-primary-foreground rounded-full h-5 min-w-5 px-2"
                    data-testid="unread-badge"
                  >
                    {conv.unreadCount}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
      {conversations.length === 0 && (
        <div className="py-12 text-center text-muted-foreground">
          No conversations yet
        </div>
      )}
    </div>
  );
}
