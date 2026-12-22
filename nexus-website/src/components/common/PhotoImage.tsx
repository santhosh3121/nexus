import { useEffect, useState } from 'react';
import { getPhotoOverridePath } from '../../utils/photo';

interface PhotoImageProps {
  src: string;
  alt: string;
  dataPic: string;
  className?: string;
}

/**
 * Renders the bundled drawing by default and seamlessly swaps in a real photo
 * from /photos/<slug>.jpg if present (matching the original loadPhotos script).
 */
export function PhotoImage({
  src,
  alt,
  dataPic,
  className = '',
}: PhotoImageProps) {
  const [resolvedSrc, setResolvedSrc] = useState<string>(src);
  const [isRealPhoto, setIsRealPhoto] = useState<boolean>(false);

  useEffect(() => {
    setResolvedSrc(src);
    setIsRealPhoto(false);

    let cancelled = false;
    const probe = new Image();
    probe.onload = () => {
      if (!cancelled && probe.naturalWidth > 0) {
        setResolvedSrc(probe.src);
        setIsRealPhoto(true);
      }
    };
    probe.src = getPhotoOverridePath(dataPic);

    return () => {
      cancelled = true;
    };
  }, [src, dataPic]);

  const combinedClassName = isRealPhoto
    ? `${className} photo`.trim()
    : className;

  return (
    <img
      src={resolvedSrc}
      data-pic={dataPic}
      alt={alt}
      className={combinedClassName}
    />
  );
}
