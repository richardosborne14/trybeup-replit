import { useState } from "react";
import { Button } from "@/components/ui/button";
import StreakCalendar from "../StreakCalendar";

export default function StreakCalendarExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Open Streak Calendar</Button>
      <StreakCalendar open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
