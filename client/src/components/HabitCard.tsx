import { Plus, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface HabitCardProps {
  id: string;
  title: string;
  description: string;
  category: "Physical" | "Mental" | "Nutrition" | "Productivity" | "Other";
  streak: number;
  target: number;
  unit: string;
  frequency: "Daily" | "Weekly" | "Monthly";
  hasUpcomingAttempt?: boolean;
  onAddProgress: (id: string) => void;
  onClick?: (id: string) => void;
}

const categoryColors = {
  Physical: "bg-accent text-accent-foreground",
  Mental: "bg-primary/10 text-primary",
  Nutrition: "bg-chart-3/10 text-chart-3",
  Productivity: "bg-chart-4/10 text-chart-4",
  Other: "bg-muted text-muted-foreground",
};

export default function HabitCard({
  id,
  title,
  description,
  category,
  streak,
  target,
  unit,
  frequency,
  hasUpcomingAttempt = true,
  onAddProgress,
  onClick,
}: HabitCardProps) {
  return (
    <div
      className="bg-card border border-card-border rounded-lg p-4 hover-elevate active-elevate-2 cursor-pointer relative"
      onClick={() => onClick?.(id)}
      data-testid={`habit-card-${id}`}
    >
      <div className="flex gap-4">
        <div className="flex-1">
          <h3 className="font-semibold text-base mb-1" data-testid="habit-title">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground mb-3" data-testid="habit-description">
            {description}
          </p>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <Badge className={`${categoryColors[category]} text-xs`} data-testid="habit-category">
              {category}
            </Badge>
            <span className="text-xs text-muted-foreground" data-testid="habit-goal">
              Goal: {target} {unit}/{frequency}
            </span>
          </div>
          <p className="text-xs text-muted-foreground" data-testid="habit-status">
            {hasUpcomingAttempt ? "No upcoming attempt" : "Next: Tomorrow"}
          </p>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div
            className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))] text-white"
            data-testid="habit-streak"
          >
            <div className="text-center">
              <div className="text-2xl font-bold">{streak}</div>
              <div className="text-xs">Streak</div>
            </div>
          </div>
          <Button
            size="icon"
            variant="ghost"
            className="rounded-full bg-accent hover:bg-accent"
            onClick={(e) => {
              e.stopPropagation();
              onAddProgress(id);
            }}
            data-testid="button-add-progress"
          >
            <Plus className="w-5 h-5 text-accent-foreground" />
          </Button>
        </div>
      </div>

      {!hasUpcomingAttempt && (
        <Circle className="absolute top-4 right-4 w-3 h-3 fill-destructive text-destructive" />
      )}
    </div>
  );
}
