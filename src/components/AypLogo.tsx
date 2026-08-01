import React, { useState, useEffect } from 'react';
import aypLogoImg from '../assets/images/ayp_brand_logo_1785582710790.jpg';

interface AypLogoProps {
  className?: string;
  variant?: 'dark' | 'light' | 'color';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

// In-memory cache for processed transparent data URLs
const transparentLogoCache: Record<string, string> = {};

export const AypLogo: React.FC<AypLogoProps> = ({
  className = '',
  variant = 'dark',
  size = 'md',
}) => {
  const [processedSrc, setProcessedSrc] = useState<string | null>(
    transparentLogoCache[variant] || null
  );

  const isLightVariant = variant === 'light'; // Light text for dark background

  useEffect(() => {
    if (transparentLogoCache[variant]) {
      setProcessedSrc(transparentLogoCache[variant]);
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = aypLogoImg;

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width;
        canvas.height = img.naturalHeight || img.height;
        const ctx = canvas.getContext('2d');

        if (!ctx) {
          setProcessedSrc(aypLogoImg);
          return;
        }

        ctx.drawImage(img, 0, 0);
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imgData.data;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          // Threshold for white/near-white background removal
          if (r > 225 && g > 225 && b > 225) {
            data[i + 3] = 0; // Set alpha to 0 (completely transparent)
          } else if (isLightVariant) {
            // For dark background footer: convert dark navy text to white, preserve cyan accent
            const isCyan = r < 120 && g > 150 && b > 190;
            if (!isCyan) {
              data[i] = 255;
              data[i + 1] = 255;
              data[i + 2] = 255;
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);
        const dataUrl = canvas.toDataURL('image/png');
        transparentLogoCache[variant] = dataUrl;
        setProcessedSrc(dataUrl);
      } catch {
        setProcessedSrc(aypLogoImg);
      }
    };

    img.onerror = () => {
      setProcessedSrc(aypLogoImg);
    };
  }, [variant, isLightVariant]);

  const heightMap = {
    sm: 'h-10 sm:h-12',
    md: 'h-14 sm:h-16',
    lg: 'h-16 sm:h-20',
    xl: 'h-20 sm:h-28',
  };

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src={processedSrc || aypLogoImg}
        alt="AYP - Automating Your Process"
        referrerPolicy="no-referrer"
        className={`${heightMap[size]} w-auto object-contain transition-opacity duration-200 ${
          !processedSrc ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </div>
  );
};


