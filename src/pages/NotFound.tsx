import { ButtonLink, Eyebrow } from "../components/ui";

export const NotFound = () => (
  <section className="wrap flex min-h-[80svh] flex-col items-start justify-center gap-7 pt-32 pb-20">
    <Eyebrow>404</Eyebrow>
    <h1 className="t-page max-w-[12ch]">You have run off the map.</h1>
    <p className="t-lead max-w-[480px] text-mute">It happens in the haar. This page is not here, but the way back is short.</p>
    <div className="flex flex-wrap gap-3">
      <ButtonLink to="/">Back to the start</ButtonLink>
      <ButtonLink to="/runs" tone="outline">
        See the runs
      </ButtonLink>
    </div>
  </section>
);
