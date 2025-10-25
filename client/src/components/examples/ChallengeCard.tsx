import ChallengeCard from "../ChallengeCard";

export default function ChallengeCardExample() {
  return (
    <div className="max-w-md mx-auto space-y-4 p-4">
      <ChallengeCard
        id="1"
        title="Talk more. than Richard"
        description="Do 1 monologue Daily"
        frequency="Daily"
        challengerCount={1}
        createdAt="29-9-2025"
        author="test 114"
        onOpenLeaderboard={() => console.log("Open leaderboard")}
      />
      <ChallengeCard
        id="2"
        title="Give someone a compliment"
        description="Do 1 compliment Daily"
        frequency="Daily"
        challengerCount={1}
        createdAt="2-9-2025"
        author="test 114"
        onOpenLeaderboard={() => console.log("Open leaderboard")}
      />
    </div>
  );
}
