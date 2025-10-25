import { useState } from "react";
import { Button } from "@/components/ui/button";
import TrybeCreationModal from "../TrybeCreationModal";

export default function TrybeCreationModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Open Trybe Creation Modal</Button>
      <TrybeCreationModal
        open={open}
        onClose={() => setOpen(false)}
        onSave={(trybe) => {
          console.log("Trybe saved:", trybe);
          setOpen(false);
        }}
      />
    </div>
  );
}
