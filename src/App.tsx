import { useState, useMemo } from "react";
import { Toaster } from "./components/ui/sonner";
import { TopNav } from "./components/TopNav";
import { AlbumOverview } from "./components/AlbumOverview";
import { PhotoFeed } from "./components/PhotoFeed";
import { FilterTabs } from "./components/FilterTabs";
import { PhotoData } from "./components/PhotoCard";

const mockPhotos: PhotoData[] = [
  {
    id: "1",
    imageUrl: "https://images.unsplash.com/photo-1621112904887-419379ce6824?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBnYXRoZXJpbmd8ZW58MXx8fHwxNzYzMTEwODA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    uploader: {
      name: "Emma Johnson",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emma",
    },
    timestamp: "2 hours ago",
    likes: ["Sarah", "Michael", "David", "Lisa"],
    saved: false,
    comments: [
      {
        id: "1",
        author: "Sarah",
        authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
        content: "What a beautiful moment! 🥰",
        timestamp: "1 hour ago",
      },
    ],
  },
  {
    id: "2",
    imageUrl: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMGNlbGVicmF0aW9ufGVufDF8fHx8MTc2MzA0MDk2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    uploader: {
      name: "Michael Chen",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=michael",
    },
    timestamp: "5 hours ago",
    likes: ["Emma", "You", "David", "Lisa", "Sarah", "Tom", "Amy"],
    saved: true,
    comments: [
      {
        id: "1",
        author: "Lisa",
        authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=lisa",
        content: "Happy birthday! 🎉",
        timestamp: "4 hours ago",
      },
      {
        id: "2",
        author: "David",
        authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=david",
        content: "Hope you had an amazing day!",
        timestamp: "3 hours ago",
      },
    ],
  },
  {
    id: "3",
    imageUrl: "https://images.unsplash.com/photo-1647962431451-d0fdaf1cf21c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMHN1bnNldHxlbnwxfHx8fDE3NjMxMTA4MDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    uploader: {
      name: "Sarah Williams",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
    },
    timestamp: "1 day ago",
    likes: ["Emma", "Michael", "You"],
    saved: false,
    comments: [],
  },
  {
    id: "4",
    imageUrl: "https://images.unsplash.com/photo-1682496039948-ab599c31a8e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZGlubmVyfGVufDF8fHx8MTc2MzA3NzkwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    uploader: {
      name: "David Martinez",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=david",
    },
    timestamp: "1 day ago",
    likes: ["Emma", "Sarah", "Michael", "Lisa", "Tom"],
    saved: true,
    comments: [
      {
        id: "1",
        author: "Emma",
        authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emma",
        content: "This looks delicious! Recipe please? 😋",
        timestamp: "1 day ago",
      },
    ],
  },
  {
    id: "5",
    imageUrl: "https://images.unsplash.com/photo-1528543606781-2f6e6857f318?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzYzMDIyMTkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    uploader: {
      name: "Lisa Anderson",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=lisa",
    },
    timestamp: "2 days ago",
    likes: ["Michael", "David", "Sarah"],
    saved: false,
    comments: [],
  },
  {
    id: "6",
    imageUrl: "https://images.unsplash.com/photo-1662890592067-572513393441?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJrJTIwb3V0ZG9vcnxlbnwxfHx8fDE3NjMwMTU1NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    uploader: {
      name: "Tom Roberts",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=tom",
    },
    timestamp: "3 days ago",
    likes: ["Emma", "You", "Lisa"],
    saved: false,
    comments: [
      {
        id: "1",
        author: "Sarah",
        authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
        content: "Perfect day for a picnic! ☀️",
        timestamp: "2 days ago",
      },
    ],
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("all");

  // Calculate counts for saved and liked photos
  const savedCount = useMemo(() => {
    return mockPhotos.filter(photo => photo.saved).length;
  }, []);

  const likedCount = useMemo(() => {
    return mockPhotos.filter(photo => photo.likes.includes("You")).length;
  }, []);

  // Filter photos based on active tab
  const filteredPhotos = useMemo(() => {
    switch (activeTab) {
      case "saved":
        return mockPhotos.filter(photo => photo.saved);
      case "liked":
        return mockPhotos.filter(photo => photo.likes.includes("You"));
      default:
        return mockPhotos;
    }
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <TopNav />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <AlbumOverview />
        
        <FilterTabs 
          activeTab={activeTab}
          onTabChange={setActiveTab}
          savedCount={savedCount}
          likedCount={likedCount}
        />

        {filteredPhotos.length > 0 ? (
          <PhotoFeed photos={filteredPhotos} />
        ) : (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-2">
              {activeTab === "saved" && "还没有收藏的照片"}
              {activeTab === "liked" && "还没有点赞的照片"}
            </div>
            <p className="text-gray-500 text-sm">
              {activeTab === "saved" && "在照片上点击书签图标来收藏照片"}
              {activeTab === "liked" && "在照片上点击点赞图标来点赞照片"}
            </p>
          </div>
        )}
      </main>
      
      <Toaster position="top-center" />
    </div>
  );
}
