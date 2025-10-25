import { useState } from "react";
import { ThumbsUp, ThumbsDown, Flame, Heart, Lightbulb, Laugh, Frown, Dumbbell, Hand, MessageSquare, Share2, Send } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const emojiOptions = [
  { icon: ThumbsUp, label: "thumbs up", key: "thumbsUp" },
  { icon: ThumbsDown, label: "thumbs down", key: "thumbsDown" },
  { icon: Flame, label: "fire", key: "fire" },
  { icon: Heart, label: "heart", key: "heart" },
  { icon: Lightbulb, label: "lightbulb", key: "lightbulb" },
  { icon: Laugh, label: "laughing", key: "laugh" },
  { icon: Frown, label: "sad", key: "sad" },
  { icon: Dumbbell, label: "strong arm", key: "strong" },
  { icon: Hand, label: "praying", key: "pray" },
];

interface Comment {
  id: string;
  author: string;
  content: string;
  timestamp: string;
}

interface GroupFeedPostProps {
  id: string;
  author: string;
  date: string;
  content: string;
  likes?: number;
  comments?: number;
}

export default function GroupFeedPost({
  id,
  author,
  date,
  content,
  likes = 0,
  comments = 0,
}: GroupFeedPostProps) {
  const [selectedReaction, setSelectedReaction] = useState<string | null>(null);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [commentList, setCommentList] = useState<Comment[]>([]);

  const handleReaction = (key: string) => {
    setSelectedReaction(selectedReaction === key ? null : key);
  };

  const handleAddComment = () => {
    if (commentText.trim()) {
      const newComment: Comment = {
        id: Date.now().toString(),
        author: "Current User",
        content: commentText,
        timestamp: "Just now",
      };
      setCommentList([...commentList, newComment]);
      setCommentText("");
    }
  };

  return (
    <div className="bg-card border border-card-border rounded-lg p-4" data-testid={`post-${id}`}>
      <div className="flex items-center gap-3 mb-3">
        <Avatar className="w-10 h-10">
          <AvatarFallback>{author.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <p className="font-medium text-sm" data-testid="post-author">{author}</p>
          <p className="text-xs text-muted-foreground" data-testid="post-date">{date}</p>
        </div>
      </div>

      <p className="text-sm mb-4" data-testid="post-content">{content}</p>

      {selectedReaction && (
        <div className="mb-3 flex items-center gap-2">
          {emojiOptions.map((emoji) => {
            if (emoji.key === selectedReaction) {
              const Icon = emoji.icon;
              return (
                <div
                  key={emoji.key}
                  className="inline-flex items-center gap-1 bg-primary/10 rounded-full px-3 py-1"
                >
                  <Icon className="w-4 h-4 text-primary" />
                  <span className="text-xs">1</span>
                </div>
              );
            }
            return null;
          })}
        </div>
      )}

      <div className="flex items-center gap-2 pt-3 border-t border-border">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="flex-1 gap-2"
              data-testid="button-like"
            >
              <ThumbsUp className="w-4 h-4" />
              {likes > 0 && <span className="text-xs">{likes}</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-2" data-testid="emoji-picker">
            <div className="flex gap-1">
              {emojiOptions.map((emoji) => {
                const Icon = emoji.icon;
                return (
                  <Button
                    key={emoji.key}
                    variant="ghost"
                    size="icon"
                    className="h-10 w-10"
                    onClick={() => handleReaction(emoji.key)}
                    data-testid={`emoji-${emoji.key}`}
                  >
                    <Icon className="w-5 h-5" />
                  </Button>
                );
              })}
            </div>
          </PopoverContent>
        </Popover>
        <Button
          variant="ghost"
          size="sm"
          className="flex-1 gap-2"
          onClick={() => setShowComments(!showComments)}
          data-testid="button-comment"
        >
          <MessageSquare className="w-4 h-4" />
          {(comments + commentList.length) > 0 && (
            <span className="text-xs">{comments + commentList.length}</span>
          )}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="flex-1 gap-2"
          data-testid="button-share"
        >
          <Share2 className="w-4 h-4" />
        </Button>
      </div>

      {showComments && (
        <div className="mt-4 pt-4 border-t border-border space-y-3">
          {commentList.map((comment) => (
            <div key={comment.id} className="flex gap-2" data-testid={`comment-${comment.id}`}>
              <Avatar className="w-8 h-8 flex-shrink-0">
                <AvatarFallback>{comment.author.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 bg-muted rounded-lg p-3">
                <p className="text-sm font-medium mb-1">{comment.author}</p>
                <p className="text-sm">{comment.content}</p>
                <p className="text-xs text-muted-foreground mt-1">{comment.timestamp}</p>
              </div>
            </div>
          ))}

          <div className="flex gap-2">
            <Input
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  handleAddComment();
                }
              }}
              data-testid="input-comment"
            />
            <Button
              size="icon"
              onClick={handleAddComment}
              disabled={!commentText.trim()}
              data-testid="button-send-comment"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
