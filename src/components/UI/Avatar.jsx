import { useEffect, useState } from 'react';
import defaultAvatar from '../../assets/default-avatar.svg';
import './Avatar.css';

// Shared avatar renderer. Uses the uploaded avatar URL when available and falls
// back to the built-in anime avatar when empty or if loading the image fails.
export const Avatar = ({ src, alt = 'Foto profil', className = '', ...props }) => {
  const [failedSrc, setFailedSrc] = useState(null);

  useEffect(() => {
    setFailedSrc(null);
  }, [src]);

  const usableSrc = typeof src === 'string' && src.trim() && failedSrc !== src ? src : null;

  return (
    <span className={`avatar-shell ${className}`.trim()} {...props}>
      <img
        className="avatar-image"
        src={usableSrc || defaultAvatar}
        alt={alt}
        draggable={false}
        onError={() => {
          if (usableSrc) setFailedSrc(src);
        }}
      />
    </span>
  );
};

export { defaultAvatar };
export default Avatar;
