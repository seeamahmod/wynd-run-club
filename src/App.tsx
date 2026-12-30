import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { legalPages } from "./data/legal";
import { BasketProvider } from "./lib/basket";
import { ArticlePage } from "./pages/Article";
import { BasketPage } from "./pages/Basket";
import { ConductPage } from "./pages/Conduct";
import { ContactPage } from "./pages/Contact";
import { FaqPage } from "./pages/Faq";
import { FirstRunPage } from "./pages/FirstRun";
import { Home } from "./pages/Home";
import { JoinPage } from "./pages/Join";
import { JournalPage } from "./pages/Journal";
import { KitPage } from "./pages/Kit";
import { KitItemPage } from "./pages/KitItem";
import { LeaderPage } from "./pages/Leader";
import { LeadersPage } from "./pages/Leaders";
import { LegalPage } from "./pages/Legal";
import { MembershipPage } from "./pages/Membership";
import { NotFound } from "./pages/NotFound";
import { PaceGroupPage } from "./pages/PaceGroup";
import { PaceGroupsPage } from "./pages/PaceGroups";
import { PaceQuizPage } from "./pages/PaceQuiz";
import { RacePage } from "./pages/Race";
import { RacesPage } from "./pages/Races";
import { RoutePage } from "./pages/Route";
import { RoutesPage } from "./pages/Routes";
import { RunPage } from "./pages/Run";
import { RunsPage } from "./pages/Runs";
import { SafetyPage } from "./pages/Safety";

export const App = () => (
  <BasketProvider>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="runs" element={<RunsPage />} />
        <Route path="runs/:slug" element={<RunPage />} />
        <Route path="routes" element={<RoutesPage />} />
        <Route path="routes/:slug" element={<RoutePage />} />
        <Route path="pace-groups" element={<PaceGroupsPage />} />
        <Route path="pace-groups/quiz" element={<PaceQuizPage />} />
        <Route path="pace-groups/:slug" element={<PaceGroupPage />} />
        <Route path="membership" element={<MembershipPage />} />
        <Route path="membership/join" element={<JoinPage />} />
        <Route path="races" element={<RacesPage />} />
        <Route path="races/:slug" element={<RacePage />} />
        <Route path="leaders" element={<LeadersPage />} />
        <Route path="leaders/:slug" element={<LeaderPage />} />
        <Route path="journal" element={<JournalPage />} />
        <Route path="journal/:slug" element={<ArticlePage />} />
        <Route path="kit" element={<KitPage />} />
        <Route path="kit/:slug" element={<KitItemPage />} />
        <Route path="basket" element={<BasketPage />} />
        <Route path="first-run" element={<FirstRunPage />} />
        <Route path="safety" element={<SafetyPage />} />
        <Route path="code-of-conduct" element={<ConductPage />} />
        <Route path="faq" element={<FaqPage />} />
        <Route path="contact" element={<ContactPage />} />
        {legalPages.map((page) => (
          <Route key={page.path} path={page.path.slice(1)} element={<LegalPage page={page} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </BasketProvider>
);
