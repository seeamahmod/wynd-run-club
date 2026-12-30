import { useState } from "react";
import { useParams } from "react-router-dom";
import { BasketLink } from "../components/BasketLink";
import { Facts } from "../components/Facts";
import { Choices, Stepper } from "../components/Field";
import { NextPrevious } from "../components/NextPrevious";
import { Crumbs } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { Button, ConceptNote, TextLink } from "../components/ui";
import { kitItems, pounds, type KitItem } from "../data/kit";
import { bySlug, neighbours, paths } from "../data/types";
import { MAX_EACH, useBasket } from "../lib/basket";
import { NotFound } from "./NotFound";

export function KitItemPage() {
  const item = bySlug(kitItems, useParams().slug);
  if (!item) return <NotFound />;
  const { previous, next } = neighbours(kitItems, item.slug);
  return (
    <article>
      <div className="wrap grid items-start gap-10 pt-24 pb-18 md:pt-28 md:pb-24 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pt-33 lg:pb-30">
        <div className="under-header relative aspect-square overflow-hidden rounded-photo bg-white lg:sticky">
          <Photo name={item.photo} alt={item.alt} priority sizes="(min-width: 1024px) 680px, 100vw" />
        </div>
        <div>
          <Crumbs trail={[{ to: "/kit", label: "Club kit" }]} />
          <h1 className="t-page mt-4 !text-[clamp(2.5rem,1.9rem+2.7vw,4.5rem)]">{item.name}</h1>
          <p className="t-lead mt-4 text-mute">{item.line}</p>
          <p className="t-stat mt-6">{pounds(item.price)}</p>
          <AddToBasket key={item.slug} item={item} />
          <p className="mt-10 max-w-[560px]">{item.about}</p>
          <Facts className="mt-8" items={[{ name: "Good for", value: item.goodFor }, { name: "Details", value: item.facts.map((f) => <span key={f} className="block">{f}</span>) }, { name: "Sizes", value: item.sizes.join(", ") }]} />
          <p className="mt-6 text-mute">
            Members buy at cost. That is what the price is. <TextLink to="/membership" className="text-ink">Become one</TextLink>.
          </p>
          <ConceptNote className="mt-6">A sample product. It cannot be ordered.</ConceptNote>
        </div>
      </div>
      <NextPrevious what="kit" previous={{ to: paths.kit(previous.slug), name: previous.name }} next={{ to: paths.kit(next.slug), name: next.name }} />
    </article>
  );
}

function AddToBasket({ item }: { item: KitItem }) {
  const { add } = useBasket();
  const single = item.sizes.length === 1;
  const [size, setSize] = useState(single ? item.sizes[0] : "");
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState<string>();
  const [added, setAdded] = useState("");

  const submit = () => {
    if (!size) return setError("Pick a size first.");
    add(item.slug, size, quantity);
    setAdded(`${quantity} × ${item.name}${single ? "" : `, size ${size}`} added.`);
  };

  return (
    <div className="mt-8 flex flex-col gap-6 border-t border-line pt-8">
      {!single && (
        <Choices
          label="Size"
          value={size}
          error={error}
          options={item.sizes.map((s) => ({ value: s, label: s }))}
          onChange={(s) => {
            setSize(s);
            setError(undefined);
            setAdded("");
          }}
        />
      )}
      <Stepper label="How many" value={quantity} min={1} max={MAX_EACH} onChange={setQuantity} />
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={submit}>Add to basket</Button>
        <BasketLink />
      </div>
      <p role="status" className="min-h-6 font-medium text-heather">
        {added}
      </p>
    </div>
  );
}
