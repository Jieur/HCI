import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { LayoutGrid, Bookmark, ThumbsUp } from "lucide-react";
import { useAppContext } from "../context/AppContext";

interface FilterTabsProps {
  activeTab: string;
  onTabChange: (value: string) => void;
  savedCount: number;
  likedCount: number;
}

export function FilterTabs({ activeTab, onTabChange, savedCount, likedCount }: FilterTabsProps) {
  const { t } = useAppContext();
  return (
    <Tabs value={activeTab} onValueChange={onTabChange} className="mb-6">
      <TabsList className="bg-white border border-gray-200 p-1 h-auto">
        <TabsTrigger
          value="all"
          className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-orange-400 data-[state=active]:text-white rounded-lg px-4 py-2"
        >
          <LayoutGrid className="w-4 h-4" />
          {t('allPhotos')}
        </TabsTrigger>
        <TabsTrigger
          value="saved"
          className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-orange-400 data-[state=active]:text-white rounded-lg px-4 py-2"
        >
          <Bookmark className="w-4 h-4" />
          {t('saved')}
          {savedCount > 0 && (
            <span className="ml-1 px-2 py-0.5 text-xs bg-pink-100 text-pink-600 rounded-full data-[state=active]:bg-white/20 data-[state=active]:text-white">
              {savedCount}
            </span>
          )}
        </TabsTrigger>
        <TabsTrigger
          value="liked"
          className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-orange-400 data-[state=active]:text-white rounded-lg px-4 py-2"
        >
          <ThumbsUp className="w-4 h-4" />
          {t('liked')}
          {likedCount > 0 && (
            <span className="ml-1 px-2 py-0.5 text-xs bg-blue-100 text-blue-600 rounded-full data-[state=active]:bg-white/20 data-[state=active]:text-white">
              {likedCount}
            </span>
          )}
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
