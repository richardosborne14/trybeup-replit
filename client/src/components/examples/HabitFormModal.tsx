import { useState } from "react";
import { Button } from "@/components/ui/button";
import HabitFormModal from "../HabitFormModal";

export default function HabitFormModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Open Habit Form Modal</Button>
      <HabitFormModal
        open={open}
        onClose={() => setOpen(false)}
        onSave={(habit) => {
          console.log("Habit saved:", habit);
          setOpen(false);
        }}
      />
    </div>
  );
}
