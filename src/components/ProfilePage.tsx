import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { ArrowLeft, Edit2, Trash2, LogOut } from "lucide-react";

export function ProfilePage() {
  const { user, albums, setView, updateAlbum, deleteAlbum, leaveAlbum } = useAppContext();
  const [editingAlbum, setEditingAlbum] = useState<{id: string, name: string, key: string} | null>(null);

  if (!user) return null;

  const createdAlbums = albums.filter(a => a.creator === user.username);
  const joinedAlbums = albums.filter(a => a.members.includes(user.username) && a.creator !== user.username);

  const handleUpdateAlbum = () => {
    if (editingAlbum) {
      updateAlbum(editingAlbum.id, editingAlbum.name, editingAlbum.key);
      setEditingAlbum(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <Button 
          variant="ghost" 
          className="mb-6 gap-2"
          onClick={() => setView('app')}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Feed
        </Button>

        <div className="flex items-center gap-6 mb-10">
          <Avatar className="w-24 h-24 border-4 border-white shadow-lg">
            <AvatarImage src={user.avatar} alt={user.username} />
            <AvatarFallback>{user.username[0]}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{user.username}</h1>
            <p className="text-gray-500">{user.email}</p>
          </div>
        </div>

        <Tabs defaultValue="created" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 h-auto p-1">
            <TabsTrigger value="created" className="py-2">Created Albums ({createdAlbums.length})</TabsTrigger>
            <TabsTrigger value="joined" className="py-2">Joined Albums ({joinedAlbums.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="created" className="space-y-4">
            {createdAlbums.map(album => (
              <Card key={album.id}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-xl font-medium">
                    {album.name}
                  </CardTitle>
                  <div className="flex gap-2">
                    <Dialog open={editingAlbum?.id === album.id} onOpenChange={(open) => !open && setEditingAlbum(null)}>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="icon" onClick={() => setEditingAlbum({id: album.id, name: album.name, key: album.key})}>
                          <Edit2 className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Edit Album</DialogTitle>
                          <DialogDescription>Make changes to your album here.</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                          <div className="grid gap-2">
                            <Label htmlFor="name">Name</Label>
                            <Input 
                              id="name" 
                              value={editingAlbum?.name || ''} 
                              onChange={(e) => setEditingAlbum(prev => prev ? {...prev, name: e.target.value} : null)} 
                            />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="key">Key</Label>
                            <Input 
                              id="key" 
                              value={editingAlbum?.key || ''} 
                              onChange={(e) => setEditingAlbum(prev => prev ? {...prev, key: e.target.value} : null)} 
                            />
                          </div>
                        </div>
                        <DialogFooter>
                          <Button onClick={handleUpdateAlbum}>Save changes</Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>

                    <Button variant="destructive" size="icon" onClick={() => deleteAlbum(album.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-gray-500">
                    Key: <span className="font-mono bg-gray-100 px-2 py-1 rounded">{album.key}</span>
                  </div>
                  <div className="text-sm text-gray-500 mt-1">
                    {album.photos.length} photos • {album.members.length} members
                  </div>
                </CardContent>
              </Card>
            ))}
            {createdAlbums.length === 0 && (
              <div className="text-center py-10 text-gray-500">You haven't created any albums yet.</div>
            )}
          </TabsContent>

          <TabsContent value="joined" className="space-y-4">
            {joinedAlbums.map(album => (
              <Card key={album.id}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-xl font-medium">
                    {album.name}
                  </CardTitle>
                  <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50" onClick={() => leaveAlbum(album.id)}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Leave Group
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-gray-500">
                    Key: <span className="font-mono bg-gray-100 px-2 py-1 rounded">{album.key}</span>
                  </div>
                  <div className="text-sm text-gray-500 mt-1">
                    Created by {album.creator} • {album.photos.length} photos
                  </div>
                </CardContent>
              </Card>
            ))}
            {joinedAlbums.length === 0 && (
              <div className="text-center py-10 text-gray-500">You haven't joined any albums yet.</div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
