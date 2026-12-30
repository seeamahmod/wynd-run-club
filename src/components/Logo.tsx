import { Link } from "react-router-dom";

export const Logo = ({ className = "", onClick }: { className?: string; onClick?: () => void }) => (
  <Link to="/" onClick={onClick} aria-label="Wynd Run Club, home" className={`flex items-end gap-2.5 ${className}`}>
    <span className="font-display text-[32px] leading-[1.2] font-medium tracking-[-0.03em]">Wynd</span>
    <span className="text-[14px] leading-[1.8] font-medium text-mute">Run Club</span>
  </Link>
);
