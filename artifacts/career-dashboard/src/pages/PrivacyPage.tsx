import React from 'react';
import { Shield } from 'lucide-react';
import { Footer } from '../components/Footer';

const SECTIONS = [
  {
    title: '1. Information We Collect',
    body: `career.dashboard uses Google OAuth (via Clerk) to authenticate users. We receive your basic profile information — name, email address, and profile picture — from Google solely for the purpose of identifying your account and personalizing your experience. We do not collect, store, or process this information on any server we operate.`,
  },
  {
    title: '2. How Your Data Is Stored',
    body: `All your tracking data — DSA progress, module completion, projects, logs, notes, and settings — is stored exclusively in your browser's localStorage, keyed to your unique user account ID. This data never leaves your device and is never transmitted to any server.`,
  },
  {
    title: '3. Cookies and Authentication',
    body: `Clerk, our authentication provider, may use cookies or session tokens to maintain your login state. These are standard authentication cookies and do not track your browsing activity beyond the application. Refer to Clerk's Privacy Policy for details on how they handle authentication data.`,
  },
  {
    title: '4. Third-Party Services',
    body: `We use Clerk (clerk.com) for authentication. Clerk has its own Privacy Policy which governs how your login information is handled. We do not share your data with any other third parties, advertisers, or analytics services.`,
  },
  {
    title: '5. Data Retention and Deletion',
    body: `Your tracking data exists only in your browser. You can delete it at any time using the "Reset All Data" button on the Dashboard page, or by clearing your browser's localStorage. Deleting your Google account via Clerk will remove your authentication record.`,
  },
  {
    title: '6. Children\'s Privacy',
    body: `career.dashboard is intended for users aged 13 and above. We do not knowingly collect personal information from children under 13. If you believe a child has provided personal information through this application, please contact us immediately.`,
  },
  {
    title: '7. Changes to This Policy',
    body: `We may update this Privacy Policy from time to time. When we do, we will update the "Last updated" date at the top of this page. Continued use of the application after changes constitutes your acceptance of the revised policy.`,
  },
  {
    title: '8. Contact',
    body: `If you have any questions about this Privacy Policy, please contact us at tanishqkesarwani@gmail.com.`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col" style={{ background: '#1a1b26', color: '#e2e8f0' }}>
      <div className="flex-1 max-w-3xl mx-auto w-full px-6 py-12">
        <div className="flex items-center gap-3 mb-2">
          <Shield className="w-6 h-6" style={{ color: '#f59e0b' }} />
          <h1 className="text-3xl font-bold" style={{ color: '#ffffff' }}>Privacy Policy</h1>
        </div>
        <p className="text-sm mb-10" style={{ color: '#565f89' }}>Last updated: July 2025</p>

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
