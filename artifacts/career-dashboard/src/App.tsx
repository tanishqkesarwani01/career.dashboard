import React, { useEffect, useRef } from 'react';
import { Route, Switch, Router as WouterRouter, useLocation, Redirect } from 'wouter';
import { ClerkProvider, SignIn, SignUp, Show, useClerk, useUser } from '@clerk/react';
import { publishableKeyFromHost } from '@clerk/react/internal';
import { dark } from '@clerk/themes';
import { Toaster } from 'sonner';
import { DashboardProvider } from './context/DashboardContext';
import { Sidebar } from './components/Sidebar';
import { FeedbackButton } from './components/FeedbackButton';
import { WelcomeModal } from './components/WelcomeModal';
import DsaPage from './pages/DsaPage';
import ModulePage from './pages/ModulePage';
import ChecklistPage from './pages/ChecklistPage';
import GenericListPage from './pages/GenericListPage';
import ProblemsPage from './pages/ProblemsPage';
import LogPage from './pages/LogPage';
import CoreCsPage from './pages/CoreCsPage';
import ProjectsPage from './pages/ProjectsPage';
import Dashboard from './pages/Dashboard';
import CalendarPage from './pages/CalendarPage';
import AnalyticsPage from './pages/AnalyticsPage';
import AchievementsPage from './pages/AchievementsPage';
import WeeklyReviewPage from './pages/WeeklyReviewPage';
import ProfilePage from './pages/ProfilePage';
import LandingPage from './pages/LandingPage';
import AboutPage from './pages/AboutPage';
import ComingSoonPage from './pages/ComingSoonPage';
import HelpPage from './pages/HelpPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import DisclaimerPage from './pages/DisclaimerPage';
import ChangelogPage from './pages/ChangelogPage';

// ── Clerk wiring ──────────────────────────────────────────────────────────────
const clerkPubKey = publishableKeyFromHost(
  window.location.hostname,
  import.meta.env.VITE_CLERK_PUBLISHABLE_KEY,
);
const clerkProxyUrl = import.meta.env.VITE_CLERK_PROXY_URL;
const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');

function stripBase(path: string): string {
  return basePath && path.startsWith(basePath)
    ? path.slice(basePath.length) || '/'
    : path;
}

if (!clerkPubKey) {
  throw new Error('Missing VITE_CLERK_PUBLISHABLE_KEY');
}

const clerkAppearance = {
  baseTheme: dark,
  cssLayerName: 'clerk' as const,
  options: {
    logoPlacement: 'inside' as const,
    logoLinkUrl: basePath || '/',
    logoImageUrl: `${window.location.origin}${basePath}/logo.svg`,
  },
  variables: {
    colorPrimary: '#f59e0b',
    colorForeground: '#e2e8f0',
    colorMutedForeground: '#7c8099',
    colorDanger: '#ef4444',
    colorBackground: '#1e1f2e',
    colorInput: '#2a2b3d',
    colorInputForeground: '#e2e8f0',
    colorNeutral: '#3a3b52',
    fontFamily: "'Inter', system-ui, sans-serif",
    borderRadius: '0.5rem',
  },
  elements: {
    rootBox: 'w-full flex justify-center',
    cardBox: 'w-[440px] max-w-full overflow-hidden rounded-2xl',
    card: '!shadow-none !border-0 !bg-transparent !rounded-none',
    footer: '!shadow-none !border-0 !bg-[#252637] !rounded-none',
    headerTitle: 'text-slate-100',
    headerSubtitle: 'text-slate-400',
    socialButtonsBlockButtonText: 'text-slate-200',
    formFieldLabel: 'text-slate-300',
    footerActionLink: 'text-amber-400 hover:text-amber-300',
    footerActionText: 'text-slate-400',
    dividerText: 'text-slate-500',
    identityPreviewEditButton: 'text-amber-400',
    formFieldSuccessText: 'text-green-400',
    alertText: 'text-red-400',
    logoBox: 'mb-2',
    logoImage: 'h-10 w-10',
    socialButtonsBlockButton: '!border-[#3a3b52] !bg-[#2a2b3d] hover:!bg-[#353649]',
    formButtonPrimary: '!bg-amber-500 hover:!bg-amber-400 !text-[#1a1b26] font-semibold',
    formFieldInput: '!bg-[#2a2b3d] !border-[#3a3b52] !text-slate-100',
    footerAction: '!bg-[#252637]',
    dividerLine: '!bg-[#3a3b52]',
    alert: '!bg-[#2a2b3d] !border-[#3a3b52]',
    otpCodeFieldInput: '!bg-[#2a2b3d] !border-[#3a3b52]',
    formFieldRow: 'gap-3',
    main: 'gap-4',
  },
};

// ── Auth pages ────────────────────────────────────────────────────────────────
function SignInPage() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center px-4" style={{ background: '#1a1b26' }}>
      <SignIn
        routing="path"
        path={`${basePath}/sign-in`}
        signUpUrl={`${basePath}/sign-up`}
        appearance={clerkAppearance}
      />
    </div>
  );
}

function SignUpPage() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center px-4" style={{ background: '#1a1b26' }}>
      <SignUp
        routing="path"
        path={`${basePath}/sign-up`}
        signInUrl={`${basePath}/sign-in`}
        appearance={clerkAppearance}
      />
    </div>
  );
}

// ── The inner router (only mounted when signed in) ────────────────────────────
function InnerRouter() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/profile" component={ProfilePage} />
      <Route path="/dsa" component={DsaPage} />
      <Route path="/problems" component={ProblemsPage} />
      <Route path="/log/dsa"><LogPage type="dsa" /></Route>
      <Route path="/log/webdev"><LogPage type="webdev" /></Route>
      <Route path="/module/cpp"><ModulePage moduleKey="cpp" title="C++ Basics & STL" /></Route>
      <Route path="/module/html"><ModulePage moduleKey="html" title="HTML — Structure & Markup" /></Route>
      <Route path="/module/css"><ModulePage moduleKey="css" title="CSS — Styling & Layouts" /></Route>
      <Route path="/module/js"><ModulePage moduleKey="js" title="JavaScript — Logic & DOM" /></Route>
      <Route path="/module/react"><ModulePage moduleKey="react" title="React — Frontend Framework" /></Route>
      <Route path="/module/node"><ModulePage moduleKey="node" title="Node.js — Backend Runtime" /></Route>
      <Route path="/module/express"><ModulePage moduleKey="express" title="Express.js — Backend Framework" /></Route>
      <Route path="/module/mongo"><ModulePage moduleKey="mongo" title="MongoDB — Database" /></Route>
      <Route path="/module/gitgithub"><ModulePage moduleKey="gitgithub" title="Git & GitHub — Version Control" /></Route>
      <Route path="/projects" component={ProjectsPage} />
      <Route path="/corecs" component={CoreCsPage} />
      <Route path="/calendar" component={CalendarPage} />
      <Route path="/analytics" component={AnalyticsPage} />
      <Route path="/achievements" component={AchievementsPage} />
      <Route path="/weeklyreview" component={WeeklyReviewPage} />
      <Route path="/interview"><ChecklistPage listKey="interview" title="Interview Preparation" /></Route>
      <Route path="/soft"><ChecklistPage listKey="soft" title="Soft Skills" /></Route>
      <Route path="/portfolio"><ChecklistPage listKey="portfolio" title="Portfolio Checklist" /></Route>
      <Route path="/placement"><ChecklistPage listKey="placementPrep" title="Placement Preparation" /></Route>
      <Route path="/notes">
        <GenericListPage
          listKey="notes" title="Notes Index" itemSingular="note"
          columns={[
            { key: 'notebook', header: 'Notebook', type: 'text', width: 'w-[150px]' },
            { key: 'topic', header: 'Topic', type: 'text', width: 'w-[200px]' },
            { key: 'location', header: 'Location / Link', type: 'text', width: 'w-[200px]' },
            { key: 'lastUpdated', header: 'Last Updated', type: 'date', width: 'w-[150px]' },
            { key: 'revision', header: 'Revision Status', type: 'text', width: 'w-[200px]' },
          ]}
        />
      </Route>
      <Route path="/internships">
        <GenericListPage
          listKey="internships" title="Internship Applications" itemSingular="application"
          columns={[
            { key: 'company', header: 'Company', type: 'text', width: 'w-[180px]' },
            { key: 'role', header: 'Role', type: 'text', width: 'w-[200px]' },
            { key: 'appliedDate', header: 'Applied Date', type: 'date', width: 'w-[150px]' },
            { key: 'status', header: 'Status', type: 'select', options: ['Applied','OA','Interview','Offer','Rejected'], width: 'w-[150px]' },
            { key: 'followUp', header: 'Follow Up Date', type: 'date', width: 'w-[150px]' },
            { key: 'notes', header: 'Notes', type: 'text', width: 'w-[250px]' },
          ]}
        />
      </Route>
      <Route path="/certifications">
        <GenericListPage
          listKey="certifications" title="Certifications" itemSingular="certification"
          columns={[
            { key: 'name', header: 'Certification', type: 'text', width: 'w-[250px]' },
            { key: 'platform', header: 'Platform', type: 'text', width: 'w-[150px]' },
            { key: 'completedDate', header: 'Completed', type: 'date', width: 'w-[150px]' },
            { key: 'expiryDate', header: 'Expiry', type: 'date', width: 'w-[150px]' },
            { key: 'credentialId', header: 'Credential ID', type: 'text', width: 'w-[200px]' },
            { key: 'status', header: 'Status', type: 'select', options: ['In Progress','Completed','Expired'], width: 'w-[150px]' },
          ]}
        />
      </Route>
      <Route path="/github">
        <GenericListPage
          listKey="github" title="GitHub Repositories" itemSingular="repository"
          columns={[
            { key: 'repository', header: 'Repository', type: 'text', width: 'w-[200px]' },
            { key: 'language', header: 'Language', type: 'text', width: 'w-[120px]' },
            { key: 'stars', header: 'Stars', type: 'number', width: 'w-[80px]' },
            { key: 'commits', header: 'Commits', type: 'number', width: 'w-[80px]' },
            { key: 'status', header: 'Status', type: 'select', options: ['Active','Maintenance','Archived'], width: 'w-[120px]' },
            { key: 'readme', header: 'README', type: 'checkbox' },
            { key: 'liveDemo', header: 'Live Demo', type: 'checkbox' },
          ]}
        />
      </Route>
      <Route path="/resume">
        <GenericListPage
          listKey="resume" title="Resume Tracker" itemSingular="version"
          columns={[
            { key: 'version', header: 'Version', type: 'text', width: 'w-[150px]' },
            { key: 'lastUpdated', header: 'Last Updated', type: 'date', width: 'w-[150px]' },
            { key: 'projectsAdded', header: 'Projects Added', type: 'checkbox' },
            { key: 'skillsAdded', header: 'Skills Added', type: 'checkbox' },
            { key: 'certificationsAdded', header: 'Certs Added', type: 'checkbox' },
            { key: 'reviewStatus', header: 'Review Status', type: 'select', options: ['Not Reviewed','Reviewed','Needs Edits','Approved'], width: 'w-[150px]' },
          ]}
        />
      </Route>
      <Route>
        <div className="p-8 flex items-center justify-center text-muted-foreground">Page not found</div>
      </Route>
    </Switch>
  );
}

// ── Authenticated shell ───────────────────────────────────────────────────────
function AuthenticatedApp() {
  const { user } = useUser();
  if (!user) return null;

  return (
    <DashboardProvider userId={user.id}>
      <WelcomeModal userId={user.id} />
      <div className="min-h-[100dvh] flex flex-col md:flex-row bg-background text-foreground">
        <Sidebar />
        <main className="flex-1 md:ml-[220px] mt-14 md:mt-0 pt-0 relative overflow-x-hidden">
          <InnerRouter />
        </main>
      </div>
      <FeedbackButton />
    </DashboardProvider>
  );
}

// ── Home route: landing for guests, dashboard for signed-in ──────────────────
function HomeRoute() {
  return (
    <>
      <Show when="signed-out">
        <LandingPage />
      </Show>
      <Show when="signed-in">
        <AuthenticatedApp />
      </Show>
    </>
  );
}

// ── Protected route ───────────────────────────────────────────────────────────
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Show when="signed-out">
        <Redirect to="/" />
      </Show>
      <Show when="signed-in">
        <AuthenticatedApp />
      </Show>
    </>
  );
}

// ── Top-level Clerk provider + wouter switch ──────────────────────────────────
function ClerkProviderWithRoutes() {
  const [, setLocation] = useLocation();

  return (
    <ClerkProvider
      publishableKey={clerkPubKey}
      proxyUrl={clerkProxyUrl}
      appearance={clerkAppearance}
      signInUrl={`${basePath}/sign-in`}
      signUpUrl={`${basePath}/sign-up`}
      localization={{
        signIn: { start: { title: 'Welcome back', subtitle: 'Sign in to your career dashboard' } },
        signUp: { start: { title: 'Create account', subtitle: 'Your personal placement tracker' } },
      }}
      routerPush={(to) => setLocation(stripBase(to))}
      routerReplace={(to) => setLocation(stripBase(to), { replace: true })}
    >
      <Switch>
        {/* Auth routes */}
        <Route path="/sign-in/*?" component={SignInPage} />
        <Route path="/sign-up/*?" component={SignUpPage} />
        {/* Home */}
        <Route path="/" component={HomeRoute} />
        {/* Public informational pages — no auth required */}
        <Route path="/about" component={AboutPage} />
        <Route path="/coming-soon" component={ComingSoonPage} />
        <Route path="/help" component={HelpPage} />
        <Route path="/privacy" component={PrivacyPage} />
        <Route path="/terms" component={TermsPage} />
        <Route path="/disclaimer" component={DisclaimerPage} />
        <Route path="/changelog" component={ChangelogPage} />
        {/* All other routes — protected */}
        <Route>
          <ProtectedRoute>
            <InnerRouter />
          </ProtectedRoute>
        </Route>
      </Switch>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#1e1f2e',
            border: '1px solid #3a3b52',
            color: '#e2e8f0',
          },
        }}
      />
    </ClerkProvider>
  );
}

export default function App() {
  return (
    <WouterRouter base={basePath}>
      <ClerkProviderWithRoutes />
    </WouterRouter>
  );
}
