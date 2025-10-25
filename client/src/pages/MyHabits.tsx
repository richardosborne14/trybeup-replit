import { useState } from "react";
import { Plus, History, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import HabitCard from "@/components/HabitCard";
import AddProgressModal from "@/components/AddProgressModal";
import HabitFormModal from "@/components/HabitFormModal";
import StreakCalendar from "@/components/StreakCalendar";

//todo: remove mock functionality
const initialMockHabits = [
  {
    id: "1",
    title: "Post something you like about yourself once a day",
    description: "Say something different every day",
    category: "Mental" as const,
    streak: 0,
    target: 1,
    unit: "compliment",
    frequency: "Daily" as const,
  },
  {
    id: "2",
    title: "Do more kettle bell exercises",
    description: "Watch the following YT vid and do a 30 min",
    category: "Physical" as const,
    streak: 0,
    target: 3,
    unit: "workouts",
    frequency: "Weekly" as const,
  },
  {
    id: "3",
    title: "Talk more. than Richard",
    description: "",
    category: "Mental" as const,
    streak: 0,
    target: 1,
    unit: "monologue",
    frequency: "Daily" as const,
  },
  {
    id: "4",
    title: "Give someone a compliment",
    description: "Give a random compliment to someone you don't know very well",
    category: "Mental" as const,
    streak: 0,
    target: 1,
    unit: "compliment",
    frequency: "Daily" as const,
  },
];

interface MyHabitsProps {
  onAskAICoach?: (habitDraft: any) => void;
}

export default function MyHabits({ onAskAICoach }: MyHabitsProps) {
  const [habits, setHabits] = useState(initialMockHabits);
  const [showAddProgress, setShowAddProgress] = useState(false);
  const [showHabitForm, setShowHabitForm] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedHabit, setSelectedHabit] = useState<any>(null);
  const [showHistory, setShowHistory] = useState(false);

  const handleAddProgress = (habitId: string) => {
    const habit = habits.find((h) => h.id === habitId);
    setSelectedHabit(habit);
    setShowAddProgress(true);
  };

  const handleHabitClick = (habitId: string) => {
    const habit = habits.find((h) => h.id === habitId);
    setSelectedHabit(habit);
    setShowCalendar(true);
  };

  const handleSaveProgress = (progress: number, note: string) => {
    if (selectedHabit) {
      // Increment the streak for this habit
      setHabits(prev => prev.map(h => 
        h.id === selectedHabit.id 
          ? { ...h, streak: h.streak + 1 }
          : h
      ));
      
      // Update selected habit to show new streak
      setSelectedHabit((prev: any) => ({
        ...prev,
        streak: prev.streak + 1
      }));
      
      console.log("Progress saved:", progress, note);
    }
  };

  return (
    <div className="pb-6">
      <div className="flex items-center justify-between gap-2 mb-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowHistory(!showHistory)}
          className={`gap-2 ${showHistory ? "bg-primary text-primary-foreground" : ""}`}
          data-testid="button-history"
        >
          <History className="w-4 h-4" />
          History
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowHabitForm(true)}
          className={`gap-2 ${!showHistory ? "bg-primary text-primary-foreground" : ""}`}
          data-testid="button-new"
        >
          <Sparkles className="w-4 h-4" />
          New
        </Button>
      </div>

      <Button
        onClick={() => setShowHabitForm(true)}
        variant="outline"
        className="w-full mb-6 py-6 border-2 border-dashed rounded-xl gap-2"
        data-testid="button-create-habit"
      >
        <Plus className="w-5 h-5" />
        Create habit
      </Button>

      <div className="space-y-4">
        {habits.map((habit) => (
          <HabitCard
            key={habit.id}
            {...habit}
            onAddProgress={handleAddProgress}
            onClick={handleHabitClick}
          />
        ))}
      </div>

      {selectedHabit && (
        <>
          <AddProgressModal
            open={showAddProgress}
            onClose={() => setShowAddProgress(false)}
            habitTitle={selectedHabit.title}
            unit={selectedHabit.unit}
            currentProgress={0}
            onSave={(progress, note) => {
              handleSaveProgress(progress, note);
              setShowAddProgress(false);
            }}
          />
          <StreakCalendar
            key={selectedHabit.id}
            open={showCalendar}
            onClose={() => setShowCalendar(false)}
            habitTitle={selectedHabit.title}
            habitTarget={selectedHabit.target}
            habitUnit={selectedHabit.unit}
          />
        </>
      )}

      <HabitFormModal
        open={showHabitForm}
        onClose={() => setShowHabitForm(false)}
        onSave={(habit) => {
          console.log("Habit saved:", habit);
          setShowHabitForm(false);
        }}
        onAskAICoach={(habitDraft) => {
          onAskAICoach?.(habitDraft);
          setShowHabitForm(false);
        }}
      />
    </div>
  );
}
