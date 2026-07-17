import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { Footer } from '../components/Footer';

const SECTIONS = [
  {
    title: 'General Disclaimer',
    body: `career.dashboard is a personal productivity and tracking tool. The information, metrics, and scores shown within the application — including the Placement Readiness Score — are for self-assessment and motivational purposes only. They do not constitute professional career advice, academic guidance, or employment guarantees.`,
  },
  {
    title: 'Accuracy of Information',
    body: `The content within career.dashboard, including module topics, DSA categories, and checklist items, is curated based on general CS placement preparation knowledge. It may not reflect the exact requirements of every company, role, or institution. Users are advised to cross-reference with official sources and consult career advisors as appropriate.`,
  },
  {
    title: 'Data Loss',
    body: `career.dashboard stores all user data in the browser's localStorage. While we take care to ensure data integrity, we are not responsible for data loss caused by browser updates, clearing of browser data, device failure, or any other event outside our control. We strongly recommend regular data exports using the built-in JSON export feature.`,
  },
  {
    title: 'Third-Party Services',
    body: `career.dashboard integrates with Clerk for authentication. We are not responsible for the availability, security, or privacy practices of Clerk or any other third-party services referenced within the application.`,
  },
  {
    title: 'No Guarantee of Employment',
    body: `Using career.dashboard does not guarantee placement, employment, internship offers, or any specific career outcome. The tool is designed to support structured preparation, but results depend entirely on the user's effort, skills, and external factors beyond our control.`,
  },
  {
    title: 'Changes',
    body: `This disclaimer may be updated periodically. The date shown below reflects the most recent revision. Continued use of the application implies acceptance of the current disclaimer.`,
  },
];

export default function DisclaimerPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col" style={{ background: '#1a1b26', color: '#e2e8f0' }}>
      <div className="flex-1 max-w-3xl mx-auto w-full px-6 py-12">
        <div className="flex items-center gap-3 mb-2">
          <AlertTriangle className="w-6 h-6" style={{ color: '#f59e0b' }} />
          <h1 className="text-3xl font-bold" style={{ color: '#ffffff' }}>Disclaimer</h1>
        </div>
        <p className="text-sm mb-10" style={{ color: '#565f89' }}>Last updated: July 2025</p>

        <div
          className="rounded-xl p-4 mb-8 flex gap-3"
          style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)' }}
        >
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#f59e0b' }} />
          <p className="text-sm" style={{ color: '#c8a84b' }}>
            Please read this disclaimer carefully before using career.dashboard.
          </p>
        </div>

        <div className="space-y-8">
          {SECTIONS.map(({ title, body }) => (
            <div key={title}>
              <h2 className="font-semibold mb-2" style={{ color: '#e2e8f0' }}>{title}</h2>
              <p className="text-sm leading-relaxed" style={{ color: '#9aa5ce' }}>{body}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
