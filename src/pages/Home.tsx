import { Closing } from "../sections/Closing";
import { Faq } from "../sections/Faq";
import { FirstRun } from "../sections/FirstRun";
import { Hero } from "../sections/Hero";
import { Intro } from "../sections/Intro";
import { Members } from "../sections/Members";
import { Membership } from "../sections/Membership";
import { PaceGroups } from "../sections/PaceGroups";
import { RaceCalendar } from "../sections/RaceCalendar";
import { RouteMarquee } from "../sections/RouteMarquee";
import { WeeklyRuns } from "../sections/WeeklyRuns";

export const Home = () => (
  <>
    <Hero />
    <Intro />
    <WeeklyRuns />
    <FirstRun />
    <PaceGroups />
    <RouteMarquee />
    <Members />
    <Membership />
    <RaceCalendar />
    <Faq />
    <Closing />
  </>
);
