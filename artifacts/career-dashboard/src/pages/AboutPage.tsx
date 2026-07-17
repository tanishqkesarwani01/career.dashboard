import React from 'react';
import {
  Target, Heart, Lightbulb, Rocket, Users, BookOpen,
  Code2, BarChart3, Trophy, Globe, ArrowRight, Sparkles
} from 'lucide-react';
import { Link } from 'wouter';
import { Footer } from '../components/Footer';

const SECTIONS = [
  {
    icon: BookOpen, color: '#f59e0b',
    title: 'What is career.dashboard?',
    content: `career.dashboard is a personal career management tool built specifically for CS students preparing for internships and placements. It consolidates every aspect of your preparation — DSA, web development, project tracking, internship applications, and more — into a single, focused workspace.`,
  },
  {
    icon: Users, color: '#6366f1',
    title: 'Who is it for?',
    content: `It's built for CS undergraduates who are serious about landing software engineering roles. Whether you're in your first year building fundamentals or in your final year preparing for campus placements, career.dashboard adapts to your stage of the journey.`,
  },
  {
    icon: Lightbulb, color: '#10b981',
    title: 'Why was it built?',
    content: `Most students track their progress across spreadsheets, Notion pages, and scattered notes. The friction of maintaining multiple tools leads to inconsistency. career.dashboard was built to eliminate that friction — one place, one habit, one dashboard.`,
  },
];

const FUTURE = [
  { icon: Sparkles, label: 'AI Study Coach', color: '#f59e0b' },
  { icon: Globe, label: 'Cloud Sync', color: '#6366f1' },
  { icon: BarChart3, label: 'Weekly Reports', color: '#10b981' },
  { icon: Code2, label: 'GitHub Integration', color: '#3b82f6' },
];

export default function AboutPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col" style={{ background: '#1a1b26', color: '#e2e8f0' }}>
      <div className="flex-1 max-w-4xl mx-auto w-full px-6 py-12">

        {/* Header */}
        <div className="mb-12">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-4"
            style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', color: '#f59e0b' }}
          >
            <Heart className="w-3 h-3" />
            About
          </div>
          <h1 className="text-4xl font-bold mb-3" style={{ color: '#ffffff' }}>About career.dashboard</h1>
          <p className="text-lg max-w-2xl" style={{ color: '#7c8099' }}>
            A personal, offline-first career tracker built for students who take their placement preparation seriously.
          </p>
        </div>

        {/* Info sections */}
        <div className="space-y-6 mb-16">
          {SECTIONS.map(({ icon: Icon, color, title, content }) => (
            <div
              key={title}
              className="rounded-2xl p-6"
              style={{ background: '#1e1f2e', border: '1px solid #2a2b3d' }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                  style={{ background: `${color}15`, border: `1px solid ${color}30` }}
                >
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <div>
                  <h2 className="font-bold text-lg mb-2" style={{ color: '#e2e8f0' }}>{title}</h2>
                  <p className="text-sm leading-relaxed" style={{ color: '#9aa5ce' }}>{content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
          <div className="rounded-2xl p-6" style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)' }}>
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-5 h-5" style={{ color: '#f59e0b' }} />
              <h3 className="font-bold" style={{ color: '#f59e0b' }}>Mission</h3>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: '#9aa5ce' }}>
              To give every CS student a structured, distraction-free environment to track their learning and preparation — making consistency the default, not the exception.
            </p>
          </div>
          <div className="rounded-2xl p-6" style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)' }}>
            <div className="flex items-center gap-2 mb-3">
              <Rocket className="w-5 h-5" style={{ color: '#6366f1' }} />
              <h3 className="font-bold" style={{ color: '#6366f1' }}>Vision</h3>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: '#9aa5ce' }}>
              To become the go-to placement preparation companion for CS students — evolving from a personal tracker into an intelligent career coach powered by AI.
            </p>
          </div>
        </div>

        {/* Future Goals */}
        <div className="mb-12">
          <h2 className="font-bold text-xl mb-6" style={{ color: '#e2e8f0' }}>Future Goals</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {FUTURE.map(({ icon: Icon, label, color }) => (
              <div
                key={label}
                className="rounded-xl p-4 flex flex-col items-center text-center gap-2"
                style={{ background: '#1e1f2e', border: '1px solid #2a2b3d' }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: `${color}20` }}
                >
                  <Icon className="w-4 h-4" style={{ color }} />
                </div>
                <p className="text-xs font-medium" style={{ color: '#9aa5ce' }}>{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 text-center">
            <Link href="/coming-soon">
              <span className="inline-flex items-center gap-1.5 text-sm font-medium cursor-pointer transition-colors hover:text-amber-300" style={{ color: '#f59e0b' }}>
                See full roadmap <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>

        {/* Builder credit */}
        <div
          className="rounded-2xl p-6 text-center"
          style={{ background: '#1e1f2e', border: '1px solid #2a2b3d' }}
        >
          <p className="text-sm mb-1" style={{ color: '#7c8099' }}>Built with ❤️ by</p>
          <p className="text-xl font-bold" style={{ color: '#e2e8f0' }}>Tanishq Kesarwani</p>
          <p className="text-sm mt-1" style={{ color: '#565f89' }}>CS Student · Full-Stack Developer</p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
