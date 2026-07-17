import React from 'react';
import { Github, Linkedin, Heart } from 'lucide-react';
import { Link } from 'wouter';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer
      className="border-t mt-auto"
      style={{ borderColor: '#2a2b3d', background: '#1a1b26' }}
    >
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <Logo size="md" showText className="mb-3" />
            <p className="text-sm leading-relaxed" style={{ color: '#7c8099' }}>
              Your personal career management dashboard. Track learning, goals, and progress — all in one place.
            </p>
            <div className="flex gap-3 mt-4">
              <a
                href="https://github.com/tkkesarwani"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-8 h-8 rounded-md flex items-center justify-center transition-colors hover:bg-white/10"
                style={{ border: '1px solid #3a3b52', color: '#7c8099' }}
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/tkkesarwani"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-md flex items-center justify-center transition-colors hover:bg-white/10"
                style={{ border: '1px solid #3a3b52', color: '#7c8099' }}
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Pages */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: '#565f89' }}>Pages</h4>
            <ul className="space-y-2">
              {[
                { label: 'About', to: '/about' },
                { label: 'Coming Soon', to: '/coming-soon' },
                { label: 'Help Center', to: '/help' },
                { label: "What's New", to: '/changelog' },
              ].map(({ label, to }) => (
                <li key={to}>
                  <Link href={to}>
                    <span className="text-sm transition-colors hover:text-amber-400 cursor-pointer" style={{ color: '#7c8099' }}>
                      {label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: '#565f89' }}>Legal</h4>
            <ul className="space-y-2">
              {[
                { label: 'Privacy Policy', to: '/privacy' },
                { label: 'Terms of Service', to: '/terms' },
                { label: 'Disclaimer', to: '/disclaimer' },
              ].map(({ label, to }) => (
                <li key={to}>
                  <Link href={to}>
                    <span className="text-sm transition-colors hover:text-amber-400 cursor-pointer" style={{ color: '#7c8099' }}>
                      {label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: '1px solid #2a2b3d' }}
        >
          <p className="text-xs flex items-center gap-1.5" style={{ color: '#565f89' }}>
            Made with <Heart className="w-3 h-3 text-red-400 fill-red-400" /> by{' '}
            <span style={{ color: '#9aa5ce' }}>Tanishq Kesarwani</span>
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs px-2 py-0.5 rounded-full font-mono" style={{ background: 'rgba(245,158,11,0.1)', color: '#f59e0b', border: '1px solid rgba(245,158,11,0.2)' }}>
              v1.1 Beta
            </span>
            <p className="text-xs" style={{ color: '#565f89' }}>
              © {new Date().getFullYear()} career.dashboard
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
