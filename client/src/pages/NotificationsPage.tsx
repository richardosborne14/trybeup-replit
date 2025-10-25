import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import NotificationItem from "@/components/NotificationItem";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

//todo: remove mock functionality
const mockNotifications = [
  {
    id: "1",
    type: "leaderboard" as const,
    title: "Leaderboard Update",
    message: "Misha has overtaken you in the leaderboard on the Mountain Biking challenge in the Sports Buddies Trybe",
    timestamp: "2h ago",
    isRead: false,
  },
  {
    id: "2",
    type: "habit_reminder" as const,
    title: "Habit Reminder",
    message: 'You haven\'t added anything to the "Post something you like about yourself" habit in a few days. Click here to talk to the AI coach about how to get back on track',
    timestamp: "5h ago",
    isRead: false,
  },
  {
    id: "3",
    type: "challenge" as const,
    title: "Challenge Started",
    message: "Sarah Johnson started a new challenge: 30-day meditation streak",
    timestamp: "1d ago",
    isRead: true,
  },
  {
    id: "4",
    type: "message" as const,
    title: "New Message",
    message: "Mike Chen sent you a message",
    timestamp: "1d ago",
    isRead: true,
  },
  {
    id: "5",
    type: "leaderboard" as const,
    title: "Top of the Leaderboard!",
    message: "You're now #1 on the Give someone a compliment challenge!",
    timestamp: "2d ago",
    isRead: true,
  },
  {
    id: "6",
    type: "habit_reminder" as const,
    title: "Streak Alert",
    message: 'Your 7-day streak for "Kettle bell exercises" is at risk! Log your progress today to keep it going.',
    timestamp: "3d ago",
    isRead: true,
  },
];

export default function NotificationsPage() {
  const [, setLocation] = useLocation();

  const unreadNotifications = mockNotifications.filter((n) => !n.isRead);
  const readNotifications = mockNotifications.filter((n) => n.isRead);

  const handleNotificationClick = (notification: typeof mockNotifications[0]) => {
    console.log("Notification clicked:", notification);
    // Navigate based on notification type
    if (notification.type === "habit_reminder") {
      setLocation("/app"); // Go to habits tab
    } else if (notification.type === "message") {
      setLocation("/messages");
    }
  };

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
        <h1 className="text-xl font-bold">Notifications</h1>
      </header>

      <Tabs defaultValue="all" className="flex-1">
        <div className="px-4 pt-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="all" data-testid="tab-all">
              All ({mockNotifications.length})
            </TabsTrigger>
            <TabsTrigger value="unread" data-testid="tab-unread">
              Unread ({unreadNotifications.length})
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="all" className="m-0">
          {mockNotifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              {...notification}
              onClick={() => handleNotificationClick(notification)}
            />
          ))}
        </TabsContent>

        <TabsContent value="unread" className="m-0">
          {unreadNotifications.length > 0 ? (
            unreadNotifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                {...notification}
                onClick={() => handleNotificationClick(notification)}
              />
            ))
          ) : (
            <div className="py-12 text-center text-muted-foreground">
              No unread notifications
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
