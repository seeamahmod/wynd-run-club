/** A low bank of sea mist inside a photo. Decoration only: it stays clear of the text and lifts away on scroll. */
export const Haar = ({ className }: { className: string }) => (
  <div aria-hidden="true" data-haar className={`haar pointer-events-none absolute ${className}`}>
    <div className="haar-bank absolute inset-x-[-10%] top-0 h-[70%]" />
    <div className="haar-bank absolute top-[32%] right-[-20%] left-[18%] h-[68%]" />
  </div>
);
