import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Send } from "lucide-react";
import { Comment, useAppContext } from "../context/AppContext";

interface CommentSectionProps {
  photoId: string;
  comments: Comment[];
}

export function CommentSection({ photoId, comments }: CommentSectionProps) {
  const { addComment, t } = useAppContext();
  const [commentText, setCommentText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    addComment(photoId, commentText);
    setCommentText("");
  };

  return (
    <div className="mt-4 pt-4 border-t border-gray-200">
      <div className="space-y-3 mb-3">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-3">
            <Avatar className="w-8 h-8">
              <AvatarImage src={comment.authorAvatar} alt={comment.author} />
              <AvatarFallback>{comment.author[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="bg-gray-100 rounded-2xl px-4 py-2">
                <p className="text-gray-800">{comment.author}</p>
                <p className="text-gray-700">{comment.content}</p>
              </div>
              <span className="text-xs text-gray-400 ml-4 mt-1">{comment.timestamp}</span>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder={t('saySomething')}
          className="flex-1 rounded-full bg-gray-100 border-0"
        />
        <Button
          type="submit"
          size="icon"
          className="rounded-full bg-gradient-to-r from-pink-400 to-orange-400 hover:from-pink-500 hover:to-orange-500"
        >
          <Send className="w-4 h-4" />
        </Button>
      </form>
    </div>
  );
}
