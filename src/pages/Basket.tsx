import { useState } from "react";
import { Link } from "react-router-dom";
import { FormResult, Stepper } from "../components/Field";
import { Crumbs } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { Button, ButtonLink } from "../components/ui";
import { kitItems, pounds } from "../data/kit";
import { bySlug, paths } from "../data/types";
import { MAX_EACH, useBasket } from "../lib/basket";

export function BasketPage() {
  const { lines, ready, total, count, setQuantity, clear } = useBasket();
  const [sent, setSent] = useState("");

  return (
    <div className="wrap min-h-[80svh] pt-24 pb-18 md:pt-28 lg:pt-33 lg:pb-30">
      <Crumbs trail={[{ to: "/kit", label: "Club kit" }]} />
      <h1 className="t-page mt-4">Your basket</h1>
      {sent ? (
        <div className="mt-10 max-w-[720px] rounded-photo bg-white p-6 md:p-10">
          <FormResult title="Set aside, in our imagination" onReset={() => setSent("")} resetLabel="Back to an empty basket">
            <p>{sent} In a real club you would pick this up on Saturday, after the run, and pay Moira. She has a tin.</p>
          </FormResult>
        </div>
      ) : lines.length ? (
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
          <ul className="border-b border-line">
            {lines.map((line) => {
              const item = bySlug(kitItems, line.slug)!;
              return (
                <li key={line.slug + line.size} className="grid grid-cols-[88px_1fr_auto] items-center gap-x-5 gap-y-4 border-t border-line py-6 md:grid-cols-[120px_1fr_auto_64px]">
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-white">
                    <Photo name={item.photo} alt="" sizes="120px" />
                  </div>
                  <div className="flex flex-col items-start gap-1">
                    <h2 className="text-[18px] leading-tight font-medium">
                      <Link to={paths.kit(item.slug)} className="hover:text-heather">{item.name}</Link>
                    </h2>
                    <p className="t-small text-mute">{line.size}</p>
                    <button type="button" onClick={() => setQuantity(line, 0)} aria-label={`Remove ${item.name}, ${line.size}`} className="t-small min-h-9 underline underline-offset-4 hover:text-heather">
                      Remove
                    </button>
                  </div>
                  <div className="max-md:col-start-2 max-md:row-start-2 [&_p]:sr-only">
                    <Stepper label={`How many ${item.name}`} value={line.quantity} min={1} max={MAX_EACH} onChange={(n) => setQuantity(line, n)} />
                  </div>
                  <p className="justify-self-end font-medium max-md:col-start-3 max-md:row-start-1">{pounds(item.price * line.quantity)}</p>
                </li>
              );
            })}
          </ul>
          <aside aria-label="Total" className="rounded-photo bg-white p-6 md:p-10">
            <p className="flex items-baseline justify-between gap-4">
              <span className="text-mute">Total</span>
              <span aria-live="polite" className="t-stat">{pounds(total)}</span>
            </p>
            <p className="mt-4 text-mute">Pick up on a Saturday after the run. No delivery, no payment here, and nothing is really ordered.</p>
            <Button
              className="mt-8 w-full !justify-between"
              onClick={() => {
                setSent(`${count} ${count === 1 ? "thing" : "things"}, ${pounds(total)} in total.`);
                clear();
              }}
            >
              Set it aside for me
            </Button>
          </aside>
        </div>
      ) : (
        <div className={`mt-10 flex flex-col items-start gap-6 ${ready ? "" : "invisible"}`}>
          <p className="t-lead max-w-[480px] text-mute">Nothing in it yet. That is fine, it is the lightest way to run.</p>
          <ButtonLink to="/kit">Look at the kit</ButtonLink>
        </div>
      )}
    </div>
  );
}
