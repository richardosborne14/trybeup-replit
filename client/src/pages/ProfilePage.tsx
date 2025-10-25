import { useState } from "react";
import { ArrowLeft, Camera, Mail, Lock, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useLocation } from "wouter";

export default function ProfilePage() {
  const [, setLocation] = useLocation();
  const [name, setName] = useState("test 114");
  const [bio, setBio] = useState("");
  const [email, setEmail] = useState("");
  const [strengths, setStrengths] = useState("");
  const [weaknesses, setWeaknesses] = useState("");
  const [goals, setGoals] = useState("");
  const [interests, setInterests] = useState("");
  const [familySituation, setFamilySituation] = useState("");
  const [relationships, setRelationships] = useState("");
  const [spiritualBeliefs, setSpiritualBeliefs] = useState("");
  const [workSituation, setWorkSituation] = useState("");
  const [financialSituation, setFinancialSituation] = useState("");
  const [freeTime, setFreeTime] = useState("");

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))] px-4 py-4 flex items-center gap-3 text-white">
        <Button
          variant="ghost"
          size="icon"
          className="text-white hover:bg-white/20"
          onClick={() => setLocation("/app")}
          data-testid="button-back"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-xl font-bold">My Profile</h1>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Profile Picture & Basic Info */}
        <div className="bg-card border border-card-border rounded-2xl p-6 space-y-6">
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <Avatar className="w-24 h-24">
                <AvatarFallback className="text-2xl">{name.charAt(0)}</AvatarFallback>
              </Avatar>
              <Button
                size="icon"
                className="absolute -bottom-2 -right-2 rounded-full h-8 w-8"
                data-testid="button-change-avatar"
              >
                <Camera className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium">Name</label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              data-testid="input-name"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium">Bio</label>
            <Textarea
              placeholder="Tell us about yourself"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              data-testid="input-bio"
            />
          </div>
        </div>

        {/* Account Security */}
        <div className="bg-card border border-card-border rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-semibold">Account Security</h2>

          <div>
            <label className="block mb-2 text-sm font-medium">Email</label>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="your.email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1"
                data-testid="input-email"
              />
              <Button variant="outline" data-testid="button-change-email">
                <Mail className="w-4 h-4 mr-2" />
                Change
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              A confirmation email will be sent to verify changes
            </p>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium">Password</label>
            <Button variant="outline" className="w-full" data-testid="button-change-password">
              <Lock className="w-4 h-4 mr-2" />
              Change Password
            </Button>
            <p className="text-xs text-muted-foreground mt-1">
              A confirmation email will be sent to verify changes
            </p>
          </div>
        </div>

        {/* AI Coach Profile */}
        <div className="bg-gradient-to-br from-primary/5 to-accent/5 border-2 border-primary/20 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold">AI Coach Profile</h2>
          </div>
          
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 text-sm">
            <p className="text-primary font-medium">
              🔒 This information is private and used only by your AI coach to personalize responses and provide better support.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 text-sm font-medium text-primary">Strengths</label>
              <Textarea
                placeholder="What are you good at?"
                value={strengths}
                onChange={(e) => setStrengths(e.target.value)}
                rows={3}
                data-testid="input-strengths"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-primary">Weaknesses</label>
              <Textarea
                placeholder="What would you like to improve?"
                value={weaknesses}
                onChange={(e) => setWeaknesses(e.target.value)}
                rows={3}
                data-testid="input-weaknesses"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-primary">Goals</label>
              <Textarea
                placeholder="What are you working towards?"
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                rows={3}
                data-testid="input-goals"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-primary">Interests</label>
              <Textarea
                placeholder="What do you enjoy?"
                value={interests}
                onChange={(e) => setInterests(e.target.value)}
                rows={3}
                data-testid="input-interests"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-primary">Family Situation</label>
              <Textarea
                placeholder="Tell us about your family"
                value={familySituation}
                onChange={(e) => setFamilySituation(e.target.value)}
                rows={3}
                data-testid="input-family"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-primary">Relationships</label>
              <Textarea
                placeholder="How are your relationships?"
                value={relationships}
                onChange={(e) => setRelationships(e.target.value)}
                rows={3}
                data-testid="input-relationships"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-primary">Spiritual Beliefs</label>
              <Textarea
                placeholder="What do you believe in?"
                value={spiritualBeliefs}
                onChange={(e) => setSpiritualBeliefs(e.target.value)}
                rows={3}
                data-testid="input-spiritual"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-primary">Work Situation</label>
              <Textarea
                placeholder="Tell us about your work"
                value={workSituation}
                onChange={(e) => setWorkSituation(e.target.value)}
                rows={3}
                data-testid="input-work"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-primary">Financial Situation</label>
              <Textarea
                placeholder="How are your finances?"
                value={financialSituation}
                onChange={(e) => setFinancialSituation(e.target.value)}
                rows={3}
                data-testid="input-financial"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-primary">Free Time</label>
              <Textarea
                placeholder="How do you spend your free time?"
                value={freeTime}
                onChange={(e) => setFreeTime(e.target.value)}
                rows={3}
                data-testid="input-freetime"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-4 pb-6">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => setLocation("/app")}
            data-testid="button-cancel"
          >
            Cancel
          </Button>
          <Button
            className="flex-1 bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))]"
            data-testid="button-save"
          >
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}
