import HabitCard from "../HabitCard";

export default function HabitCardExample() {
  return (
    <div className="max-w-md mx-auto space-y-4 p-4">
      <HabitCard
        id="1"
        title="Post something you like about yourself once a day"
        description="Say something different every day"
        category="Mental"
        streak={0}
        target={1}
        unit="compliment"
        frequency="Daily"
        onAddProgress={(id) => console.log("Add progress for habit:", id)}
        onClick={(id) => console.log("Clicked habit:", id)}
      />
      <HabitCard
        id="2"
        title="Do more kettle bell exercises"
        description="Watch the following YT vid and do a 30 min"
        category="Physical"
        streak={0}
        target={3}
        unit="workouts"
        frequency="Weekly"
        onAddProgress={(id) => console.log("Add progress for habit:", id)}
        onClick={(id) => console.log("Clicked habit:", id)}
      />
    </div>
  );
}
