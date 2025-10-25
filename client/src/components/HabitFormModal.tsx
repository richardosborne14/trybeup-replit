import { useState } from "react";
import { Check, Dumbbell, Brain, Utensils, Briefcase, Star, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface HabitFormModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (habit: any) => void;
  initialData?: any;
  onAskAICoach?: (habitDraft: any) => void;
  readOnly?: boolean;
}

const habitTypes = [
  { id: "Physical", icon: Dumbbell, label: "Physical" },
  { id: "Mental", icon: Brain, label: "Mental" },
  { id: "Nutrition", icon: Utensils, label: "Nutrition" },
  { id: "Productivity", icon: Briefcase, label: "Productivity" },
  { id: "Other", icon: Star, label: "Other" },
];

const frequencies = ["Daily", "Weekly", "Monthly"];

export default function HabitFormModal({
  open,
  onClose,
  onSave,
  initialData,
  onAskAICoach,
  readOnly = false,
}: HabitFormModalProps) {
  const [selectedType, setSelectedType] = useState(initialData?.category || "Physical");
  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [target, setTarget] = useState(initialData?.target || "");
  const [unit, setUnit] = useState(initialData?.unit || "");
  const [frequency, setFrequency] = useState(initialData?.frequency || "Daily");

  const handleSave = () => {
    onSave({
      category: selectedType,
      title,
      description,
      target: Number(target),
      unit,
      frequency,
    });
    onClose();
  };

  const handleAskAICoach = () => {
    const habitDraft = {
      category: selectedType,
      title,
      description,
      target,
      unit,
      frequency,
    };
    onAskAICoach?.(habitDraft);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto" data-testid="modal-habit-form">
        <DialogHeader>
          <DialogTitle>{readOnly ? "Challenge Details" : "Update a habit"}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 pt-4">
          <div>
            <label className="block mb-3 font-medium">Habit type</label>
            <div className="grid grid-cols-2 gap-3">
              {habitTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    onClick={() => !readOnly && setSelectedType(type.id)}
                    disabled={readOnly}
                    className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                      selectedType === type.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    } ${readOnly ? "opacity-70 cursor-not-allowed" : ""}`}
                    data-testid={`type-${type.id.toLowerCase()}`}
                  >
                    <Icon className="w-6 h-6" />
                    <span className="text-sm">{type.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block mb-2 font-medium">Habit title</label>
            <Input
              placeholder="Post something you like about yourself"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              data-testid="input-title"
              disabled={readOnly}
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Description</label>
            <Textarea
              placeholder="Say something different every day"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              data-testid="input-description"
              disabled={readOnly}
            />
          </div>

          <div>
            <label className="block mb-3 font-medium">Set a target</label>
            <div className="flex gap-2">
              <Input
                type="number"
                placeholder="Target"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className="flex-1"
                data-testid="input-target"
                disabled={readOnly}
              />
              <Input
                placeholder="Unit (e.g., workouts)"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="flex-1"
                data-testid="input-unit"
                disabled={readOnly}
              />
            </div>
          </div>

          <div>
            <label className="block mb-3 font-medium">Frequency</label>
            <div className="grid grid-cols-3 gap-2">
              {frequencies.map((freq) => (
                <Button
                  key={freq}
                  variant={frequency === freq ? "default" : "outline"}
                  onClick={() => setFrequency(freq)}
                  data-testid={`frequency-${freq.toLowerCase()}`}
                  disabled={readOnly}
                >
                  {freq}
                </Button>
              ))}
            </div>
          </div>

          {!readOnly && (
            <>
              <Button
                onClick={handleSave}
                className="w-full rounded-full"
                size="lg"
                data-testid="button-save"
              >
                <Check className="w-5 h-5 mr-2" />
                Save Habit
              </Button>
              {onAskAICoach && (
                <Button
                  onClick={handleAskAICoach}
                  variant="outline"
                  className="w-full rounded-full"
                  size="lg"
                  data-testid="button-ai-coach"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Get Help from AI Coach
                </Button>
              )}
            </>
          )}

          {readOnly && onAskAICoach && (
            <Button
              onClick={handleAskAICoach}
              variant="outline"
              className="w-full rounded-full"
              size="lg"
              data-testid="button-ai-coach"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Get Help from AI Coach
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
