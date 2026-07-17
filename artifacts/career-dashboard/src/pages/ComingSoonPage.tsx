import React from 'react';
import {
  Sparkles, Cloud, Smartphone, Github, Palette, BrainCircuit,
  BarChart3, Target, Rocket, Clock
} from 'lucide-react';
import { Footer } from '../components/Footer';

const ROADMAP = [
  {
    icon: Sparkles, title: 'AI Study Coach', color: '#f59e0b',
    description: 'Get personalized study plans, weak-area analysis, and smart revision suggestions powered by AI.',
    badge: 'In Design', badgeColor: '#f59e0b',
  },
  {
    icon: Cloud, title: 'Cloud Sync', color: '#6366f1',
    description: 'Sync your data across devices securely. Access your dashboard anywhere, anytime.',
    badge: 'Planned', badgeColor: '#6366f1',
  },
  {
    icon: Smartphone, title: 'Mobile App', color: '#10b981',
    description: 'Native iOS and Android app with offline support, widgets, and push reminders.',
    badge: 'Planned', badgeColor: '#10b981',
  },
  {
    icon: Github, title: 'GitHub Integration', color: '#e2e8f0',
    description: 'Connect your GitHub to auto-sync repos, contribution stats, and project activity.',
    badge: 'Planned', badgeColor: '#7c8099',
  },
  {
    icon: Palette, title: 'Custom Learning Modules', color: '#ec4899',
    description: 'Create your own topic trees and tracking modules for any skill or technology.',
    badge: 'Planned', badgeColor: '#ec4899',
  },
  {
    icon: BrainCircuit, title: 'Smart Revision Engine', color: '#8b5cf6',
    description: 'Spaced repetition 2.0 — learns your retention patterns and schedules revisions at peak efficiency.',
    badge: 'Research', badgeColor: '#8b5cf6',
  },
  {
    icon: BarChart3, title: 'Weekly Reports', color: '#3b82f6',
    description: 'Auto-generated weekly summaries with insights, trends, and recommended focus areas.',
    badge: 'In Progress', badgeColor: '#22c55e',
  },
  {
    icon: Target, title: 'Placement Readiness AI', color: '#f97316',
    description: 'AI-driven score that analyzes DSA, projects, communication, and predicts placement readiness.',
    badge: 'Future', badgeColor: '#565f89',
  },
];

export default function ComingSoonPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col" style={{ background: '#1a1b26', color: '#e2e8f0' }}>
      <div className="flex-1 max-w-5xl mx-auto w-full px-6 py-12">

        {/* Header */}
        <div className="text-center mb-14">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-4"
            style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', color: '#f59e0b' }}
          >
            <Rocket className="w-3 h-3" />
            Roadmap
          </div>
          <h1 className="text-4xl font-bold mb-3" style={{ color: '#ffffff' }}>What's Coming</h1>
          <p className="text-base max-w-xl mx-auto" style={{ color: '#7c8099' }}>
            career.dashboard is actively evolving. Here's what's on the horizon — built based on student feedback and real preparation needs.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-16">
          {ROADMAP.map(({ icon: Icon, title, description, color, badge, badgeColor }) => (
            <div
              key={title}
              className="rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg group relative overflow-hidden"
              style={{ background: '#1e1f2e', border: '1px solid #2a2b3d' }}
            >
              {/* Subtle glow */}
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-0 group-hover:opacity-10 transition-opacity blur-2xl pointer-events-none"
                style={{ background: color }}
              />
              <div className="relative flex items-start gap-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${color}15`, border: `1px solid ${color}30` }}
                >
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1.5">
                    <h3 className="font-semibold text-sm" style={{ color: '#e2e8f0' }}>{title}</h3>
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
                      style={{ background: `${badgeColor}20`, color: badgeColor, border: `1px solid ${badgeColor}30` }}
                    >
                      {badge}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: '#7c8099' }}>{description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Subscribe note */}
        <div
          className="rounded-2xl p-8 text-center"
          style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.15)' }}
        >
          <Clock className="w-8 h-8 mx-auto mb-3" style={{ color: '#f59e0b' }} />
          <h3 className="font-bold text-lg mb-2" style={{ color: '#e2e8f0' }}>Stay in the loop</h3>
          <p className="text-sm max-w-md mx-auto" style={{ color: '#7c8099' }}>
            Features are prioritized based on real student feedback. Use the <span style={{ color: '#f59e0b' }}>feedback button</span> at the bottom right to vote for features or suggest new ones.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
