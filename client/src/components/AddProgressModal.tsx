import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface AddProgressModalProps {
  open: boolean;
  onClose: () => void;
  habitTitle: string;
  unit: string;
  currentProgress?: number;
  onSave: (progress: number, note: string) => void;
}

export default function AddProgressModal({
  open,
  onClose,
  habitTitle,
  unit,
  currentProgress = 0,
  onSave,
}: AddProgressModalProps) {
  const [progress, setProgress] = useState("");
  const [note, setNote] = useState("");

  const handleSave = () => {
    onSave(Number(progress) || 0, note);
    setProgress("");
    setNote("");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md" data-testid="modal-add-progress">
        <DialogHeader>
          <DialogTitle className="text-center">Add progress</DialogTitle>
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

        <div className="space-y-6 pt-4">
          <div>
            <p className="text-center mb-4 text-muted-foreground">
              Today you did {currentProgress} {unit}
            </p>
            <Input
              type="number"
              placeholder={`(ex: 10) type your progress here`}
              value={progress}
              onChange={(e) => setProgress(e.target.value)}
              className="text-center text-lg"
              data-testid="input-progress"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Note for yourself</label>
            <Textarea
              placeholder="Write something about your experience"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={4}
              className="resize-none"
              data-testid="input-note"
            />
          </div>

          <Button
            onClick={handleSave}
            className="w-full"
            data-testid="button-save"
          >
            Save
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
