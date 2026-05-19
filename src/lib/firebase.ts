import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { getFirestore, doc, setDoc, getDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();

// Centralized Profile Service
export const ProfileService = {
  getProfile: (callback: (data: any) => void) => {
    const profileRef = doc(db, 'settings', 'profile');
    return onSnapshot(profileRef, (docSnap) => {
      if (docSnap.exists()) {
        callback(docSnap.data());
      } else {
        // Fallback or Initial State
        callback({ imageUrl: '/profile.png' });
      }
    });
  },

  updateProfile: async (imageUrl: string) => {
    const profileRef = doc(db, 'settings', 'profile');
    await setDoc(profileRef, {
      imageUrl,
      updatedAt: serverTimestamp(),
    });
  },

  uploadImage: async (file: File) => {
    const storageRef = ref(storage, `profiles/md_hussain_${Date.now()}.png`);
    await uploadBytes(storageRef, file);
    return getDownloadURL(storageRef);
  }
};

export const AdminAuthService = {
  login: () => signInWithPopup(auth, googleProvider),
  logout: () => signOut(auth),
  isAdmin: (user: any) => user?.email === 'mdh336963@gmail.com'
};
