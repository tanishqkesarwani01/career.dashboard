import React from 'react';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { DashboardProvider } from './context/DashboardContext';
import { Sidebar } from './components/Sidebar';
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

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      
      <Route path="/dsa" component={DsaPage} />
      <Route path="/problems" component={ProblemsPage} />
      
      <Route path="/log/dsa">
        <LogPage type="dsa" />
      </Route>
      <Route path="/log/webdev">
        <LogPage type="webdev" />
      </Route>
      
      <Route path="/module/cpp">
        <ModulePage moduleKey="cpp" title="C++ Basics & STL" />
      </Route>
      <Route path="/module/html">
        <ModulePage moduleKey="html" title="HTML — Structure & Markup" />
      </Route>
      <Route path="/module/css">
        <ModulePage moduleKey="css" title="CSS — Styling & Layouts" />
      </Route>
      <Route path="/module/js">
        <ModulePage moduleKey="js" title="JavaScript — Logic & DOM" />
      </Route>
      <Route path="/module/react">
        <ModulePage moduleKey="react" title="React — Frontend Framework" />
      </Route>
      <Route path="/module/node">
        <ModulePage moduleKey="node" title="Node.js — Backend Runtime" />
      </Route>
      <Route path="/module/express">
        <ModulePage moduleKey="express" title="Express.js — Backend Framework" />
      </Route>
      <Route path="/module/mongo">
        <ModulePage moduleKey="mongo" title="MongoDB — Database" />
      </Route>
      <Route path="/module/gitgithub">
        <ModulePage moduleKey="gitgithub" title="Git & GitHub — Version Control" />
      </Route>

      <Route path="/projects" component={ProjectsPage} />
      <Route path="/corecs" component={CoreCsPage} />
      <Route path="/calendar" component={CalendarPage} />
      <Route path="/analytics" component={AnalyticsPage} />
      <Route path="/achievements" component={AchievementsPage} />
      <Route path="/weeklyreview" component={WeeklyReviewPage} />

      <Route path="/interview">
        <ChecklistPage listKey="interview" title="Interview Preparation" />
      </Route>
      <Route path="/soft">
        <ChecklistPage listKey="soft" title="Soft Skills" />
      </Route>
      <Route path="/portfolio">
        <ChecklistPage listKey="portfolio" title="Portfolio Checklist" />
      </Route>
      <Route path="/placement">
        <ChecklistPage listKey="placementPrep" title="Placement Preparation" />
      </Route>

      <Route path="/notes">
        <GenericListPage 
          listKey="notes" 
          title="Notes Index" 
          itemSingular="note"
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
          listKey="internships" 
          title="Internship Tracker" 
          itemSingular="application"
          columns={[
            { key: 'company', header: 'Company', type: 'text', width: 'w-[150px]' },
            { key: 'role', header: 'Role', type: 'text', width: 'w-[150px]' },
            { key: 'appliedDate', header: 'Applied', type: 'date', width: 'w-[130px]' },
            { key: 'status', header: 'Status', type: 'select', options: ['Applied','Testing','Interviewing','Offered','Rejected'], width: 'w-[130px]' },
            { key: 'resumeSent', header: 'Resume Sent', type: 'checkbox', width: 'w-[150px]' },
            { key: 'oa', header: 'OA Status', type: 'text', width: 'w-[120px]' },
            { key: 'interview', header: 'Interview', type: 'text', width: 'w-[120px]' },
            { key: 'result', header: 'Result', type: 'text', width: 'w-[120px]' },
            { key: 'notes', header: 'Notes', type: 'text', width: 'w-[200px]' },
          ]}
        />
      </Route>

      <Route path="/certifications">
        <GenericListPage 
          listKey="certifications" 
          title="Certifications" 
          itemSingular="certification"
          columns={[
            { key: 'certificate', header: 'Certificate', type: 'text', width: 'w-[250px]' },
            { key: 'platform', header: 'Platform', type: 'text', width: 'w-[150px]' },
            { key: 'date', header: 'Date', type: 'date', width: 'w-[130px]' },
            { key: 'link', header: 'Credential Link', type: 'text', width: 'w-[200px]' },
            { key: 'linkedin', header: 'On LinkedIn', type: 'checkbox' },
            { key: 'resume', header: 'On Resume', type: 'checkbox' },
          ]}
        />
      </Route>

      <Route path="/github">
        <GenericListPage 
          listKey="githubRepos" 
          title="GitHub Dashboard" 
          itemSingular="repo"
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
          listKey="resume" 
          title="Resume Tracker" 
          itemSingular="version"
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

function App() {
  return (
    <DashboardProvider>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <div className="min-h-[100dvh] flex flex-col md:flex-row bg-background text-foreground">
          <Sidebar />
          <main className="flex-1 md:ml-[220px] mt-14 md:mt-0 pt-0 relative overflow-x-hidden">
            <Router />
          </main>
        </div>
      </WouterRouter>
    </DashboardProvider>
  );
}

export default App;
