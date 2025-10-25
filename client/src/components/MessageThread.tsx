import { ArrowLeft, Send, Paperclip, Image } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
  isCurrentUser: boolean;
  attachments?: Array<{ type: "image" | "file"; url: string; name: string }>;
  trybesMentioned?: Array<{ id: string; name: string }>;
}

interface MessageThreadProps {
  recipientName: string;
  recipientId: string;
  messages: Message[];
  onBack: () => void;
  onSendMessage: (content: string, attachments?: File[]) => void;
}

export default function MessageThread({
  recipientName,
  messages,
  onBack,
  onSendMessage,
}: MessageThreadProps) {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (message.trim()) {
      onSendMessage(message);
      setMessage("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))] px-4 py-3 flex items-center gap-3 text-white">
        <Button
          variant="ghost"
          size="icon"
          className="text-white hover:bg-white/20"
          onClick={onBack}
          data-testid="button-back"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <Avatar className="w-10 h-10">
          <AvatarFallback>{recipientName.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h2 className="font-semibold">{recipientName}</h2>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.isCurrentUser ? "justify-end" : ""}`}
            data-testid={`message-${msg.id}`}
          >
            {!msg.isCurrentUser && (
              <Avatar className="w-8 h-8 flex-shrink-0">
                <AvatarFallback>{msg.senderName.charAt(0)}</AvatarFallback>
              </Avatar>
            )}
            <div
              className={`max-w-[75%] ${
                msg.isCurrentUser
                  ? "bg-accent text-accent-foreground rounded-2xl rounded-tr-sm"
                  : "bg-card border border-card-border rounded-2xl rounded-tl-sm"
              } p-3`}
            >
              {!msg.isCurrentUser && (
                <p className="text-xs font-medium mb-1">{msg.senderName}</p>
              )}
              <p className="text-sm whitespace-pre-wrap" data-testid="message-content">
                {msg.content.split(/(@\[.*?\]\(trybe:.*?\))/g).map((part, i) => {
                  const trybeMatch = part.match(/@\[(.*?)\]\(trybe:(.*?)\)/);
                  if (trybeMatch) {
                    return (
                      <span
                        key={i}
                        className="font-semibold text-primary underline cursor-pointer"
                        data-testid={`trybe-mention-${trybeMatch[2]}`}
                      >
                        @{trybeMatch[1]}
                      </span>
                    );
                  }
                  return part;
                })}
              </p>
              {msg.attachments && msg.attachments.length > 0 && (
                <div className="mt-2 space-y-2">
                  {msg.attachments.map((attachment, i) => (
                    <div
                      key={i}
                      className="bg-muted/50 rounded-lg p-2 flex items-center gap-2"
                      data-testid={`attachment-${i}`}
                    >
                      {attachment.type === "image" ? (
                        <Image className="w-4 h-4" />
                      ) : (
                        <Paperclip className="w-4 h-4" />
                      )}
                      <span className="text-xs truncate">{attachment.name}</span>
                    </div>
                  ))}
                </div>
              )}
              <p className="text-xs text-muted-foreground mt-1">{msg.timestamp}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-border">
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="flex-shrink-0"
            data-testid="button-attach-image"
          >
            <Image className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="flex-shrink-0"
            data-testid="button-attach-file"
          >
            <Paperclip className="w-5 h-5" />
          </Button>
          <div className="relative flex-1">
            <Input
              placeholder="Type a message... (@mention a Trybe)"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="pr-12"
              data-testid="input-message"
            />
            <Button
              size="icon"
              className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full h-8 w-8"
              onClick={handleSend}
              disabled={!message.trim()}
              data-testid="button-send"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
