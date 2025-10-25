import TrybeCard from "../TrybeCard";

export default function TrybeCardExample() {
  return (
    <div className="max-w-md mx-auto grid grid-cols-2 gap-4 p-4">
      <TrybeCard
        id="1"
        name="Super friends Trybe by Richard"
        description="Place to work on yourself and get support from friends"
        memberCount={0}
        commentCount={0}
        challengeCount={0}
        onClick={(id) => console.log("Clicked trybe:", id)}
      />
      <TrybeCard
        id="2"
        name="Feel good about yourself"
        description="Habits to improve your self-esteem and confidence"
        memberCount={0}
        commentCount={0}
        challengeCount={0}
        onClick={(id) => console.log("Clicked trybe:", id)}
      />
    </div>
  );
}
