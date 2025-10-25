import { X, Trophy, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface LeaderboardEntry {
  rank: number;
  name: string;
  streak: number;
}

interface LeaderboardModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  entries?: LeaderboardEntry[];
}

export default function LeaderboardModal({
  open,
  onClose,
  title = "Challenge Leaderboard",
  entries = [],
}: LeaderboardModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md" data-testid="modal-leaderboard">
        <DialogHeader>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="bg-gradient-to-br from-chart-4 to-chart-3 rounded-full p-3">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <DialogTitle className="text-center">{title}</DialogTitle>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-4"
            onClick={onClose}
            data-testid="button-close"
          >
            <X className="w-4 h-4" />
          </Button>
        </DialogHeader>

        <div className="space-y-3 pt-4">
          {entries.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No entries yet. Join the challenge to compete!
            </div>
          ) : (
            entries.map((entry) => (
              <div
                key={entry.rank}
                className="flex items-center justify-between p-4 bg-card border border-card-border rounded-lg"
                data-testid={`leaderboard-entry-${entry.rank}`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                      entry.rank === 1
                        ? "bg-chart-4 text-white"
                        : entry.rank === 2
                        ? "bg-chart-3 text-white"
                        : entry.rank === 3
                        ? "bg-chart-2 text-white"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {entry.rank}
                  </div>
                  <Avatar className="w-10 h-10">
                    <AvatarFallback>{entry.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="font-medium" data-testid={`entry-name-${entry.rank}`}>
                    {entry.name}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-lg" data-testid={`entry-streak-${entry.rank}`}>
                    {entry.streak}
                  </span>
                  <Flame className="w-5 h-5 text-chart-1" />
                </div>
              </div>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
