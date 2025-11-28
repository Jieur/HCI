import { useState } from "react";
import { ChevronDown, ChevronRight, FolderOpen, Plus, Image as ImageIcon, UploadCloud } from "lucide-react";
import { Button } from "./ui/button";
import { useAppContext } from "../context/AppContext";
import { toast } from "sonner";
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
  const { getUserAlbums, createAlbum, joinAlbum, activeAlbumId, setActiveAlbumId, addPhoto, user, t } = useAppContext();
  const [isExpanded, setIsExpanded] = useState(true);

  // Dialog states
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isJoinOpen, setIsJoinOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  // Form states
  const [newAlbumName, setNewAlbumName] = useState("");
  const [newAlbumKey, setNewAlbumKey] = useState("");
  const [joinKey, setJoinKey] = useState("");

  const userAlbums = getUserAlbums();
  const displayedAlbums = isExpanded ? userAlbums : userAlbums.slice(0, 4);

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

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    processFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files?.[0];
    processFile(file);
  };

  const processFile = (file: File | undefined) => {
    if (!file) return;

    if (!activeAlbumId) {
      toast.error("Please select an album first.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        addPhoto(activeAlbumId, {
          imageUrl: event.target.result as string,
          uploader: {
            name: user?.username || "Unknown",
            avatar: user?.avatar || ""
          }
        });
        setIsUploadOpen(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-gray-800 font-semibold">{t('albumOverview')}</h2>

        <div className="flex gap-2">
          {/* New Image Button & Dialog */}
          <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                className="rounded-full h-8 px-3 text-xs gap-1 border-dashed border-orange-300 text-orange-600 hover:bg-orange-50 hover:text-orange-700"
              >
                <ImageIcon className="w-3 h-3" />
                {t('uploadPhoto')}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t('uploadPhoto')}</DialogTitle>
                <DialogDescription>Drag and drop an image or click to select to upload to the current album.</DialogDescription>
              </DialogHeader>
              <div className="flex items-center justify-center w-full">
                <label
                  htmlFor="dropzone-file"
                  className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100"
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                >
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <UploadCloud className="w-8 h-8 mb-4 text-gray-500" />
                    <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                    <p className="text-xs text-gray-500">SVG, PNG, JPG or GIF</p>
                  </div>
                  <input id="dropzone-file" type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                </label>
              </div>
            </DialogContent>
          </Dialog>

          {/* New Album Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="bg-gradient-to-r from-pink-400 to-orange-400 hover:from-pink-500 hover:to-orange-500 text-white rounded-full h-8 px-3 text-xs">
                <Plus className="w-3 h-3 mr-1" />
                {t('createAlbum')}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onSelect={() => setTimeout(() => setIsCreateOpen(true), 100)}
              >
                {t('createAlbum')}
              </DropdownMenuItem>
              <DropdownMenuItem
                onSelect={() => setTimeout(() => setIsJoinOpen(true), 100)}
              >
                {t('joinAlbum')}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Create Album Dialog */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('createAlbum')}</DialogTitle>
            <DialogDescription>Create a shared space for your photos.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">{t('name')}</Label>
              <Input
                id="name"
                value={newAlbumName}
                onChange={(e) => setNewAlbumName(e.target.value)}
                placeholder="e.g. Summer Vacation"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="key">{t('key')} (Optional)</Label>
              <Input
                id="key"
                value={newAlbumKey}
                onChange={(e) => setNewAlbumKey(e.target.value)}
                placeholder="Leave empty for random 8-digit key"
              />
            </div>
          </div>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>{t('cancel')}</Button>
            <Button onClick={handleCreate}>{t('createAlbum')}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Join Album Dialog */}
      <Dialog open={isJoinOpen} onOpenChange={setIsJoinOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('joinAlbum')}</DialogTitle>
            <DialogDescription>Enter the access key to join an existing album.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="join-key">{t('key')}</Label>
              <Input
                id="join-key"
                value={joinKey}
                onChange={(e) => setJoinKey(e.target.value)}
                placeholder="Enter 8-digit key"
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleJoin}>{t('joinAlbum')}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="space-y-2">
        {visibleAlbums.map((album) => (
          <div
            key={album.id}
            onClick={() => setActiveAlbumId(album.id)}
            className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${activeAlbumId === album.id ? "bg-orange-50 border border-orange-100" : "hover:bg-gray-50"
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

      {
        userAlbums.length > 4 && (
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
        )
      }

      {
        userAlbums.length === 0 && (
          <div className="text-center py-4 text-gray-400 text-sm">
            No albums yet. Create or join one!
          </div>
        )
      }
    </div >
  );
}
