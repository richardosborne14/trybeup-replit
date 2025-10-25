import ConversationItem from "../ConversationItem";

export default function ConversationItemExample() {
  return (
    <div className="max-w-md mx-auto space-y-3 p-4">
      <ConversationItem
        id="1"
        title="I'm struggling with the kettle bell exercises. I can do the 30 mins but I'm having a hard time finding slots 3 times a week to do it"
        date="23 days ago"
        messageCount={5}
        onClick={(id) => console.log("Clicked conversation:", id)}
      />
      <ConversationItem
        id="2"
        title="I want to do more kettle bell exercises, they're awesome. What would you recommend?"
        date="1 month ago"
        messageCount={8}
        onClick={(id) => console.log("Clicked conversation:", id)}
      />
    </div>
  );
}
