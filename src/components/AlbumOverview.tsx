import { useState } from "react";
import { ChevronDown, ChevronRight, FolderOpen, Plus } from "lucide-react";
import { Button } from "./ui/button";

interface Album {
  id: string;
  name: string;
  photoCount: number;
}

const mockAlbums: Album[] = [
  { id: "1", name: "相册1", photoCount: 156 },
  { id: "2", name: "相册2", photoCount: 43 },
  { id: "3", name: "相册3", photoCount: 89 },
  { id: "4", name: "相册4", photoCount: 127 },
];

export function AlbumOverview() {
  const [isExpanded, setIsExpanded] = useState(true);
  const isAdmin = true; // Mock admin status

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
      <div className="flex items-center justify-between">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 hover:opacity-70 transition-opacity"
        >
          {isExpanded ? (
            <ChevronDown className="w-5 h-5 text-gray-600" />
          ) : (
            <ChevronRight className="w-5 h-5 text-gray-600" />
          )}
          <h2 className="text-gray-800">Shared Albums</h2>
        </button>

        {isAdmin && (
          <Button className="bg-gradient-to-r from-pink-400 to-orange-400 hover:from-pink-500 hover:to-orange-500 text-white rounded-full">
            <Plus className="w-4 h-4 mr-2" />
            New Album
          </Button>
        )}
      </div>

      {isExpanded && (
        <div className="mt-4 space-y-2">
          {mockAlbums.map((album) => (
            <div
              key={album.id}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <FolderOpen className="w-5 h-5 text-orange-400" />
              <span className="text-gray-700">
                {album.name} <span className="text-gray-400">({album.photoCount} photos)</span>
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
