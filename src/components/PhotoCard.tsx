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
import { Photo, useAppContext } from "../context/AppContext";

interface PhotoCardProps {
  photo: Photo;
}

export function PhotoCard({ photo }: PhotoCardProps) {
  const { user, toggleLike, toggleSave, t } = useAppContext();
  const [showComments, setShowComments] = useState(false);

  if (!user) return null;

  const isLiked = photo.likedBy.includes(user.username);
  const isSaved = photo.savedBy.includes(user.username);
  const likeCount = photo.likedBy.length;

  const handleLike = () => {
    toggleLike(photo.id);
  };

  const handleSave = () => {
    toggleSave(photo.id);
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
                  {photo.likedBy.slice(0, 5).map((name, index) => (
                    <p key={index} className="text-sm text-gray-700">{name}</p>
                  ))}
                  {photo.likedBy.length > 5 && (
                    <p className="text-sm text-gray-400">
                      {t('andMore').replace('{count}', (photo.likedBy.length - 5).toString())}
                    </p>
                  )}
                </div>
              </HoverCardContent>
            )}
          </HoverCard>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleSave}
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
