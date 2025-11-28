import { useState, useMemo } from "react";
import { Toaster } from "./components/ui/sonner";
import { TopNav } from "./components/TopNav";
import { AlbumOverview } from "./components/AlbumOverview";
import { PhotoFeed } from "./components/PhotoFeed";
import { FilterTabs } from "./components/FilterTabs";
import { AppContextProvider, useAppContext } from "./context/AppContext";
import { AuthPage } from "./components/AuthPage";
import { ProfilePage } from "./components/ProfilePage";

function AppContent() {
  const { user, currentView, getPhotosForFeed, getUserAlbums, t } = useAppContext();
  const [activeTab, setActiveTab] = useState("all");

  // If not logged in, show Auth Page
  if (!user || currentView === 'auth') {
    return <AuthPage />;
  }

  // If profile view
  if (currentView === 'profile') {
    return (
      <>
        <TopNav />
        <ProfilePage />
        <Toaster position="top-center" />
      </>
    );
  }

  // Main App View
  const filteredPhotos = getPhotosForFeed(activeTab as 'all' | 'saved' | 'liked');

  // Calculate counts dynamically based on all user accessible photos
  const allUserPhotos = getUserAlbums().flatMap(a => a.photos);
  const savedCount = allUserPhotos.filter(p => p.savedBy.includes(user.username)).length;
  const likedCount = allUserPhotos.filter(p => p.likedBy.includes(user.username)).length;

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
              {activeTab === "saved" && t('noSaved')}
              {activeTab === "liked" && t('noLiked')}
              {activeTab === "all" && t('noPhotos')}
            </div>
            <p className="text-gray-500 text-sm">
              {activeTab === "saved" && t('clickBookmark')}
              {activeTab === "liked" && t('clickHeart')}
              {activeTab === "all" && t('uploadOrJoin')}
            </p>
          </div>
        )}
      </main>

      <Toaster position="top-center" />
    </div>
  );
}

export default function App() {
  return (
    <AppContextProvider>
      <AppContent />
    </AppContextProvider>
  );
}
