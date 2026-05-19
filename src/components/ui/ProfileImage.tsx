import { useRef } from "react";
import { useProfile } from "../../contexts/ProfileContext";

interface ProfileImageProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showEffects?: boolean;
}

export default function ProfileImage({ className = "", size = "md", showEffects = true }: ProfileImageProps) {
  const { imageUrl, isAdmin, triggerUpload, loading } = useProfile();
  const longPressTimer = useRef<NodeJS.Timeout | null>(null);

  const sizeClasses = {
    sm: "w-10 h-10",
    md: "w-24 h-24",
    lg: "w-32 h-32 md:w-40 md:h-40",
    xl: "w-72 h-72 md:w-80 md:h-80"
  };

  const handleClick = (e: React.MouseEvent) => {
    if (isAdmin) {
      triggerUpload();
    }
  };

  const handleDoubleClick = () => {
    if (!isAdmin) {
      triggerUpload(); // Open modal for login if not admin
    }
  };

  const startLongPress = () => {
    longPressTimer.current = setTimeout(() => {
      triggerUpload();
    }, 3000); // 3 seconds as requested
  };

  const endLongPress = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
    }
  };

  if (loading) {
    return <div className={`${sizeClasses[size]} rounded-full bg-slate-800 animate-pulse ${className}`} />;
  }

  return (
    <div 
      className={`relative ${sizeClasses[size]} ${className} cursor-pointer group`}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      onTouchStart={startLongPress}
      onTouchEnd={endLongPress}
      onMouseDown={startLongPress}
      onMouseUp={endLongPress}
    >
      {showEffects && (
        <>
          <div className="profile-glow" />
          <div className="aura-effect" />
        </>
      )}
      
      <div className={`
        relative w-full h-full rounded-full overflow-hidden z-10
        ${showEffects ? 'border-4 border-neon-blue/60 p-2 bg-black/40 backdrop-blur-md shadow-[0_0_30px_rgba(0,240,255,0.4)]' : 'border border-white/10'}
        ${isAdmin ? 'group-hover:border-neon-blue transition-colors' : ''}
      `}>
        <img 
          src={imageUrl} 
          alt="Profile" 
          className="w-full h-full rounded-full object-cover image-sharpen"
        />
      </div>
    </div>
  );
}
