import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface ChallengeCardProps {
  id: string;
  title: string;
  description: string;
  frequency: string;
  challengerCount: number;
  createdAt: string;
  author: string;
  onOpenLeaderboard?: () => void;
  onClick?: () => void;
  initiallyJoined?: boolean;
}

export default function ChallengeCard({
  id,
  title,
  description,
  frequency,
  challengerCount,
  createdAt,
  author,
  onOpenLeaderboard,
  onClick,
  initiallyJoined = false,
}: ChallengeCardProps) {
  const [isJoined, setIsJoined] = useState(initiallyJoined);

  return (
    <div
      className="bg-card border border-card-border rounded-lg p-4 cursor-pointer hover-elevate"
      data-testid={`challenge-${id}`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-base mb-1" data-testid="challenge-title">
            {title}
          </h3>
          <Badge variant="outline" className="text-xs mb-2">
            Do 1 {description.toLowerCase()} {frequency}
          </Badge>
          <p className="text-sm text-muted-foreground mb-2" data-testid="challenge-description">
            {description}
          </p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>challengers: {challengerCount}</span>
            <span>Created at: {createdAt}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
        <div className="flex items-center gap-2">
          <Avatar className="w-8 h-8">
            <AvatarFallback>{author.charAt(0)}</AvatarFallback>
          </Avatar>
          <span className="text-sm font-medium" data-testid="challenge-author">{author}</span>
        </div>
        <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
          <Button
            variant={isJoined ? "outline" : "default"}
            size="sm"
            className="rounded-full"
            onClick={(e) => {
              e.stopPropagation();
              setIsJoined(!isJoined);
            }}
            data-testid="button-join-leave"
          >
            {isJoined ? "Leave" : "Join"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full"
            onClick={(e) => {
              e.stopPropagation();
              onOpenLeaderboard?.();
            }}
            data-testid="button-leaderboard"
          >
            Leaderboard
          </Button>
        </div>
      </div>
    </div>
  );
}
