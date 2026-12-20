import { useEffect, useRef, useState } from "react";
import { imageAtWidth, imageSrcSet, type SiteImage } from "lib/images";
import styles from "./Picture.module.css";

type PictureProps = {
  image: SiteImage;
  alt: string;
  sizes: string;
  width?: number;
};

const Picture = ({ image, alt, sizes, width = 800 }: PictureProps) => {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  // It may have loaded before hydration, when onLoad can't fire.
  useEffect(() => {
    if (ref.current?.complete) setLoaded(true);
  }, []);

  const shape =
    image.width && image.height ? `auto ${image.width} / ${image.height}` : undefined;

  return (
    <img
      ref={ref}
      className={styles.picture}
      data-loaded={loaded || undefined}
      src={imageAtWidth(image, width)}
      srcSet={imageSrcSet(image)}
      sizes={sizes}
      alt={alt}
      width={image.width ?? undefined}
      height={image.height ?? undefined}
      loading="lazy"
      decoding="async"
      onLoad={() => setLoaded(true)}
      style={{
        aspectRatio: shape,
        backgroundColor: loaded ? undefined : (image.colour ?? undefined),
      }}
    />
  );
};

export default Picture;
