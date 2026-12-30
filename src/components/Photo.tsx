import { focus, photo, type PhotoName } from "../data/photos";

type Props = {
  name: PhotoName;
  alt: string;
  sizes: string;
  className?: string;
  /** The largest photo of the first screen */
  priority?: boolean;
  /** Object position for this frame, when the usual one does not fit */
  at?: string;
};

/** Fills its parent. The parent sets the size, radius and overflow. */
export function Photo({ name, alt, sizes, className = "", priority = false, at = focus[name] }: Props) {
  const p = photo(name);
  return (
    <img
      src={p.full}
      srcSet={p.width > 640 ? `${p.small} 640w, ${p.full} ${p.width}w` : undefined}
      sizes={sizes}
      width={p.width}
      height={p.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "auto" : "async"}
      fetchPriority={priority ? "high" : undefined}
      style={at ? { objectPosition: at } : undefined}
      className={`absolute inset-0 size-full object-cover ${className}`}
    />
  );
}

/** Opens like a wynd: a narrow slit between two walls that widens to the whole photo. */
export const WyndPhoto = ({ frame = "", ...photoProps }: Props & { frame?: string }) => (
  <div className={`rounded-photo bg-heather-soft ${frame}`}>
    <div data-wynd className="relative size-full overflow-hidden rounded-[inherit]">
      <Photo {...photoProps} />
    </div>
  </div>
);
