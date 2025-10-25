import ChatMessage from "../ChatMessage";

export default function ChatMessageExample() {
  return (
    <div className="max-w-md mx-auto p-4 space-y-4">
      <ChatMessage
        type="coach"
        content="That's a brilliant insight! Having 10 minutes available every lunchtime Monday to Friday is actually a fantastic opportunity - that's 50 minutes total per week, which is more than your current target of 90 minutes (3x30 mins)."
      />
      <ChatMessage
        type="user"
        content="I'm struggling with the kettle bell exercises. I can do the 30 mins but I'm having a hard time finding slots 3 times a week to do it"
      />
    </div>
  );
}
