import { useState } from "react";
import { Search, Plus, Users, Target, Image, Mic, Link2, Flame } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import TrybeCard from "@/components/TrybeCard";
import TrybeCreationModal from "@/components/TrybeCreationModal";
import GroupFeedPost from "@/components/GroupFeedPost";
import ChallengeCard from "@/components/ChallengeCard";
import LeaderboardModal from "@/components/LeaderboardModal";
import HabitFormModal from "@/components/HabitFormModal";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

//todo: remove mock functionality
const mockTrybes = [
  {
    id: "1",
    name: "Super friends Trybe by Richard",
    description: "Place to work on yourself and get support from friends",
    memberCount: 0,
    commentCount: 0,
    challengeCount: 0,
  },
  {
    id: "2",
    name: "new test",
    description: "we do 100 pushups and 100 squats and 100 ropes and 100 runs",
    memberCount: 0,
    commentCount: 0,
    challengeCount: 0,
  },
  {
    id: "3",
    name: "Feel good about yourself",
    description: "Habits to improve your self-esteem and confidence",
    memberCount: 0,
    commentCount: 0,
    challengeCount: 0,
  },
];

interface MyTrybeProps {
  onAskAICoach?: (habitDraft: any) => void;
}

export default function MyTrybe({ onAskAICoach }: MyTrybeProps) {
  const [showCreateTrybe, setShowCreateTrybe] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [selectedView, setSelectedView] = useState<"browse" | "detail">("browse");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedChallenge, setSelectedChallenge] = useState<any>(null);
  const [showChallengeDetail, setShowChallengeDetail] = useState(false);

  if (selectedView === "detail") {
    return (
      <div className="pb-6">
        <Button
          variant="ghost"
          onClick={() => setSelectedView("browse")}
          className="mb-4"
          data-testid="button-back-to-browse"
        >
          ← Back
        </Button>

        <Tabs defaultValue="feed" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-4">
            <TabsTrigger value="feed" data-testid="tab-group-feed">
              Group Feed
            </TabsTrigger>
            <TabsTrigger value="challenge" data-testid="tab-challenge">
              Challenge
            </TabsTrigger>
            <TabsTrigger value="leaderboard" data-testid="tab-leaderboard-tab">
              Leaderboard
            </TabsTrigger>
          </TabsList>

          <TabsContent value="feed" className="space-y-4">
            <div className="bg-card border border-card-border rounded-lg p-4 mb-4">
              <Input
                placeholder="Write something to post"
                className="mb-3"
                data-testid="input-post"
              />
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" data-testid="button-media">
                  <Image className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" data-testid="button-audio">
                  <Mic className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" data-testid="button-links">
                  <Link2 className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <Input
              placeholder="Search post"
              className="mb-4"
              data-testid="input-search-post"
            />

            <GroupFeedPost
              id="1"
              author="test 114"
              date="1 month ago"
              content="test"
            />
            <GroupFeedPost
              id="2"
              author="test 114"
              date="3 weeks ago"
              content="test"
            />
          </TabsContent>

          <TabsContent value="challenge" className="space-y-4">
            <ChallengeCard
              id="1"
              title="Talk more. than Richard"
              description="Do 1 monologue Daily"
              frequency="Daily"
              challengerCount={1}
              createdAt="29-9-2025"
              author="test 114"
              onOpenLeaderboard={() => setShowLeaderboard(true)}
              onClick={() => {
                setSelectedChallenge({
                  id: "1",
                  title: "Talk more. than Richard",
                  description: "Do 1 monologue Daily",
                  category: "Mental",
                  target: 1,
                  unit: "monologue",
                  frequency: "Daily",
                });
                setShowChallengeDetail(true);
              }}
            />
            <ChallengeCard
              id="2"
              title="Give someone a compliment"
              description="Do 1 compliment Daily"
              frequency="Daily"
              challengerCount={1}
              createdAt="2-9-2025"
              author="test 114"
              onOpenLeaderboard={() => setShowLeaderboard(true)}
              onClick={() => {
                setSelectedChallenge({
                  id: "2",
                  title: "Give someone a compliment",
                  description: "Give a random compliment to someone you don't know very well",
                  category: "Mental",
                  target: 1,
                  unit: "compliment",
                  frequency: "Daily",
                });
                setShowChallengeDetail(true);
              }}
            />
          </TabsContent>

          <TabsContent value="leaderboard" className="space-y-4">
            <div className="bg-card border border-card-border rounded-lg p-4">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                Global Leaderboard - Combined Streaks
              </h3>
              <div className="space-y-3">
                {[
                  {
                    rank: 1,
                    name: "test 114",
                    totalStreak: 42,
                    challenges: [
                      { name: "Talk more. than Richard", streak: 23 },
                      { name: "Give someone a compliment", streak: 19 },
                    ],
                  },
                  {
                    rank: 2,
                    name: "Sarah_M",
                    totalStreak: 35,
                    challenges: [
                      { name: "Talk more. than Richard", streak: 18 },
                      { name: "Give someone a compliment", streak: 17 },
                    ],
                  },
                  {
                    rank: 3,
                    name: "FitJohn",
                    totalStreak: 28,
                    challenges: [
                      { name: "Talk more. than Richard", streak: 15 },
                      { name: "Give someone a compliment", streak: 13 },
                    ],
                  },
                ].map((user) => (
                  <div
                    key={user.rank}
                    className="bg-muted/50 rounded-lg p-4"
                    data-testid={`global-leaderboard-${user.rank}`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                            user.rank === 1
                              ? "bg-chart-4 text-white"
                              : user.rank === 2
                              ? "bg-chart-3 text-white"
                              : user.rank === 3
                              ? "bg-chart-2 text-white"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {user.rank}
                        </div>
                        <span className="font-semibold" data-testid={`global-entry-name-${user.rank}`}>
                          {user.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-lg text-primary" data-testid={`global-entry-total-${user.rank}`}>
                          {user.totalStreak}
                        </span>
                        <Flame className="w-5 h-5 text-chart-1" />
                      </div>
                    </div>
                    <div className="pl-11 space-y-1">
                      {user.challenges.map((challenge, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between text-sm"
                          data-testid={`challenge-streak-${user.rank}-${idx}`}
                        >
                          <span className="text-muted-foreground">
                            {challenge.name}
                          </span>
                          <span className="font-medium">
                            {challenge.streak} day streak
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <LeaderboardModal
          open={showLeaderboard}
          onClose={() => setShowLeaderboard(false)}
          title="Talk more. than Richard - Leaderboard"
          entries={[
            { rank: 1, name: "test 114", streak: 23 },
            { rank: 2, name: "Sarah_M", streak: 18 },
            { rank: 3, name: "FitJohn", streak: 15 },
            { rank: 4, name: "HealthyHanna", streak: 12 },
            { rank: 5, name: "ActiveAlex", streak: 9 },
          ]}
        />
        
        {selectedChallenge && (
          <HabitFormModal
            open={showChallengeDetail}
            onClose={() => setShowChallengeDetail(false)}
            initialData={selectedChallenge}
            onSave={() => {}}
            readOnly={true}
            onAskAICoach={(habitDraft) => {
              onAskAICoach?.(habitDraft);
              setShowChallengeDetail(false);
            }}
          />
        )}
      </div>
    );
  }

  return (
    <div className="pb-6">
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search your trybe"
          className="pl-10 rounded-full"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          data-testid="input-search-trybe"
        />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        {mockTrybes.map((trybe) => (
          <TrybeCard
            key={trybe.id}
            {...trybe}
            onClick={() => setSelectedView("detail")}
          />
        ))}
      </div>

      <div className="fixed bottom-20 right-4 flex flex-col gap-3">
        <Button
          size="icon"
          className="h-14 w-14 rounded-full shadow-lg bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))]"
          onClick={() => setShowCreateTrybe(true)}
          data-testid="button-create-trybe-floating"
        >
          <Plus className="w-6 h-6" />
        </Button>
      </div>

      <div className="bg-card border border-card-border rounded-xl p-6 space-y-3">
        <Button
          onClick={() => setShowCreateTrybe(true)}
          variant="outline"
          className="w-full gap-2 py-6"
          data-testid="button-create-trybe"
        >
          <Users className="w-5 h-5" />
          Create Your Own Trybe
        </Button>
        <Button
          variant="outline"
          className="w-full gap-2 py-6"
          data-testid="button-join-private"
        >
          <Target className="w-5 h-5" />
          Join Private Trybe
        </Button>
      </div>

      <TrybeCreationModal
        open={showCreateTrybe}
        onClose={() => setShowCreateTrybe(false)}
        onSave={(trybe) => {
          console.log("Trybe created:", trybe);
        }}
      />
    </div>
  );
}
