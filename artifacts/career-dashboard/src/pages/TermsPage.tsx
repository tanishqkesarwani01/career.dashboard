import React from 'react';
import { FileText } from 'lucide-react';
import { Footer } from '../components/Footer';

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: `By accessing or using career.dashboard, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the application.`,
  },
  {
    title: '2. Description of Service',
    body: `career.dashboard is a free, personal career tracking application designed for CS students. It provides tools to track DSA progress, web development modules, projects, internship applications, and other aspects of placement preparation. The service is provided as-is, without warranties of any kind.`,
  },
  {
    title: '3. User Accounts',
    body: `You must sign in with a valid Google account to use career.dashboard. You are responsible for maintaining the security of your account. You agree to use the application only for lawful purposes and in a manner that does not infringe the rights of others.`,
  },
  {
    title: '4. Data and Privacy',
    body: `All tracking data you enter is stored locally in your browser. You own your data. We do not access, copy, or retain your tracking data. Refer to our Privacy Policy for full details on data handling.`,
  },
  {
    title: '5. Intellectual Property',
    body: `The career.dashboard application, including its design, code, and content, is the intellectual property of Tanishq Kesarwani. You may not copy, reproduce, or distribute the application or its components without explicit permission.`,
  },
  {
    title: '6. Disclaimer of Warranties',
    body: `career.dashboard is provided "as is" and "as available" without warranty of any kind, express or implied. We do not guarantee that the service will be uninterrupted, error-free, or free of harmful components. Your use of the service is at your sole risk.`,
  },
  {
    title: '7. Limitation of Liability',
    body: `To the fullest extent permitted by law, career.dashboard and its creator shall not be liable for any indirect, incidental, special, or consequential damages arising out of your use of, or inability to use, the service, including any loss of data.`,
  },
  {
    title: '8. Modifications',
    body: `We reserve the right to modify these Terms at any time. Continued use of the application after changes constitutes acceptance of the new terms. We will update the date at the top of this page when changes are made.`,
  },
  {
    title: '9. Contact',
    body: `For questions about these Terms, contact us at tanishqkesarwani@gmail.com.`,
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col" style={{ background: '#1a1b26', color: '#e2e8f0' }}>
      <div className="flex-1 max-w-3xl mx-auto w-full px-6 py-12">
        <div className="flex items-center gap-3 mb-2">
          <FileText className="w-6 h-6" style={{ color: '#f59e0b' }} />
          <h1 className="text-3xl font-bold" style={{ color: '#ffffff' }}>Terms of Service</h1>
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
