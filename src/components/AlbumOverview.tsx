import { useState } from "react";
import { ChevronDown, ChevronRight, FolderOpen, Plus } from "lucide-react";
import { Button } from "./ui/button";
import { useAppContext } from "../context/AppContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export function AlbumOverview() {
  const { getUserAlbums, createAlbum, joinAlbum, activeAlbumId, setActiveAlbumId } = useAppContext();
  const [isExpanded, setIsExpanded] = useState(true);
  
  // Dialog states
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isJoinOpen, setIsJoinOpen] = useState(false);
  
  // Form states
  const [newAlbumName, setNewAlbumName] = useState("");
  const [newAlbumKey, setNewAlbumKey] = useState("");
  const [joinKey, setJoinKey] = useState("");

  const userAlbums = getUserAlbums();
  const displayedAlbums = isExpanded ? userAlbums : userAlbums.slice(0, 4); // Logic slightly adjusted: expand toggles list visibility, but requirement says "default show 4, exceed dropdown". 
  // Let's adjust to: Always show list, but limit to 4 if not "expanded" (meaning "show more").
  // Actually, the existing code used isExpanded to toggle the whole list. 
  // Requirement: "Default show 4, exceed then dropdown to see more".
  // Let's interpret "isExpanded" as "Show All".
  
  const visibleAlbums = isExpanded ? userAlbums : userAlbums.slice(0, 4);

  const handleCreate = () => {
    if (!newAlbumName) return;
    createAlbum(newAlbumName, newAlbumKey || undefined);
    setIsCreateOpen(false);
    setNewAlbumName("");
    setNewAlbumKey("");
  };

  const handleJoin = () => {
    if (!joinKey) return;
    joinAlbum(joinKey);
    setIsJoinOpen(false);
    setJoinKey("");
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-gray-800 font-semibold">My Albums</h2>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button className="bg-gradient-to-r from-pink-400 to-orange-400 hover:from-pink-500 hover:to-orange-500 text-white rounded-full h-8 px-3 text-xs">
              <Plus className="w-3 h-3 mr-1" />
              New Album
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => setIsCreateOpen(true)}>
              Create a New Album
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setIsJoinOpen(true)}>
              Join a New Album
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Create Album Dialog */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Album</DialogTitle>
            <DialogDescription>Create a shared space for your photos.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Album Name</Label>
              <Input 
                id="name" 
                value={newAlbumName} 
                onChange={(e) => setNewAlbumName(e.target.value)}
                placeholder="e.g. Summer Vacation"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="key">Access Key (Optional)</Label>
              <Input 
                id="key" 
                value={newAlbumKey} 
                onChange={(e) => setNewAlbumKey(e.target.value)}
                placeholder="Leave empty for random 8-digit key"
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleCreate}>Create Album</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Join Album Dialog */}
      <Dialog open={isJoinOpen} onOpenChange={setIsJoinOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Join Album</DialogTitle>
            <DialogDescription>Enter the access key to join an existing album.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="join-key">Access Key</Label>
              <Input 
                id="join-key" 
                value={joinKey} 
                onChange={(e) => setJoinKey(e.target.value)}
                placeholder="Enter 8-digit key"
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleJoin}>Join Album</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="space-y-2">
        {visibleAlbums.map((album) => (
          <div
            key={album.id}
            onClick={() => setActiveAlbumId(album.id)}
            className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
              activeAlbumId === album.id ? "bg-orange-50 border border-orange-100" : "hover:bg-gray-50"
            }`}
          >
            <FolderOpen className={`w-5 h-5 ${activeAlbumId === album.id ? "text-orange-500" : "text-gray-400"}`} />
            <span className={`flex-1 ${activeAlbumId === album.id ? "text-orange-700 font-medium" : "text-gray-700"}`}>
              {album.name}
            </span>
            <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
              {album.photos.length}
            </span>
          </div>
        ))}
      </div>

      {userAlbums.length > 4 && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 mt-3 mx-auto"
        >
          {isExpanded ? (
            <>
              <ChevronDown className="w-4 h-4" /> Show Less
            </>
          ) : (
            <>
              <ChevronRight className="w-4 h-4" /> Show More ({userAlbums.length - 4})
            </>
          )}
        </button>
      )}
      
      {userAlbums.length === 0 && (
        <div className="text-center py-4 text-gray-400 text-sm">
          No albums yet. Create or join one!
        </div>
      )}
    </div>
  );
}
