import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import {
  Code2, BarChart3, Trophy, CalendarDays, Briefcase, TrendingUp,
  BookOpen, Target, ArrowRight, CheckCircle2, Globe, Database,
  ChevronDown, Zap, Shield, Users, Star, BrainCircuit, NotebookPen
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { Footer } from '../components/Footer';

const FEATURES = [
  {
    icon: Code2, title: 'DSA Tracker',
    description: 'Track 28+ DSA topics with a spaced-repetition revision engine. Know exactly what to revise and when.',
    gradient: 'from-amber-500/20 to-orange-500/10', accent: '#f59e0b',
  },
  {
    icon: Globe, title: 'Web Dev Modules',
    description: '10 structured modules from HTML to MongoDB. Build full-stack skills systematically with progress indicators.',
    gradient: 'from-indigo-500/20 to-purple-500/10', accent: '#6366f1',
  },
  {
    icon: BarChart3, title: 'Analytics',
    description: 'Visual progress charts, study streaks, and a placement readiness score so you always know where you stand.',
    gradient: 'from-emerald-500/20 to-teal-500/10', accent: '#10b981',
  },
  {
    icon: Trophy, title: 'Achievements',
    description: 'Gamified milestones that celebrate consistency. Unlock badges as you reach study and skill targets.',
    gradient: 'from-yellow-500/20 to-amber-500/10', accent: '#f59e0b',
  },
  {
    icon: CalendarDays, title: 'Planner & Calendar',
    description: 'Plan study sessions, track deadlines, and schedule revisions so you never miss an important date.',
    gradient: 'from-pink-500/20 to-rose-500/10', accent: '#ec4899',
  },
  {
    icon: Briefcase, title: 'Internship Pipeline',
    description: 'Track every application, follow-up, and interview stage. Stay organized through the entire hiring process.',
    gradient: 'from-blue-500/20 to-cyan-500/10', accent: '#3b82f6',
  },
  {
    icon: BrainCircuit, title: 'Core CS',
    description: 'OS, DBMS, CN, OOP — all mapped out. Track your theoretical knowledge alongside practical skills.',
    gradient: 'from-violet-500/20 to-purple-500/10', accent: '#8b5cf6',
  },
  {
    icon: NotebookPen, title: 'Daily Logs',
    description: 'Log study hours, problems solved, and topics covered every day. Build the habit of consistent tracking.',
    gradient: 'from-teal-500/20 to-green-500/10', accent: '#14b8a6',
  },
];

const STATS = [
  { value: '28+', label: 'DSA Topics' },
  { value: '10', label: 'Web Modules' },
  { value: '100%', label: 'Local & Private' },
  { value: 'Free', label: 'Forever' },
];

export default function LandingPage() {
  const [, setLocation] = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-[100dvh] flex flex-col" style={{ background: '#1a1b26', color: '#e2e8f0' }}>

      {/* ── Sticky Nav ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(26,27,38,0.9)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid #2a2b3d' : '1px solid transparent',
        }}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Logo size="sm" showText />
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLocation('/sign-in')}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-white/10"
              style={{ color: '#9aa5ce' }}
            >
              Sign in
            </button>
            <button
              onClick={() => setLocation('/sign-up')}
              className="px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:opacity-90 hover:shadow-lg hover:shadow-amber-500/20"
              style={{ background: '#f59e0b', color: '#1a1b26' }}
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative flex flex-col items-center justify-center min-h-[100dvh] px-6 pt-16 text-center overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 30%, rgba(245,158,11,0.08) 0%, transparent 70%)' }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            backgroundImage: `linear-gradient(rgba(245,158,11,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.05) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Badge */}
        <div
          className="relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium mb-8 animate-fade-in"
          style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.25)', color: '#f59e0b' }}
        >
          <Zap className="w-3 h-3" />
          Your Personal Career Management Dashboard
        </div>

        {/* Logo mark */}
        <div className="relative mb-6">
          <Logo size="xl" />
        </div>

        {/* Headline */}
        <h1 className="relative text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4 max-w-3xl leading-tight" style={{ fontFamily: "'DM Mono', monospace" }}>
          <span style={{ color: '#ffffff' }}>career</span>
          <span style={{ color: '#f59e0b' }}>.</span>
          <span style={{ color: '#ffffff' }}>dashboard</span>
        </h1>

        <p className="relative text-lg md:text-xl mb-3 max-w-2xl leading-relaxed" style={{ color: '#9aa5ce' }}>
          Track your learning, organize your goals, monitor your progress, and stay consistent throughout your career journey.
        </p>
        <p className="relative text-sm mb-10" style={{ color: '#565f89' }}>
          All your data stays in your browser — no backend, no cloud, 100% private.
        </p>

        {/* CTA Buttons */}
        <div className="relative flex flex-col sm:flex-row gap-3 mb-12">
          <button
            onClick={() => setLocation('/sign-up')}
            className="group px-8 py-3.5 rounded-xl font-semibold text-base transition-all hover:opacity-90 hover:shadow-xl hover:shadow-amber-500/25 hover:-translate-y-0.5 flex items-center justify-center gap-2"
            style={{ background: '#f59e0b', color: '#1a1b26' }}
          >
            Get Started — It's Free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={scrollToFeatures}
            className="px-8 py-3.5 rounded-xl font-semibold text-base transition-all hover:bg-white/10 flex items-center justify-center gap-2"
            style={{ background: '#252637', color: '#e2e8f0', border: '1px solid #3a3b52' }}
          >
            Learn More
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>

        {/* Stats row */}
        <div className="relative flex flex-wrap justify-center gap-8 mb-12">
          {STATS.map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-2xl font-bold" style={{ color: '#f59e0b' }}>{value}</div>
              <div className="text-xs mt-0.5" style={{ color: '#565f89' }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToFeatures}
          className="relative animate-bounce opacity-40 hover:opacity-80 transition-opacity"
          aria-label="Scroll to features"
        >
          <ChevronDown className="w-6 h-6" style={{ color: '#9aa5ce' }} />
        </button>
      </section>

      {/* ── Features Grid ── */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-4"
              style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', color: '#f59e0b' }}
            >
              <Star className="w-3 h-3" />
              Everything you need
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#ffffff' }}>
              Built for CS students <br />
              <span style={{ color: '#f59e0b' }}>serious about placement</span>
            </h2>
            <p className="text-base max-w-xl mx-auto" style={{ color: '#7c8099' }}>
              From DSA preparation to internship tracking — every tool you need to land your dream role, all in one dashboard.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map(({ icon: Icon, title, description, gradient, accent }) => (
              <div
                key={title}
                className={`relative rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group`}
                style={{
                  background: '#1e1f2e',
                  border: '1px solid #2a2b3d',
                }}
              >
                {/* Gradient overlay on hover */}
                <div
                  className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br ${gradient}`}
                />
                <div className="relative">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${accent}15`, border: `1px solid ${accent}30` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: accent }} />
                  </div>
                  <h3 className="font-semibold text-sm mb-2" style={{ color: '#e2e8f0' }}>{title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: '#7c8099' }}>{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Section ── */}
      <section className="py-20 px-6" style={{ background: '#1e1f2e' }}>
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: '100% Private', desc: 'All data lives in your browser. No servers, no accounts, no tracking.', color: '#10b981' },
              { icon: Zap, title: 'Always Fast', desc: 'No network requests for your data. Instant load, instant save, works offline.', color: '#f59e0b' },
              { icon: Users, title: 'Multi-account', desc: 'Each Google account gets isolated data. Share the device, not your progress.', color: '#6366f1' },
            ].map(({ icon: Icon, title, desc, color }) => (
              <div
                key={title}
                className="rounded-xl p-5 flex gap-4"
                style={{ background: '#252637', border: '1px solid #3a3b52' }}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: `${color}20` }}
                >
                  <Icon className="w-4 h-4" style={{ color }} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-1" style={{ color: '#e2e8f0' }}>{title}</h4>
                  <p className="text-xs leading-relaxed" style={{ color: '#7c8099' }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-24 px-6 text-center relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(245,158,11,0.06) 0%, transparent 70%)' }}
        />
        <div className="relative max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#ffffff' }}>
            Ready to take control of <br />
            <span style={{ color: '#f59e0b' }}>your career journey?</span>
          </h2>
          <p className="mb-8 text-base" style={{ color: '#7c8099' }}>
            Join students who are tracking their path to placement — consistently.
          </p>
          <button
            onClick={() => setLocation('/sign-up')}
            className="group px-10 py-4 rounded-xl font-bold text-base transition-all hover:opacity-90 hover:shadow-2xl hover:shadow-amber-500/30 hover:-translate-y-0.5 inline-flex items-center gap-2"
            style={{ background: '#f59e0b', color: '#1a1b26' }}
          >
            Start for Free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <p className="mt-4 text-xs" style={{ color: '#565f89' }}>
            No credit card · No backend · Sign in with Google
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
