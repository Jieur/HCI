import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { ThumbsUp, Bookmark, MessageCircle } from "lucide-react";
import { CommentSection } from "./CommentSection";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "./ui/hover-card";

interface Comment {
  id: string;
  author: string;
  authorAvatar: string;
  content: string;
  timestamp: string;
}

export interface PhotoData {
  id: string;
  imageUrl: string;
  uploader: {
    name: string;
    avatar: string;
  };
  timestamp: string;
  likes: string[];
  saved: boolean;
  comments: Comment[];
}

interface PhotoCardProps {
  photo: PhotoData;
}

export function PhotoCard({ photo }: PhotoCardProps) {
  const [isLiked, setIsLiked] = useState(photo.likes.includes("You"));
  const [isSaved, setIsSaved] = useState(photo.saved);
  const [showComments, setShowComments] = useState(false);
  const [likeCount, setLikeCount] = useState(photo.likes.length);

  const handleLike = () => {
    if (isLiked) {
      setLikeCount(likeCount - 1);
    } else {
      setLikeCount(likeCount + 1);
    }
    setIsLiked(!isLiked);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <ImageWithFallback
        src={photo.imageUrl}
        alt="Photo"
        className="w-full aspect-square object-cover"
      />

      <div className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="w-9 h-9">
            <AvatarImage src={photo.uploader.avatar} alt={photo.uploader.name} />
            <AvatarFallback>{photo.uploader.name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="text-gray-800">{photo.uploader.name}</p>
            <p className="text-sm text-gray-400">{photo.timestamp}</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <HoverCard openDelay={200}>
            <HoverCardTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLike}
                className={`gap-2 ${isLiked ? "text-blue-600" : "text-gray-600"} hover:text-blue-600`}
              >
                <ThumbsUp className={`w-5 h-5 ${isLiked ? "fill-blue-600" : ""}`} />
                <span>{likeCount}</span>
              </Button>
            </HoverCardTrigger>
            {likeCount > 0 && (
              <HoverCardContent className="w-auto p-3">
                <div className="space-y-1">
                  {photo.likes.slice(0, 5).map((name, index) => (
                    <p key={index} className="text-sm text-gray-700">{name}</p>
                  ))}
                  {photo.likes.length > 5 && (
                    <p className="text-sm text-gray-400">
                      and {photo.likes.length - 5} more
                    </p>
                  )}
                </div>
              </HoverCardContent>
            )}
          </HoverCard>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsSaved(!isSaved)}
            className={`gap-2 ${isSaved ? "text-pink-600" : "text-gray-600"} hover:text-pink-600`}
          >
            <Bookmark className={`w-5 h-5 ${isSaved ? "fill-pink-600" : ""}`} />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowComments(!showComments)}
            className="gap-2 text-gray-600 hover:text-orange-600"
          >
            <MessageCircle className="w-5 h-5" />
            <span>{photo.comments.length}</span>
          </Button>
        </div>

        {showComments && (
          <CommentSection photoId={photo.id} comments={photo.comments} />
        )}
      </div>
    </div>
  );
}
