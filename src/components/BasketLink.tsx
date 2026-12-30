import { Link } from "react-router-dom";
import { useBasket } from "../lib/basket";
import { BagIcon } from "./icons";

/** Shows how many things are in the basket. The number has a fixed place, so nothing moves when it changes. */
export function BasketLink({ className = "" }: { className?: string }) {
  const { count } = useBasket();
  return (
    <Link to="/basket" className={`inline-flex h-13 items-center gap-3 rounded-full border border-line bg-white px-5 font-semibold transition-colors duration-300 hover:border-mute ${className}`}>
      <BagIcon />
      Basket
      <span className="min-w-5 text-center tabular-nums">{count}</span>
    </Link>
  );
}
