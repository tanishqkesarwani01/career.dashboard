import React, { useState } from 'react';
import {
  HelpCircle, BookOpen, ChevronDown, ChevronUp, MessageSquare,
  LayoutDashboard, Code2, BarChart3, Trophy, CalendarDays, Download
} from 'lucide-react';
import { Footer } from '../components/Footer';

const FAQ = [
  {
    q: 'Is my data safe? Who can see it?',
    a: 'Your data is stored 100% in your browser\'s localStorage, keyed to your account. Nobody else — not even the developer — can access it. There is no backend server storing your information.',
  },
  {
    q: 'Can I access my dashboard on another device?',
    a: 'Not yet — data is local to the device and browser. Cloud sync is on the roadmap. For now, use the Export JSON feature on the Dashboard page to back up your data, then import it on another device.',
  },
  {
    q: 'What happens if I clear my browser data?',
    a: 'Your progress will be erased. We strongly recommend exporting a JSON backup regularly using the "Export JSON" button on the Dashboard page.',
  },
  {
    q: 'How do I add a DSA topic?',
    a: 'Go to the DSA page from the sidebar. Click "Add Topic", fill in the name, category, and difficulty, then save. You can mark topics as done, in-progress, or pending at any time.',
  },
  {
    q: 'How does the spaced repetition revision system work?',
    a: 'When you mark a DSA topic as done, a revision is scheduled for Day 1, Day 7, Day 30, and Day 90 after completion. The Dashboard shows today\'s due revisions so you know exactly what to review.',
  },
  {
    q: 'Can I import data I previously exported?',
    a: 'Yes. Go to the Dashboard page and use the "Import JSON" button. Select your previously exported file and your data will be restored.',
  },
  {
    q: 'How is the Placement Readiness Score calculated?',
    a: 'It\'s a weighted composite of DSA completion, web dev module progress, projects added, internship applications, and Core CS coverage. It gives you a single number to track your overall readiness.',
  },
  {
    q: 'Will I lose data if I sign out?',
    a: 'No. Your data is tied to your user account ID in localStorage. Signing out and back in with the same account will restore your data on the same device and browser.',
  },
];

const GUIDES = [
  {
    icon: LayoutDashboard, title: 'Getting Started', color: '#f59e0b',
    steps: [
      'Sign in with your Google account.',
      'On first login, follow the welcome tour.',
      'Start by entering your profile name on the Dashboard.',
      'Begin tracking DSA topics from the DSA page.',
    ],
  },
  {
    icon: Code2, title: 'Tracking DSA Progress', color: '#6366f1',
    steps: [
      'Go to DSA from the sidebar.',
      'Click "Add Topic" to create entries.',
      'Mark status as Done/In Progress/Pending.',
      'Revisions appear on your Dashboard automatically.',
    ],
  },
  {
    icon: BarChart3, title: 'Using Analytics', color: '#10b981',
    steps: [
      'Visit the Analytics page from the sidebar.',
      'See charts for DSA progress, study hours, and module completion.',
      'Use the readiness score to identify weak areas.',
    ],
  },
  {
    icon: Download, title: 'Backing Up Data', color: '#3b82f6',
    steps: [
      'Go to the Dashboard page.',
      'Scroll to "Data & Backup" section.',
      'Click "Export JSON" to download your data.',
      'Store the file safely and re-import it anytime.',
    ],
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: '1px solid #2a2b3d' }}>
      <button
        className="w-full flex items-center justify-between py-4 text-left transition-colors hover:text-amber-400"
        onClick={() => setOpen(!open)}
        style={{ color: open ? '#f59e0b' : '#e2e8f0' }}
        aria-expanded={open}
      >
        <span className="text-sm font-medium pr-4">{q}</span>
        {open ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
      </button>
      {open && (
        <p className="pb-4 text-sm leading-relaxed" style={{ color: '#9aa5ce' }}>{a}</p>
      )}
    </div>
  );
}

export default function HelpPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col" style={{ background: '#1a1b26', color: '#e2e8f0' }}>
      <div className="flex-1 max-w-4xl mx-auto w-full px-6 py-12">

        {/* Header */}
        <div className="mb-12">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-4"
            style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', color: '#f59e0b' }}
          >
            <HelpCircle className="w-3 h-3" />
            Help Center
          </div>
          <h1 className="text-4xl font-bold mb-3" style={{ color: '#ffffff' }}>Help Center</h1>
          <p className="text-base" style={{ color: '#7c8099' }}>
            Everything you need to get the most out of career.dashboard.
          </p>
        </div>

        {/* Guides */}
        <div className="mb-14">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2" style={{ color: '#e2e8f0' }}>
            <BookOpen className="w-5 h-5" style={{ color: '#f59e0b' }} />
            How-to Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {GUIDES.map(({ icon: Icon, title, color, steps }) => (
              <div key={title} className="rounded-xl p-5" style={{ background: '#1e1f2e', border: '1px solid #2a2b3d' }}>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${color}20` }}>
                    <Icon className="w-4 h-4" style={{ color }} />
                  </div>
                  <h3 className="font-semibold text-sm" style={{ color: '#e2e8f0' }}>{title}</h3>
                </div>
                <ol className="space-y-2">
                  {steps.map((step, i) => (
                    <li key={i} className="flex gap-2.5 text-xs" style={{ color: '#9aa5ce' }}>
                      <span
                        className="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5"
                        style={{ background: `${color}20`, color }}
                      >
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-14">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2" style={{ color: '#e2e8f0' }}>
            <HelpCircle className="w-5 h-5" style={{ color: '#f59e0b' }} />
            Frequently Asked Questions
          </h2>
          <div className="rounded-2xl px-5" style={{ background: '#1e1f2e', border: '1px solid #2a2b3d' }}>
            {FAQ.map((item) => <FAQItem key={item.q} {...item} />)}
          </div>
        </div>

        {/* Contact */}
        <div
          className="rounded-2xl p-6 text-center"
          style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.15)' }}
        >
          <MessageSquare className="w-8 h-8 mx-auto mb-3" style={{ color: '#f59e0b' }} />
          <h3 className="font-bold text-lg mb-2" style={{ color: '#e2e8f0' }}>Still need help?</h3>
          <p className="text-sm mb-4" style={{ color: '#7c8099' }}>
            Use the feedback button at the bottom right of the screen to report a bug or ask a question.
          </p>
          <p className="text-xs" style={{ color: '#565f89' }}>
            Reach out at{' '}
            <a href="mailto:tanishqkesarwani@gmail.com" className="hover:text-amber-400 transition-colors" style={{ color: '#9aa5ce' }}>
              tanishqkesarwani@gmail.com
            </a>
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
