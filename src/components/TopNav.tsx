import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { User as UserIcon, LogOut, Heart } from "lucide-react";
import { useAppContext } from "../context/AppContext";

export function TopNav() {
  const { user, logout, setView, toggleLanguage, toggleElderlyMode, language, isElderlyMode, t } = useAppContext();

  if (!user) return null; // Should not happen if guarded by App

  const handleProfileClick = () => {
    setView('profile');
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('app')}>
          <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-orange-400 rounded-full flex items-center justify-center">
            <Heart className="w-6 h-6 text-white fill-white" />
          </div>
          <span className="text-2xl text-gray-800">{t('appName')}</span>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-10 w-10 rounded-full">
              <Avatar>
                <AvatarImage src={user.avatar} alt={user.username} />
                <AvatarFallback>{user.username[0].toUpperCase()}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem onClick={handleProfileClick}>
              <UserIcon className="mr-2 h-4 w-4" />
              <span>{t('profile')}</span>
            </DropdownMenuItem>

            <DropdownMenuItem onClick={toggleLanguage}>
              <span className="font-bold mr-2">{language === 'en' ? '中' : 'En'}</span>
              <span>{t('switchLanguage')}</span>
            </DropdownMenuItem>

            <DropdownMenuItem onClick={toggleElderlyMode}>
              <span className="font-bold mr-2">{isElderlyMode ? 'OFF' : 'ON'}</span>
              <span>{t('toggleElderly')}</span>
            </DropdownMenuItem>

            <DropdownMenuItem className="text-red-600" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              <span>{t('logout')}</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
}
