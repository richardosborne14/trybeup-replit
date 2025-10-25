import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";

interface HabitAttempt {
  id: string;
  amount: number;
  notes: string;
  timestamp: string;
}

interface StreakCalendarProps {
  open: boolean;
  onClose: () => void;
  habitTitle?: string;
  habitTarget?: number;
  habitUnit?: string;
}

const daysOfWeek = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

// Generate random dummy data for a few days in the current month
const generateDummyAttempts = (target: number): Record<number, HabitAttempt[]> => {
  const attempts: Record<number, HabitAttempt[]> = {};
  
  // Add attempts on days: 5, 10, 15, 18, 20, 22, 24
  const daysWithAttempts = [5, 10, 15, 18, 20, 22, 24];
  
  daysWithAttempts.forEach((day) => {
    const numAttempts = Math.floor(Math.random() * 2) + 1; // 1-2 attempts per day
    attempts[day] = [];
    
    for (let i = 0; i < numAttempts; i++) {
      const amount = Math.floor(Math.random() * (target + 2)); // 0 to target+1
      attempts[day].push({
        id: `${day}-${i}`,
        amount,
        notes: amount >= target 
          ? "Great session! Feeling accomplished." 
          : "Did what I could today, will try harder tomorrow.",
        timestamp: `${i === 0 ? "9:30" : "18:45"} ${i === 0 ? "AM" : "PM"}`,
      });
    }
  });
  
  return attempts;
};

export default function StreakCalendar({ 
  open, 
  onClose,
  habitTitle = "Habit",
  habitTarget = 1,
  habitUnit = "unit",
}: StreakCalendarProps) {
  const [selectedMonth, setSelectedMonth] = useState("October");
  const [selectedYear, setSelectedYear] = useState("2025");
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [attempts] = useState<Record<number, HabitAttempt[]>>(() => 
    generateDummyAttempts(habitTarget)
  );

  const getDaysInMonth = () => {
    const monthIndex = months.indexOf(selectedMonth);
    const year = parseInt(selectedYear);
    const firstDay = new Date(year, monthIndex, 1).getDay();
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    
    const days = [];
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const getDayStatus = (day: number | null): 'default' | 'partial' | 'complete' | 'today' => {
    if (!day) return 'default';
    
    const today = new Date().getDate();
    const currentMonth = months[new Date().getMonth()];
    const currentYear = new Date().getFullYear().toString();
    
    if (day === today && selectedMonth === currentMonth && selectedYear === currentYear) {
      return 'today';
    }
    
    const dayAttempts = attempts[day];
    if (!dayAttempts || dayAttempts.length === 0) return 'default';
    
    const totalAmount = dayAttempts.reduce((sum, attempt) => sum + attempt.amount, 0);
    return totalAmount >= habitTarget ? 'complete' : 'partial';
  };

  const getDayClassName = (day: number | null): string => {
    const status = getDayStatus(day);
    
    if (!day) return "";
    
    const baseClasses = "aspect-square flex items-center justify-center text-sm rounded-lg cursor-pointer transition-all";
    
    switch (status) {
      case 'today':
        return `${baseClasses} bg-card border-2 border-primary font-bold relative hover:scale-105`;
      case 'complete':
        return `${baseClasses} bg-status-online text-white hover:scale-105`;
      case 'partial':
        return `${baseClasses} bg-chart-4 text-white hover:scale-105`;
      default:
        return `${baseClasses} bg-card hover:bg-muted hover:scale-105`;
    }
  };

  const days = getDaysInMonth();
  const today = new Date().getDate();
  const currentMonth = months[new Date().getMonth()];
  const currentYear = new Date().getFullYear().toString();

  const handleDayClick = (day: number | null) => {
    if (!day) return;
    const dayAttempts = attempts[day];
    if (dayAttempts && dayAttempts.length > 0) {
      setSelectedDay(day);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[90vh]" data-testid="modal-streak-calendar">
        <DialogHeader>
          <DialogTitle className="text-center text-primary">
            {habitTitle} - Streak History
          </DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-4 rounded-full bg-card"
            onClick={onClose}
            data-testid="button-close"
          >
            <ChevronDown className="w-5 h-5" />
          </Button>
        </DialogHeader>

        <ScrollArea className="max-h-[70vh]">
          <div className="space-y-4 pt-4 pr-4">
            <div className="flex items-center justify-center gap-4">
              <span className="text-lg font-medium">{selectedYear}</span>
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger className="w-40" data-testid="select-month">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {months.map((month) => (
                    <SelectItem key={month} value={month}>
                      {month}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-status-online"></div>
                <span>Complete</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-chart-4"></div>
                <span>Partial</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-card border border-border"></div>
                <span>No attempt</span>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {daysOfWeek.map((day) => (
                <div
                  key={day}
                  className="text-center text-xs font-medium text-primary py-2"
                >
                  {day}
                </div>
              ))}
              {days.map((day, index) => (
                <div
                  key={index}
                  className={getDayClassName(day)}
                  onClick={() => handleDayClick(day)}
                  data-testid={day ? `day-${day}` : undefined}
                >
                  {day}
                  {day === today && selectedMonth === currentMonth && selectedYear === currentYear && (
                    <span className="absolute -bottom-1 text-xs text-primary">
                      today
                    </span>
                  )}
                </div>
              ))}
            </div>

            {selectedDay && attempts[selectedDay] && (
              <div className="bg-card border border-card-border rounded-lg p-4 space-y-3">
                <h3 className="font-semibold text-primary">
                  {selectedMonth} {selectedDay}, {selectedYear}
                </h3>
                <div className="space-y-3">
                  {attempts[selectedDay].map((attempt) => (
                    <div
                      key={attempt.id}
                      className="bg-muted/50 rounded-lg p-3 space-y-2"
                      data-testid={`attempt-${attempt.id}`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium" data-testid={`attempt-amount-${attempt.id}`}>
                          {attempt.amount} {habitUnit}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {attempt.timestamp}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground" data-testid={`attempt-notes-${attempt.id}`}>
                        {attempt.notes}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="pt-2 border-t border-border">
                  <p className="text-sm">
                    <span className="font-medium">Total: </span>
                    {attempts[selectedDay].reduce((sum, a) => sum + a.amount, 0)} / {habitTarget} {habitUnit}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => setSelectedDay(null)}
                  data-testid="button-close-day-details"
                >
                  Close Details
                </Button>
              </div>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
