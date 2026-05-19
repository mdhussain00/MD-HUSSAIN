import React, { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, ProfileService, AdminAuthService } from '../lib/firebase';

interface ProfileContextType {
  imageUrl: string;
  isAdmin: boolean;
  user: User | null;
  loading: boolean;
  triggerUpload: () => void;
  isUploadModalOpen: boolean;
  setIsUploadModalOpen: (open: boolean) => void;
  updateImageState: (url: string) => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export const ProfileProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [imageUrl, setImageUrl] = useState<string>(() => {
    // Check localStorage first for instant load
    return localStorage.getItem("profileImage") || "/profile.png";
  });
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  useEffect(() => {
    const unsubProfile = ProfileService.getProfile((data) => {
      if (data?.imageUrl) {
        setImageUrl(data.imageUrl);
        // Sync local storage with latest remote data
        localStorage.setItem("profileImage", data.imageUrl);
      }
      setLoading(false);
    });

    const unsubAuth = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });

    return () => {
      unsubProfile();
      unsubAuth();
    };
  }, []);

  const isAdmin = AdminAuthService.isAdmin(user);

  const triggerUpload = () => {
    setIsUploadModalOpen(true);
  };

  const updateImageState = (newUrl: string) => {
    setImageUrl(newUrl);
    localStorage.setItem("profileImage", newUrl);
  };

  return (
    <ProfileContext.Provider value={{ 
      imageUrl, 
      isAdmin, 
      user, 
      loading: false, // Set to false since we have a fallback
      triggerUpload,
      isUploadModalOpen,
      setIsUploadModalOpen,
      updateImageState
    }}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (context === undefined) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
};
