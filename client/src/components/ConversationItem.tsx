interface ConversationItemProps {
  id: string;
  title: string;
  date: string;
  messageCount: number;
  onClick?: (id: string) => void;
}

export default function ConversationItem({
  id,
  title,
  date,
  messageCount,
  onClick,
}: ConversationItemProps) {
  return (
    <div
      className="bg-card border border-card-border rounded-lg p-4 hover-elevate active-elevate-2 cursor-pointer"
      onClick={() => onClick?.(id)}
      data-testid={`conversation-${id}`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex-1">
          <p className="text-xs text-muted-foreground mb-1">Chat Title :</p>
          <h3 className="font-medium text-sm text-accent-foreground" data-testid="conversation-title">
            {title}
          </h3>
        </div>
      </div>
      <div className="flex items-center justify-between text-xs text-muted-foreground mt-3">
        <span data-testid="conversation-date">{date}</span>
        <span className="text-primary" data-testid="conversation-count">
          Message count: {messageCount}
        </span>
      </div>
    </div>
  );
}
