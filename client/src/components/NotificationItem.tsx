import { Trophy, MessageCircle, TrendingUp, Bell } from "lucide-react";

interface NotificationItemProps {
  id: string;
  type: "leaderboard" | "habit_reminder" | "challenge" | "message" | "general";
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  actionUrl?: string;
  onClick?: () => void;
}

const notificationIcons = {
  leaderboard: Trophy,
  habit_reminder: Bell,
  challenge: TrendingUp,
  message: MessageCircle,
  general: Bell,
};

const notificationColors = {
  leaderboard: "text-chart-4",
  habit_reminder: "text-primary",
  challenge: "text-chart-3",
  message: "text-accent-foreground",
  general: "text-muted-foreground",
};

export default function NotificationItem({
  id,
  type,
  title,
  message,
  timestamp,
  isRead,
  onClick,
}: NotificationItemProps) {
  const Icon = notificationIcons[type];
  const iconColor = notificationColors[type];

  return (
    <div
      className={`p-4 border-b border-border hover-elevate active-elevate-2 cursor-pointer ${
        !isRead ? "bg-primary/5" : ""
      }`}
      onClick={onClick}
      data-testid={`notification-${id}`}
    >
      <div className="flex gap-3">
        <div
          className={`flex-shrink-0 w-10 h-10 rounded-full bg-muted flex items-center justify-center ${iconColor}`}
        >
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className={`text-sm font-semibold ${!isRead ? "text-foreground" : ""}`}>
              {title}
            </h3>
            {!isRead && (
              <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1" />
            )}
          </div>
          <p className="text-sm text-muted-foreground mb-1" data-testid="notification-message">
            {message}
          </p>
          <p className="text-xs text-muted-foreground">{timestamp}</p>
        </div>
      </div>
    </div>
  );
}
