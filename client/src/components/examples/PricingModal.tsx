import { useState } from "react";
import { Button } from "@/components/ui/button";
import PricingModal from "../PricingModal";

export default function PricingModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Open Pricing Modal</Button>
      <PricingModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
