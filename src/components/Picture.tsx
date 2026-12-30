import type { ComponentProps } from "react";
import type { ResponsiveImage } from "../lib/images";

type Props = Omit<ComponentProps<"img">, "src" | "srcSet" | "width" | "height"> & {
  image: ResponsiveImage;
  alt: string;
  sizes: string;
  /** Load straight away. Use it only for images visible at the top of the page. */
  priority?: boolean;
};

export const Picture = ({ image, priority = false, ...props }: Props) => (
  <img
    loading={priority ? "eager" : "lazy"}
    fetchPriority={priority ? "high" : undefined}
    decoding="async"
    {...props}
    srcSet={Object.values(image.sources)[0]}
    src={image.img.src}
    width={image.img.w}
    height={image.img.h}
  />
);
