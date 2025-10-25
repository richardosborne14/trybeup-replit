import GroupFeedPost from "../GroupFeedPost";

export default function GroupFeedPostExample() {
  return (
    <div className="max-w-md mx-auto space-y-4 p-4">
      <GroupFeedPost
        id="1"
        author="test 114"
        date="1 month ago"
        content="test"
        likes={0}
        comments={0}
        onLike={() => console.log("Liked")}
        onComment={() => console.log("Comment")}
        onShare={() => console.log("Share")}
      />
      <GroupFeedPost
        id="2"
        author="test 114"
        date="2 weeks ago"
        content="One line plus photo"
        likes={3}
        comments={1}
        onLike={() => console.log("Liked")}
        onComment={() => console.log("Comment")}
        onShare={() => console.log("Share")}
      />
    </div>
  );
}
