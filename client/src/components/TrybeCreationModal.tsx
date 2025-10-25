import { useState } from "react";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
import mountainBikeImg from "@assets/stock_images/mountain_bike_cyclin_77295aff.jpg";
import yogaImg from "@assets/stock_images/yoga_meditation_well_70bd9674.jpg";
import runningImg from "@assets/stock_images/running_jogging_exer_33640030.jpg";
import nutritionImg from "@assets/stock_images/healthy_eating_nutri_6c3da2cb.jpg";
import meditationImg from "@assets/stock_images/meditation_mindfulne_dd9b6690.jpg";
import gymImg from "@assets/stock_images/fitness_gym_workout__f64d9379.jpg";

interface TrybeCreationModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (trybe: any) => void;
}

const stockPhotos = [
  { id: 0, src: mountainBikeImg, label: "Mountain Biking" },
  { id: 1, src: yogaImg, label: "Yoga" },
  { id: 2, src: runningImg, label: "Running" },
  { id: 3, src: nutritionImg, label: "Nutrition" },
  { id: 4, src: meditationImg, label: "Meditation" },
  { id: 5, src: gymImg, label: "Gym" },
];

export default function TrybeCreationModal({
  open,
  onClose,
  onSave,
}: TrybeCreationModalProps) {
  const [visibility, setVisibility] = useState("Public");
  const [selectedPhoto, setSelectedPhoto] = useState(0);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSave = () => {
    onSave({
      visibility,
      photo: selectedPhoto,
      name,
      description,
    });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto" data-testid="modal-create-trybe">
        <DialogHeader>
          <DialogTitle>Create Trybe As</DialogTitle>
          <div className="absolute right-4 top-4">
            <Select value={visibility} onValueChange={setVisibility}>
              <SelectTrigger className="w-32" data-testid="select-visibility">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Public">Public</SelectItem>
                <SelectItem value="Private">Private</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </DialogHeader>

        <div className="space-y-6 pt-4">
          {visibility === "Private" && (
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 text-sm text-center">
              Private Trybes under development
            </div>
          )}

          <div>
            <label className="block mb-3 text-sm font-medium">
              Choose Trybe Photo
            </label>
            <div className="grid grid-cols-3 gap-3">
              {stockPhotos.map((photo) => (
                <button
                  key={photo.id}
                  onClick={() => setSelectedPhoto(photo.id)}
                  className={`aspect-square rounded-lg overflow-hidden transition-all ${
                    selectedPhoto === photo.id
                      ? "ring-2 ring-primary scale-105"
                      : "hover:scale-105 opacity-70 hover:opacity-100"
                  }`}
                  data-testid={`photo-${photo.id}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.label}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
            <Button
              variant="outline"
              className="w-full mt-3 gap-2"
              data-testid="button-upload-photo"
            >
              <Upload className="w-4 h-4" />
              Upload Custom Photo
            </Button>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-primary">
              Trybe Name
            </label>
            <Input
              placeholder="Type here"
              value={name}
              onChange={(e) => setName(e.target.value)}
              data-testid="input-name"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-primary">
              Description
            </label>
            <Textarea
              placeholder="Type here"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="resize-none"
              data-testid="input-description"
            />
          </div>

          <Button
            onClick={handleSave}
            className="w-full py-6 rounded-full bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))]"
            data-testid="button-next"
          >
            Next
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
