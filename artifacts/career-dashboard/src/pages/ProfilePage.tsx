import React from 'react';
import { useUser } from '@clerk/react';
import {
  UserCircle, CalendarDays, TrendingUp, Trophy, Layers,
  Flame, CheckCircle2, BarChart3, Code2
} from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import {
  computeDsaStats, computeModuleStats, computeReadinessScore,
  computeStudyStreak, computeProjectStats
} from '../lib/computed';

function StatCard({ icon: Icon, label, value, color }: { icon: any; label: string; value: string | number; color: string }) {
  return (
    <div className="rounded-xl p-4 flex items-center gap-3" style={{ background: '#252637', border: '1px solid #3a3b52' }}>
      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${color}20` }}>
        <Icon className="w-4 h-4" style={{ color }} />
      </div>
      <div>
        <div className="text-lg font-bold leading-none" style={{ color: '#e2e8f0' }}>{value}</div>
        <div className="text-xs mt-0.5" style={{ color: '#7c8099' }}>{label}</div>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const { user } = useUser();
  const { state } = useDashboard();

  const dsaStats = computeDsaStats(state.dsa || []);
  const moduleStats = computeModuleStats(state.modules || {});
  const readiness = computeReadinessScore(state);
  const streak = computeStudyStreak(state.dailyLog || []);
  const projectStats = computeProjectStats(state.projects || []);

  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : 'N/A';

  const displayName = user?.firstName
    ? `${user.firstName}${user.lastName ? ' ' + user.lastName : ''}`
    : user?.emailAddresses?.[0]?.emailAddress?.split('@')[0] || 'User';

  const email = user?.emailAddresses?.[0]?.emailAddress || '';

  return (
    <div className="p-6 md:p-8 max-w-3xl mx-auto">

      {/* Page header */}
      <div className="flex items-center gap-3 mb-8">
        <UserCircle className="w-6 h-6" style={{ color: '#f59e0b' }} />
        <h1 className="text-2xl font-bold" style={{ color: '#e2e8f0' }}>My Profile</h1>
      </div>

      {/* Profile card */}
      <div
        className="rounded-2xl p-6 mb-6 flex flex-col sm:flex-row items-center sm:items-start gap-5"
        style={{ background: '#1e1f2e', border: '1px solid #2a2b3d' }}
      >
        {/* Avatar */}
        <div className="shrink-0">
          {user?.imageUrl ? (
            <img
              src={user.imageUrl}
              alt="Profile"
              className="w-20 h-20 rounded-2xl object-cover"
              style={{ border: '2px solid #3a3b52' }}
            />
          ) : (
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold"
              style={{ background: 'rgba(245,158,11,0.15)', color: '#f59e0b', border: '2px solid rgba(245,158,11,0.3)' }}
            >
              {displayName[0]?.toUpperCase()}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 text-center sm:text-left">
          <h2 className="text-xl font-bold mb-0.5" style={{ color: '#e2e8f0' }}>{displayName}</h2>
          {email && <p className="text-sm mb-3" style={{ color: '#7c8099' }}>{email}</p>}
          <div className="flex flex-wrap justify-center sm:justify-start gap-2">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
              style={{ background: 'rgba(245,158,11,0.1)', color: '#f59e0b', border: '1px solid rgba(245,158,11,0.2)' }}
            >
              <CalendarDays className="w-3 h-3" />
              Joined {joinedDate}
            </span>
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
              style={{ background: 'rgba(34,197,94,0.1)', color: '#22c55e', border: '1px solid rgba(34,197,94,0.2)' }}
            >
              <CheckCircle2 className="w-3 h-3" />
              Active
            </span>
          </div>
        </div>

        {/* Readiness score */}
        <div className="shrink-0 text-center">
          <div className="text-3xl font-bold" style={{ color: readiness >= 70 ? '#22c55e' : readiness >= 40 ? '#f59e0b' : '#ef4444' }}>
            {readiness}%
          </div>
          <div className="text-xs mt-0.5" style={{ color: '#7c8099' }}>Readiness Score</div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        <StatCard icon={Flame} label="Study Streak" value={`${streak} days`} color="#f97316" />
        <StatCard icon={Code2} label="DSA Completed" value={`${dsaStats.done}/${dsaStats.total}`} color="#f59e0b" />
        <StatCard icon={Layers} label="Modules Completed" value={`${moduleStats.completedModules}/${moduleStats.totalModules}`} color="#6366f1" />
        <StatCard icon={TrendingUp} label="Module Topics Done" value={`${moduleStats.done}/${moduleStats.total}`} color="#10b981" />
        <StatCard icon={BarChart3} label="Projects" value={projectStats.total} color="#3b82f6" />
        <StatCard icon={Trophy} label="Readiness" value={`${readiness}%`} color="#f59e0b" />
      </div>

      {/* Progress bars */}
      <div className="rounded-2xl p-5 space-y-4" style={{ background: '#1e1f2e', border: '1px solid #2a2b3d' }}>
        <h3 className="font-semibold text-sm mb-4" style={{ color: '#e2e8f0' }}>Overall Progress</h3>
        {[
          { label: 'DSA', value: dsaStats.total ? Math.round((dsaStats.done / dsaStats.total) * 100) : 0, color: '#f59e0b' },
          { label: 'Web Dev Modules', value: moduleStats.total ? Math.round((moduleStats.done / moduleStats.total) * 100) : 0, color: '#6366f1' },
          { label: 'Placement Readiness', value: readiness, color: '#10b981' },
        ].map(({ label, value, color }) => (
          <div key={label}>
            <div className="flex justify-between text-xs mb-1.5" style={{ color: '#9aa5ce' }}>
              <span>{label}</span>
              <span>{value}%</span>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ background: '#2a2b3d' }}>
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: `${value}%`, background: color }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Future: profile picture placeholder note */}
      <p className="text-center text-xs mt-6" style={{ color: '#565f89' }}>
        Profile picture synced from your Google account · Custom avatars coming soon
      </p>
    </div>
  );
}
