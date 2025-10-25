import { Users, MessageSquare, Hand } from "lucide-react";

interface TrybeCardProps {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  memberCount: number;
  commentCount: number;
  challengeCount: number;
  onClick?: (id: string) => void;
}

export default function TrybeCard({
  id,
  name,
  description,
  imageUrl,
  memberCount,
  commentCount,
  challengeCount,
  onClick,
}: TrybeCardProps) {
  return (
    <div
      className="bg-card border border-card-border rounded-lg overflow-hidden hover-elevate active-elevate-2 cursor-pointer"
      onClick={() => onClick?.(id)}
      data-testid={`trybe-card-${id}`}
    >
      {imageUrl ? (
        <div className="h-32 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
          <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
        </div>
      ) : (
        <div className="h-32 bg-gradient-to-br from-primary/10 to-accent/10 p-4">
          <div className="grid grid-cols-3 gap-2">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="aspect-square rounded-full bg-muted flex items-center justify-center"
              >
                <Users className="w-4 h-4 text-muted-foreground" />
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-sm flex-1" data-testid="trybe-name">
            {name}
          </h3>
          <div className="flex gap-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {memberCount}
            </span>
            <span className="flex items-center gap-1">
              <MessageSquare className="w-3 h-3" />
              {commentCount}
            </span>
            <span className="flex items-center gap-1">
              <Hand className="w-3 h-3" />
              {challengeCount}
            </span>
          </div>
        </div>
        <p className="text-xs text-muted-foreground line-clamp-2" data-testid="trybe-description">
          {description}
        </p>
      </div>
    </div>
  );
}
