import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { useDashboard } from '../context/DashboardContext';
import { cn } from '@/lib/utils';
import { 
  Menu, X, Sun, Moon, CheckCircle2, CircleDashed, LayoutDashboard, 
  Code2, Braces, FileJson, PaintBucket, FileCode2, Blocks, Server, ServerCog, Database, GitBranch,
  Target, PenTool, ClipboardList, BookOpen, CalendarDays,
  Briefcase, GraduationCap, Award, Cpu, MessagesSquare, Users, FileText, Globe, Github, Rocket,
  LineChart, Trophy, FilePlus2, LogOut, UserCircle, Info, Sparkles, HelpCircle, ScrollText
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useClerk, useUser } from '@clerk/react';

const NAV_GROUPS = [
  {
    label: null,
    items: [
      { id: 'dashboard', label: 'Dashboard', path: '/', icon: LayoutDashboard }
    ]
  },
  {
    label: 'LEARN',
    items: [
      { id: 'dsa', label: 'DSA', path: '/dsa', icon: Code2 },
      { id: 'cpp', label: 'C++', path: '/module/cpp', icon: Braces },
      { id: 'html', label: 'HTML', path: '/module/html', icon: FileJson },
      { id: 'css', label: 'CSS', path: '/module/css', icon: PaintBucket },
      { id: 'js', label: 'JavaScript', path: '/module/js', icon: FileCode2 },
      { id: 'react', label: 'React', path: '/module/react', icon: Blocks },
      { id: 'node', label: 'Node.js', path: '/module/node', icon: Server },
      { id: 'express', label: 'Express', path: '/module/express', icon: ServerCog },
      { id: 'mongo', label: 'MongoDB', path: '/module/mongo', icon: Database },
      { id: 'gitgithub', label: 'Git & GitHub', path: '/module/gitgithub', icon: GitBranch },
    ]
  },
  {
    label: 'TRACK',
    items: [
      { id: 'problems', label: 'Problems', path: '/problems', icon: Target },
      { id: 'dailylog', label: 'DSA Log', path: '/log/dsa', icon: PenTool },
      { id: 'webdevdailylog', label: 'Web Dev Log', path: '/log/webdev', icon: ClipboardList },
      { id: 'notes', label: 'Notes', path: '/notes', icon: BookOpen },
      { id: 'calendar', label: 'Calendar', path: '/calendar', icon: CalendarDays },
    ]
  },
  {
    label: 'CAREER',
    items: [
      { id: 'projects', label: 'Projects', path: '/projects', icon: Briefcase },
      { id: 'internships', label: 'Internship', path: '/internships', icon: GraduationCap },
      { id: 'certifications', label: 'Certifications', path: '/certifications', icon: Award },
      { id: 'corecs', label: 'Core CS', path: '/corecs', icon: Cpu },
      { id: 'interview', label: 'Interview Prep', path: '/interview', icon: MessagesSquare },
      { id: 'soft', label: 'Soft Skills', path: '/soft', icon: Users },
      { id: 'resume', label: 'Resume', path: '/resume', icon: FileText },
      { id: 'portfolio', label: 'Portfolio', path: '/portfolio', icon: Globe },
      { id: 'github', label: 'GitHub', path: '/github', icon: Github },
      { id: 'placement', label: 'Placement Prep', path: '/placement', icon: Rocket },
    ]
  },
  {
    label: 'REVIEW',
    items: [
      { id: 'weeklyreview', label: 'Weekly Review', path: '/weeklyreview', icon: FilePlus2 },
      { id: 'analytics', label: 'Analytics', path: '/analytics', icon: LineChart },
      { id: 'achievements', label: 'Achievements', path: '/achievements', icon: Trophy },
    ]
  },
  {
    label: 'MORE',
    items: [
      { id: 'profile', label: 'My Profile', path: '/profile', icon: UserCircle },
      { id: 'about', label: 'About', path: '/about', icon: Info },
      { id: 'coming-soon', label: "What's Coming", path: '/coming-soon', icon: Sparkles },
      { id: 'help', label: 'Help Center', path: '/help', icon: HelpCircle },
      { id: 'changelog', label: "What's New", path: '/changelog', icon: ScrollText },
    ]
  }
];

export function Sidebar() {
  const [location] = useLocation();
  const { state, dispatch, saveStatus } = useDashboard();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { signOut } = useClerk();
  const { user } = useUser();

  const theme = state.settings?.theme || 'dark';

  const toggleTheme = () => {
    dispatch({ type: 'UPDATE_THEME', theme: theme === 'dark' ? 'light' : 'dark' });
  };

  const closeMobile = () => setMobileOpen(false);

  const handleSignOut = () => {
    signOut({ redirectUrl: import.meta.env.BASE_URL || '/' });
  };

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border">
      <div className="flex items-center h-14 px-4 border-b border-sidebar-border shrink-0">
        <div className="flex items-center gap-2 font-mono font-bold tracking-tight text-lg">
          <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
          career.dashboard
        </div>
        <Button variant="ghost" size="icon" className="ml-auto md:hidden" onClick={closeMobile}>
          <X className="w-5 h-5" />
        </Button>
      </div>

      <ScrollArea className="flex-1 py-4">
        <div className="px-3 space-y-6">
          {NAV_GROUPS.map((group, idx) => (
            <div key={idx} className="space-y-1">
              {group.label && (
                <div className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                  {group.label}
                </div>
              )}
              {group.items.map((item) => {
                const isActive = location === item.path;
                const Icon = item.icon;
                return (
                  <Link key={item.id} href={item.path} onClick={closeMobile} className="block">
                    <div className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer",
                      isActive 
                        ? "bg-sidebar-primary/10 text-sidebar-primary" 
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    )}>
                      <Icon className={cn("w-4 h-4", isActive ? "text-sidebar-primary" : "text-muted-foreground")} />
                      {item.label}
                    </div>
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* User + controls footer */}
      <div className="border-t border-sidebar-border shrink-0">
        {/* User row */}
        {user && (
          <div className="flex items-center gap-2 px-4 py-3 border-b border-sidebar-border">
            {user.imageUrl ? (
              <img src={user.imageUrl} alt="avatar" className="w-7 h-7 rounded-full object-cover" />
            ) : (
              <div className="w-7 h-7 rounded-full bg-sidebar-primary/20 flex items-center justify-center text-xs font-bold text-sidebar-primary">
                {(user.firstName?.[0] || user.emailAddresses?.[0]?.emailAddress?.[0] || '?').toUpperCase()}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium truncate">{user.firstName || user.emailAddresses?.[0]?.emailAddress}</p>
              <p className="text-[10px] text-muted-foreground truncate">{user.emailAddresses?.[0]?.emailAddress}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0 text-muted-foreground hover:text-foreground"
              title="Sign out"
              onClick={handleSignOut}
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        )}
        {/* Theme + save status row */}
        <div className="p-4 flex items-center justify-between">
          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>
          <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
            {saveStatus === 'saving' && (
              <><CircleDashed className="w-3 h-3 animate-spin" /> saving...</>
            )}
            {saveStatus === 'saved' && (
              <><CheckCircle2 className="w-3 h-3 text-green-500" /> saved</>
            )}
            {saveStatus === 'idle' && (
              <><CheckCircle2 className="w-3 h-3 opacity-50" /> saved</>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-14 bg-sidebar border-b border-sidebar-border z-40 flex items-center px-4">
        <Button variant="ghost" size="icon" onClick={() => setMobileOpen(true)}>
          <Menu className="w-5 h-5 text-sidebar-foreground" />
        </Button>
        <div className="ml-4 font-mono font-bold tracking-tight text-lg text-sidebar-foreground flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
          career.dashboard
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-50 animate-in fade-in" 
          onClick={closeMobile} 
        />
      )}

      {/* Sidebar container */}
      <aside className={cn(
        "fixed top-0 bottom-0 left-0 z-50 w-64 md:w-[220px] transition-transform duration-300 ease-in-out bg-sidebar",
        mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        <SidebarContent />
      </aside>
    </>
  );
}
