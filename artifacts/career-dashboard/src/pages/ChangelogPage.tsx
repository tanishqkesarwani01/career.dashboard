import React from 'react';
import { ScrollText, Sparkles, CheckCircle2 } from 'lucide-react';
import { Footer } from '../components/Footer';

const RELEASES = [
  {
    version: '1.1',
    label: 'Beta',
    date: 'July 2025',
    summary: 'Major UI overhaul, new pages, and polish across the board.',
    color: '#f59e0b',
    changes: [
      { type: 'new', text: 'Premium landing page with hero, feature cards, and animations' },
      { type: 'new', text: 'About page — mission, vision, and future goals' },
      { type: 'new', text: 'Coming Soon / Roadmap page' },
      { type: 'new', text: 'Help Center with guides and FAQ' },
      { type: 'new', text: 'User Profile page with stats and progress bars' },
      { type: 'new', text: 'Floating feedback button with modal (stored locally)' },
      { type: 'new', text: 'First-time welcome modal with feature tour' },
      { type: 'new', text: 'Toast notifications replacing browser alerts' },
      { type: 'new', text: 'Professional footer with navigation and legal links' },
      { type: 'new', text: 'Privacy Policy, Terms of Service, and Disclaimer pages' },
      { type: 'new', text: 'Changelog / Release Notes page' },
      { type: 'new', text: 'Sign Out button with user avatar in sidebar footer' },
      { type: 'new', text: 'Reset All Data button on Dashboard with confirm dialog' },
      { type: 'improved', text: 'Sidebar now shows user name, email, and avatar' },
      { type: 'improved', text: 'Reusable Logo component used consistently throughout' },
      { type: 'improved', text: 'Consistent icon usage with Lucide React across all pages' },
      { type: 'improved', text: 'Better empty states with illustrations and CTAs' },
      { type: 'improved', text: 'Mobile responsiveness improvements' },
      { type: 'improved', text: 'Accessibility — ARIA labels, keyboard navigation' },
    ],
  },
  {
    version: '1.0',
    label: 'Launch',
    date: 'June 2025',
    summary: 'Initial launch — a fully functional career tracking dashboard.',
    color: '#6366f1',
    changes: [
      { type: 'new', text: 'Google OAuth login via Clerk' },
      { type: 'new', text: 'Per-user local storage — isolated data per Google account' },
      { type: 'new', text: 'Dashboard with readiness score, streak, and today\'s focus' },
      { type: 'new', text: 'DSA Tracker with 28+ topics and spaced repetition revisions' },
      { type: 'new', text: 'Web Dev Modules — HTML, CSS, JS, React, Node, Express, MongoDB, Git' },
      { type: 'new', text: 'Analytics page with progress charts' },
      { type: 'new', text: 'Achievements / gamification system' },
      { type: 'new', text: 'Calendar for planning and scheduling' },
      { type: 'new', text: 'Notes tracker' },
      { type: 'new', text: 'DSA and Web Dev daily logs' },
      { type: 'new', text: 'Internship application pipeline' },
      { type: 'new', text: 'Projects, Resume, GitHub, Certifications trackers' },
      { type: 'new', text: 'Interview Prep, Soft Skills, Portfolio checklists' },
      { type: 'new', text: 'Core CS tracker (OS, DBMS, CN, OOP)' },
      { type: 'new', text: 'Weekly Review page' },
      { type: 'new', text: 'Data export and import (JSON)' },
      { type: 'new', text: 'Dark / light theme toggle' },
    ],
  },
];

const typeStyles: Record<string, { color: string; label: string }> = {
  new: { color: '#10b981', label: 'New' },
  improved: { color: '#3b82f6', label: 'Improved' },
  fix: { color: '#f59e0b', label: 'Fix' },
};

export default function ChangelogPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col" style={{ background: '#1a1b26', color: '#e2e8f0' }}>
      <div className="flex-1 max-w-3xl mx-auto w-full px-6 py-12">

        {/* Header */}
        <div className="mb-12">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-4"
            style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', color: '#f59e0b' }}
          >
            <ScrollText className="w-3 h-3" />
            Release Notes
          </div>
          <h1 className="text-4xl font-bold mb-3" style={{ color: '#ffffff' }}>What's New</h1>
          <p className="text-base" style={{ color: '#7c8099' }}>
            A detailed history of every release and the changes included.
          </p>
        </div>

        {/* Releases */}
        <div className="space-y-8">
          {RELEASES.map(({ version, label, date, summary, color, changes }) => (
            <div key={version} className="rounded-2xl overflow-hidden" style={{ border: '1px solid #2a2b3d' }}>
              {/* Release header */}
              <div className="px-6 py-4 flex items-center gap-3" style={{ background: '#1e1f2e' }}>
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${color}20` }}
                >
                  <Sparkles className="w-4 h-4" style={{ color }} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="font-bold" style={{ color: '#e2e8f0' }}>Version {version}</h2>
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
                      style={{ background: `${color}20`, color, border: `1px solid ${color}30` }}
                    >
                      {label}
                    </span>
                  </div>
                  <p className="text-xs mt-0.5" style={{ color: '#7c8099' }}>{date} · {summary}</p>
                </div>
              </div>

              {/* Changes list */}
              <div className="px-6 py-5" style={{ background: '#252637' }}>
                <ul className="space-y-2.5">
                  {changes.map((change, i) => {
                    const style = typeStyles[change.type] || typeStyles.new;
                    return (
                      <li key={i} className="flex items-start gap-3">
                        <span
                          className="mt-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase shrink-0"
                          style={{ background: `${style.color}20`, color: style.color }}
                        >
                          {style.label}
                        </span>
                        <span className="text-xs leading-relaxed" style={{ color: '#9aa5ce' }}>{change.text}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs" style={{ color: '#565f89' }}>
            More releases coming — track the roadmap on the{' '}
            <a href="/coming-soon" className="hover:text-amber-400 transition-colors" style={{ color: '#9aa5ce' }}>Coming Soon</a> page.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
