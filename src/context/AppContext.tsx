import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { toast } from 'sonner';
import { translations, Language, TranslationKey } from '../constants/translations';

// --- Types ---

export interface Comment {
  id: string;
  author: string; // username
  authorAvatar: string;
  content: string;
  timestamp: string;
}

export interface Photo {
  id: string;
  imageUrl: string;
  uploader: {
    name: string;
    avatar: string;
  };
  timestamp: string;
  // We store IDs of users who liked/saved
  likedBy: string[]; // usernames
  savedBy: string[]; // usernames
  comments: Comment[];
  albumId: string; // Belongs to which album
}

export interface Album {
  id: string;
  name: string;
  key: string; // 8-digit key
  creator: string; // username
  members: string[]; // usernames of members (including creator)
  photos: Photo[];
}

export interface User {
  username: string;
  email: string;
  password: string; // In a real app, this would be hashed
  avatar: string;
}

type ViewState = 'auth' | 'app' | 'profile';

interface AppContextType {
  // State
  user: User | null;
  currentView: ViewState;
  // Settings
  language: Language;
  isElderlyMode: boolean;
  albums: Album[];
  activeAlbumId: string | null; // For the 'app' view, which album is selected. null means 'all' or none? Actually requirement says "Click All Photos: Show selected group". So we need a selected group.

  // Actions
  login: (usernameOrEmail: string, password: string) => boolean;
  register: (username: string, email: string, password: string) => boolean;
  logout: () => void;
  setView: (view: ViewState) => void;

  // Settings Actions
  toggleLanguage: () => void;
  toggleElderlyMode: () => void;
  t: (key: TranslationKey) => string;

  // Album Actions
  createAlbum: (name: string, key?: string) => void;
  joinAlbum: (key: string) => void;
  leaveAlbum: (albumId: string) => void;
  deleteAlbum: (albumId: string) => void;
  updateAlbum: (albumId: string, name: string, key: string) => void;
  setActiveAlbumId: (id: string) => void;

  // Photo Actions
  addPhoto: (albumId: string, photo: Omit<Photo, 'id' | 'timestamp' | 'likedBy' | 'savedBy' | 'comments' | 'albumId'>) => void;
  toggleLike: (photoId: string) => void;
  toggleSave: (photoId: string) => void;
  addComment: (photoId: string, content: string) => void;

  // Helpers
  getUserAlbums: () => Album[]; // Albums user is part of
  getPhotosForFeed: (filter: 'all' | 'saved' | 'liked') => Photo[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// --- Mock Data ---

const MOCK_USER: User = {
  username: "currentuser",
  email: "user@example.com",
  password: "password",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=currentuser"
};

const INITIAL_ALBUMS: Album[] = [
  {
    id: "1",
    name: "Family Gathering",
    key: "12345678",
    creator: "currentuser",
    members: ["currentuser", "Emma", "Michael"],
    photos: [
      {
        id: "p1",
        imageUrl: "https://images.unsplash.com/photo-1621112904887-419379ce6824?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBnYXRoZXJpbmd8ZW58MXx8fHwxNzYzMTEwODA4fDA&ixlib=rb-4.1.0&q=80&w=1080",
        uploader: { name: "Emma", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emma" },
        timestamp: "2 hours ago",
        likedBy: ["currentuser", "Michael"],
        savedBy: [],
        comments: [],
        albumId: "1"
      }
    ]
  },
  {
    id: "2",
    name: "Summer Trip",
    key: "87654321",
    creator: "Michael",
    members: ["currentuser", "Michael"],
    photos: [
      {
        id: "p2",
        imageUrl: "https://images.unsplash.com/photo-1528543606781-2f6e6857f318?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzYzMDIyMTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
        uploader: { name: "Michael", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=michael" },
        timestamp: "2 days ago",
        likedBy: ["Michael"],
        savedBy: ["currentuser"],
        comments: [],
        albumId: "2"
      }
    ]
  }
];

// --- Provider ---

export function AppContextProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([MOCK_USER]); // Simulating DB of users
  const [currentView, setCurrentView] = useState<ViewState>('auth');
  const [albums, setAlbums] = useState<Album[]>(INITIAL_ALBUMS);
  const [activeAlbumId, setActiveAlbumId] = useState<string | null>(null);

  // Settings State
  const [language, setLanguage] = useState<Language>('zh'); // Default to Chinese as requested by user context (Chinese user path)
  const [isElderlyMode, setIsElderlyMode] = useState<boolean>(false);

  // Load settings from localStorage
  useEffect(() => {
    const savedLang = localStorage.getItem('app_language') as Language;
    if (savedLang) setLanguage(savedLang);

    const savedMode = localStorage.getItem('app_elderly_mode');
    if (savedMode === 'true') setIsElderlyMode(true);
  }, []);

  // Apply Elderly Mode class
  useEffect(() => {
    if (isElderlyMode) {
      document.documentElement.classList.add('elderly-mode');
    } else {
      document.documentElement.classList.remove('elderly-mode');
    }
    localStorage.setItem('app_elderly_mode', String(isElderlyMode));
  }, [isElderlyMode]);

  // Save Language
  useEffect(() => {
    localStorage.setItem('app_language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'zh' : 'en');
  };

  const toggleElderlyMode = () => {
    setIsElderlyMode(prev => !prev);
  };

  const t = (key: TranslationKey): string => {
    return translations[language][key] || key;
  };

  // Set initial active album if user logs in and has albums
  useEffect(() => {
    if (user && !activeAlbumId) {
      const userAlbums = albums.filter(a => a.members.includes(user.username));
      if (userAlbums.length > 0) {
        setActiveAlbumId(userAlbums[0].id);
      }
    }
  }, [user, albums, activeAlbumId]);

  const login = (uOrE: string, pass: string) => {
    const found = users.find(u => (u.username === uOrE || u.email === uOrE) && u.password === pass);
    if (found) {
      setUser(found);
      setCurrentView('app');
      toast.success(`Welcome back, ${found.username}!`);
      return true;
    }
    toast.error("Invalid credentials");
    return false;
  };

  const register = (username: string, email: string, pass: string) => {
    if (users.some(u => u.username === username)) {
      toast.error("Username already exists");
      return false;
    }
    const newUser: User = {
      username,
      email,
      password: pass,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`
    };
    setUsers([...users, newUser]);
    setUser(newUser);
    setCurrentView('app');
    toast.success("Account created successfully!");
    return true;
  };

  const logout = () => {
    setUser(null);
    setCurrentView('auth');
    setActiveAlbumId(null);
    toast.success("Logged out");
  };

  const setView = (v: ViewState) => setCurrentView(v);

  const createAlbum = (name: string, key?: string) => {
    if (!user) return;
    const newKey = key || Math.random().toString().slice(2, 10);
    // Check if key exists
    if (albums.some(a => a.key === newKey)) {
      toast.error("Album key already exists. Please choose another.");
      return;
    }

    const newAlbum: Album = {
      id: Date.now().toString(),
      name,
      key: newKey,
      creator: user.username,
      members: [user.username],
      photos: []
    };
    setAlbums([...albums, newAlbum]);
    setActiveAlbumId(newAlbum.id);
    toast.success("Album created!");
  };

  const joinAlbum = (key: string) => {
    if (!user) return;
    const album = albums.find(a => a.key === key);
    if (!album) {
      toast.error("Album not found");
      return;
    }
    if (album.members.includes(user.username)) {
      toast.info("You are already a member of this album");
      return;
    }

    const updatedAlbums = albums.map(a => {
      if (a.id === album.id) {
        return { ...a, members: [...a.members, user.username] };
      }
      return a;
    });
    setAlbums(updatedAlbums);
    setActiveAlbumId(album.id);
    toast.success(`Joined album: ${album.name}`);
  };

  const leaveAlbum = (albumId: string) => {
    if (!user) return;
    setAlbums(albums.map(a => {
      if (a.id === albumId) {
        return { ...a, members: a.members.filter(m => m !== user.username) };
      }
      return a;
    }));
    toast.success("Left album");
    // If active album was this one, switch to another
    if (activeAlbumId === albumId) {
      setActiveAlbumId(null);
    }
  };

  const deleteAlbum = (albumId: string) => {
    setAlbums(albums.filter(a => a.id !== albumId));
    toast.success("Album deleted");
    if (activeAlbumId === albumId) setActiveAlbumId(null);
  };

  const updateAlbum = (albumId: string, name: string, key: string) => {
    setAlbums(albums.map(a => {
      if (a.id === albumId) return { ...a, name, key };
      return a;
    }));
    toast.success("Album updated");
  };

  const addPhoto = (albumId: string, photoData: Omit<Photo, 'id' | 'timestamp' | 'likedBy' | 'savedBy' | 'comments' | 'albumId'>) => {
    if (!user) return;

    const newPhoto: Photo = {
      id: Date.now().toString(),
      ...photoData,
      timestamp: "Just now",
      likedBy: [],
      savedBy: [],
      comments: [],
      albumId
    };

    setAlbums(albums.map(album => {
      if (album.id === albumId) {
        return { ...album, photos: [newPhoto, ...album.photos] };
      }
      return album;
    }));
    toast.success("Photo uploaded successfully!");
  };

  const toggleLike = (photoId: string) => {
    if (!user) return;
    setAlbums(albums.map(album => ({
      ...album,
      photos: album.photos.map(photo => {
        if (photo.id === photoId) {
          const isLiked = photo.likedBy.includes(user.username);
          return {
            ...photo,
            likedBy: isLiked
              ? photo.likedBy.filter(u => u !== user.username)
              : [...photo.likedBy, user.username]
          };
        }
        return photo;
      })
    })));
  };

  const toggleSave = (photoId: string) => {
    if (!user) return;
    setAlbums(albums.map(album => ({
      ...album,
      photos: album.photos.map(photo => {
        if (photo.id === photoId) {
          const isSaved = photo.savedBy.includes(user.username);
          return {
            ...photo,
            savedBy: isSaved
              ? photo.savedBy.filter(u => u !== user.username)
              : [...photo.savedBy, user.username]
          };
        }
        return photo;
      })
    })));
  };

  const addComment = (photoId: string, content: string) => {
    if (!user) return;
    setAlbums(albums.map(album => ({
      ...album,
      photos: album.photos.map(photo => {
        if (photo.id === photoId) {
          const newComment: Comment = {
            id: Date.now().toString(),
            author: user.username,
            authorAvatar: user.avatar,
            content,
            timestamp: "Just now"
          };
          return { ...photo, comments: [...photo.comments, newComment] };
        }
        return photo;
      })
    })));
  };

  const getUserAlbums = () => {
    if (!user) return [];
    return albums.filter(a => a.members.includes(user.username));
  };

  const getPhotosForFeed = (filter: 'all' | 'saved' | 'liked') => {
    if (!user) return [];

    // Gather all photos the user has access to (from their albums)
    const userAlbums = getUserAlbums();
    let allPhotos: Photo[] = [];
    userAlbums.forEach(a => {
      allPhotos = [...allPhotos, ...a.photos];
    });

    if (filter === 'saved') {
      return allPhotos.filter(p => p.savedBy.includes(user.username));
    }
    if (filter === 'liked') {
      return allPhotos.filter(p => p.likedBy.includes(user.username));
    }

    // For 'all', we only show photos from the ACTIVE album
    if (activeAlbumId) {
      const activeAlbum = albums.find(a => a.id === activeAlbumId);
      return activeAlbum ? activeAlbum.photos : [];
    }

    // If no active album selected, maybe show nothing or all? 
    // Requirement: "Click All Photos: Show selected group photos"
    return [];
  };

  return (
    <AppContext.Provider value={{
      user, currentView, albums, activeAlbumId,
      login, register, logout, setView,
      createAlbum, joinAlbum, leaveAlbum, deleteAlbum, updateAlbum, setActiveAlbumId,
      addPhoto, toggleLike, toggleSave, addComment,
      getUserAlbums, getPhotosForFeed,
      language, isElderlyMode, toggleLanguage, toggleElderlyMode, t
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppContextProvider');
  }
  return context;
}
