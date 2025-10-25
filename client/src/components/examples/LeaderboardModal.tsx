import { useState } from "react";
import { Button } from "@/components/ui/button";
import LeaderboardModal from "../LeaderboardModal";

export default function LeaderboardModalExample() {
  const [open, setOpen] = useState(false);

  const mockEntries = [
    { rank: 1, name: "test 114", score: 0 },
  ];

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Open Leaderboard</Button>
      <LeaderboardModal
        open={open}
        onClose={() => setOpen(false)}
        entries={mockEntries}
      />
    </div>
  );
}
