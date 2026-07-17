import React, { useEffect, useState } from 'react';
import { LayoutDashboard, Code2, BarChart3, Trophy, CalendarDays, X, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from './Logo';

const STEPS = [
  {
    icon: LayoutDashboard,
    title: 'Dashboard',
    description: 'Your command center. See your readiness score, study streak, and today\'s focus all at a glance.',
    color: '#f59e0b',
  },
  {
    icon: Code2,
    title: 'Tracking',
    description: 'Log DSA topics, web dev modules, daily study hours, and problems solved. Everything in one place.',
    color: '#6366f1',
  },
  {
    icon: BarChart3,
    title: 'Analytics',
    description: 'Visual charts of your progress over time. Know your strengths and where to focus next.',
    color: '#10b981',
  },
  {
    icon: Trophy,
    title: 'Achievements',
    description: 'Earn milestones as you progress. Gamified rewards keep you motivated and consistent.',
    color: '#f59e0b',
  },
  {
    icon: CalendarDays,
    title: 'Calendar',
    description: 'Plan study sessions, track events, and schedule revisions so you never miss a beat.',
    color: '#ec4899',
  },
];

interface WelcomeModalProps {
  userId: string;
}

export function WelcomeModal({ userId }: WelcomeModalProps) {
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const key = `hasSeenWelcome_${userId}`;
    if (!localStorage.getItem(key)) {
      setVisible(true);
    }
  }, [userId]);

  const dismiss = () => {
    localStorage.setItem(`hasSeenWelcome_${userId}`, '1');
    setVisible(false);
  };

  if (!visible) return null;

  const current = STEPS[step];
  const Icon = current.icon;
  const isLast = step === STEPS.length - 1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(6px)' }}
    >
      <div
        className="w-full max-w-md rounded-2xl shadow-2xl overflow-hidden"
        style={{ background: '#1e1f2e', border: '1px solid #3a3b52' }}
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-4 flex items-start justify-between">
          <Logo size="sm" showText />
          <button
            onClick={dismiss}
            aria-label="Close welcome modal"
            className="w-7 h-7 rounded-md flex items-center justify-center transition-colors hover:bg-white/10"
            style={{ color: '#7c8099' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Welcome heading */}
        {step === 0 && (
          <div className="px-6 pb-2">
            <h2 className="text-xl font-bold" style={{ color: '#e2e8f0' }}>Welcome to career.dashboard! 👋</h2>
            <p className="text-sm mt-1" style={{ color: '#7c8099' }}>
              Let's give you a quick tour of the key features.
            </p>
          </div>
        )}

        {/* Step content */}
        <div className="px-6 py-5">
          <div
            className="rounded-xl p-5 flex flex-col items-center text-center"
            style={{ background: '#252637', border: '1px solid #3a3b52' }}
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
              style={{ background: `${current.color}20`, border: `1px solid ${current.color}40` }}
            >
              <Icon className="w-7 h-7" style={{ color: current.color }} />
            </div>
            <h3 className="font-bold text-lg mb-2" style={{ color: '#e2e8f0' }}>{current.title}</h3>
            <p className="text-sm leading-relaxed" style={{ color: '#9aa5ce' }}>{current.description}</p>
          </div>
        </div>

        {/* Step dots */}
        <div className="flex justify-center gap-1.5 pb-2">
          {STEPS.map((_, i) => (
            <button
              key={i}
              onClick={() => setStep(i)}
              aria-label={`Go to step ${i + 1}`}
              className="rounded-full transition-all"
              style={{
                width: i === step ? 20 : 8,
                height: 8,
                background: i === step ? '#f59e0b' : '#3a3b52',
              }}
            />
          ))}
        </div>

        {/* Actions */}
        <div className="px-6 pb-6 pt-2 flex gap-3">
          {step > 0 && (
            <Button
              variant="ghost"
              onClick={() => setStep(step - 1)}
              className="flex-1"
              style={{ color: '#7c8099' }}
            >
              Back
            </Button>
          )}
          {isLast ? (
            <Button
              onClick={dismiss}
              className="flex-1 font-semibold"
              style={{ background: '#f59e0b', color: '#1a1b26' }}
            >
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Get Started
            </Button>
          ) : (
            <Button
              onClick={() => setStep(step + 1)}
              className="flex-1 font-semibold"
              style={{ background: '#f59e0b', color: '#1a1b26' }}
            >
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
