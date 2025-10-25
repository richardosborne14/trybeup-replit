import { useState } from "react";
import { Button } from "@/components/ui/button";
import AddProgressModal from "../AddProgressModal";

export default function AddProgressModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Open Add Progress Modal</Button>
      <AddProgressModal
        open={open}
        onClose={() => setOpen(false)}
        habitTitle="Give someone a compliment"
        unit="compliment"
        currentProgress={0}
        onSave={(progress, note) => {
          console.log("Progress saved:", progress, note);
          setOpen(false);
        }}
      />
    </div>
  );
}
