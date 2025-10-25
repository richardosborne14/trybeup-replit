import { Brain } from "lucide-react";

interface ChatMessageProps {
  type: "user" | "coach";
  content: string;
}

export default function ChatMessage({ type, content }: ChatMessageProps) {
  if (type === "coach") {
    return (
      <div className="flex gap-3 mb-4" data-testid="message-coach">
        <div className="flex-shrink-0">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <Brain className="w-4 h-4 text-primary" />
          </div>
        </div>
        <div className="flex-1 bg-card border border-card-border rounded-2xl rounded-tl-sm p-4">
          <p className="text-sm whitespace-pre-wrap" data-testid="message-content">
            {content}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3 mb-4 justify-end" data-testid="message-user">
      <div className="flex-1 max-w-[80%] bg-accent text-accent-foreground rounded-2xl rounded-tr-sm p-4">
        <p className="text-sm whitespace-pre-wrap" data-testid="message-content">
          {content}
        </p>
      </div>
    </div>
  );
}
