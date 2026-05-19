import { useState, useRef, useEffect } from "react";
import { ProfileService, AdminAuthService } from "../../lib/firebase";
import { useProfile } from "../../contexts/ProfileContext";
import { motion, AnimatePresence } from "motion/react";
import { Upload, X, Shield, Check, Loader2, Key } from "lucide-react";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "../../lib/firebase";

export default function AdminUploadModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { updateImageState } = useProfile();
  const [user, setUser] = useState<User | null>(null);
  const [password, setPassword] = useState("");
  const [isPasswordVerified, setIsPasswordVerified] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (!u) setIsPasswordVerified(false);
    });
    return () => unsub();
  }, []);

  const isAdmin = AdminAuthService.isAdmin(user);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "admin123") {
      setIsPasswordVerified(true);
      setError(null);
      // Auto-trigger file picker after verification
      setTimeout(() => fileInputRef.current?.click(), 300);
    } else {
      setError("Incorrect Admin Password");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selected);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!file || !isAdmin || !isPasswordVerified || !preview) return;
    
    setUploading(true);
    setError(null);
    
    try {
      // 1. Instant local update as requested
      updateImageState(preview);
      
      // 2. Perform background upload for global persistence
      const uploadPromise = ProfileService.uploadImage(file).then(url => 
        ProfileService.updateProfile(url)
      );

      // Race against a 15s timeout to prevent "infinite stuck"
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error("Network timeout")), 15000)
      );

      await Promise.race([uploadPromise, timeoutPromise]);
      
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setPreview(null);
        setFile(null);
        onClose();
      }, 2000);
      
    } catch (err: any) {
      // If sync fails, we kept the local update but inform about remote sync
      setError("Image saved locally but sync to cloud failed. Check connection.");
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  const handleLogin = async () => {
    try {
      await AdminAuthService.login();
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-md"
        />
        
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-md glass p-8 rounded-3xl border border-white/10 z-10 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
        >
          <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>

          {!user ? (
            <div className="text-center py-6">
              <Shield className="w-16 h-16 text-neon-blue mx-auto mb-6 opacity-80" />
              <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">Admin Portal</h2>
              <p className="text-slate-400 mb-8">Access restricted to verified administrator.</p>
              <button 
                onClick={handleLogin}
                className="w-full py-4 bg-neon-blue text-black font-bold rounded-xl hover:bg-white transition-all shadow-[0_0_30px_rgba(0,240,255,0.4)] flex items-center justify-center gap-2"
              >
                Sign in as Admin
              </button>
            </div>
          ) : !isAdmin ? (
            <div className="text-center py-6">
              <Shield className="w-16 h-16 text-red-500 mx-auto mb-6 opacity-80" />
              <h2 className="text-2xl font-bold text-white mb-2">Unauthorized</h2>
              <p className="text-slate-400 mb-8">This account does not have admin permissions.</p>
              <button onClick={() => AdminAuthService.logout()} className="text-neon-blue hover:underline">Switch User</button>
            </div>
          ) : !isPasswordVerified ? (
            <div className="text-center py-4">
              <Key className="w-16 h-16 text-neon-purple mx-auto mb-6 animate-pulse" />
              <h2 className="text-2xl font-bold text-white mb-2">Security Key</h2>
              <p className="text-slate-400 mb-8 tracking-wide text-sm opacity-60 uppercase">Identity Verification Required</p>
              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <input 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Master Password"
                  className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-4 text-white focus:border-neon-blue outline-none transition-all text-center tracking-[0.5em]"
                  autoFocus
                />
                {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
                <button 
                  type="submit"
                  className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-neon-blue transition-all uppercase tracking-widest text-sm"
                >
                  Confirm Admin Key
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-neon-blue/10 flex items-center justify-center border border-neon-blue/20">
                  <Upload className="w-6 h-6 text-neon-blue" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">Identity Sync</h2>
                  <p className="text-[10px] text-neon-blue/60 uppercase tracking-widest font-bold">System Override Enabled</p>
                </div>
              </div>

              <div 
                className="relative aspect-square rounded-3xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center overflow-hidden cursor-pointer hover:border-neon-blue/50 transition-all group bg-black/40 p-2"
                onClick={() => fileInputRef.current?.click()}
              >
                {preview ? (
                  <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10">
                    <img src={preview} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                      <Upload className="w-8 h-8 text-white" />
                      <p className="text-white font-bold uppercase tracking-widest text-xs">Replace Image</p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="p-5 rounded-full bg-slate-800/50 mb-4 group-hover:scale-110 group-hover:bg-neon-blue/10 transition-all">
                      <Upload className="w-10 h-10 text-slate-500 group-hover:text-neon-blue" />
                    </div>
                    <p className="text-slate-400 font-medium">Click to Browse</p>
                    <p className="text-[10px] text-slate-600 mt-2 uppercase tracking-widest px-4 text-center">JPG, PNG, OR WEBP supported</p>
                  </>
                )}
                <input type="file" ref={fileInputRef} onChange={handleFileChange} hidden accept="image/*" />
              </div>

              {error && (
                <motion.p 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-red-400 text-xs bg-red-400/5 p-4 rounded-xl border border-red-400/20 text-center font-medium"
                >
                  {error}
                </motion.p>
              )}
              
              {success ? (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-5 bg-green-500/10 border border-green-500/20 rounded-xl text-green-500 flex flex-col items-center justify-center gap-1 shadow-[0_0_30px_rgba(34,197,94,0.1)]"
                >
                  <div className="flex items-center gap-2">
                    <Check className="w-6 h-6 stroke-[3]" />
                    <span className="font-bold tracking-tight text-lg">Update Successful</span>
                  </div>
                  <p className="text-[10px] uppercase tracking-widest opacity-60">Global profile synchronization complete</p>
                </motion.div>
              ) : (
                <div className="flex gap-4">
                  <button 
                    onClick={onClose}
                    className="flex-1 py-4 glass border-white/5 text-slate-400 font-bold rounded-xl hover:bg-white/5 hover:text-white transition-all uppercase tracking-widest text-xs"
                  >
                    Discard
                  </button>
                  <button 
                    disabled={!file || uploading}
                    onClick={handleUpload}
                    className={`flex-1 py-4 font-bold rounded-xl transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-xs
                      ${!file || uploading ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-neon-blue text-black hover:bg-white shadow-[0_0_30px_rgba(0,240,255,0.4)]'}
                    `}
                  >
                    {uploading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Processing...</span>
                      </>
                    ) : "Publish Change"}
                  </button>
                </div>
              )}
              
              <div className="pt-4 border-t border-white/5 flex justify-between items-center opacity-40">
                <p className="text-[8px] uppercase tracking-widest text-slate-500">Identity Module v2.0</p>
                <button onClick={() => AdminAuthService.logout()} className="text-[8px] text-slate-500 hover:text-red-500 uppercase tracking-widest transition-colors">Sign Out</button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
