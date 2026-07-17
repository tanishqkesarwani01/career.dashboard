import React, { createContext, useContext, useEffect, useReducer, useRef } from 'react';
import { getInitialState } from '../data/defaults';

type Action = 
  | { type: 'SET_STATE'; payload: any }
  | { type: 'RESET_STATE' }
  | { type: 'UPDATE_PROFILE'; payload: any }
  | { type: 'UPDATE_DSA_TOPIC'; id: string; payload: any }
  | { type: 'ADD_DSA_TOPIC'; payload: any }
  | { type: 'DELETE_DSA_TOPIC'; id: string }
  | { type: 'UPDATE_MODULE_TOPIC'; module: string; id: string; payload: any }
  | { type: 'ADD_MODULE_TOPIC'; module: string; payload: any }
  | { type: 'DELETE_MODULE_TOPIC'; module: string; id: string }
  | { type: 'UPDATE_CORECS_TOPIC'; subject: string; id: string; payload: any }
  | { type: 'ADD_CORECS_TOPIC'; subject: string; payload: any }
  | { type: 'DELETE_CORECS_TOPIC'; subject: string; id: string }
  | { type: 'ADD_PROBLEM'; payload: any }
  | { type: 'UPDATE_PROBLEM'; id: string; payload: any }
  | { type: 'DELETE_PROBLEM'; id: string }
  | { type: 'ADD_DAILY_LOG'; payload: any }
  | { type: 'UPDATE_DAILY_LOG'; id: string; payload: any }
  | { type: 'DELETE_DAILY_LOG'; id: string }
  | { type: 'ADD_WEBDEV_LOG'; payload: any }
  | { type: 'UPDATE_WEBDEV_LOG'; id: string; payload: any }
  | { type: 'DELETE_WEBDEV_LOG'; id: string }
  | { type: 'ADD_PROJECT'; payload: any }
  | { type: 'UPDATE_PROJECT'; id: string; payload: any }
  | { type: 'DELETE_PROJECT'; id: string }
  | { type: 'UPDATE_CHECKLIST'; listName: string; id: string; payload: any }
  | { type: 'ADD_LIST_ITEM'; listName: string; payload: any }
  | { type: 'UPDATE_LIST_ITEM'; listName: string; id: string; payload: any }
  | { type: 'DELETE_LIST_ITEM'; listName: string; id: string }
  | { type: 'UPDATE_THEME'; theme: 'light' | 'dark' };

function reducer(state: any, action: Action) {
  switch (action.type) {
    case 'SET_STATE':
      return action.payload;
    case 'RESET_STATE':
      return getInitialState();
    case 'UPDATE_PROFILE':
      return { ...state, profile: { ...state.profile, ...action.payload } };
    case 'UPDATE_DSA_TOPIC':
      return { ...state, dsa: state.dsa.map((t: any) => t.id === action.id ? { ...t, ...action.payload } : t) };
    case 'ADD_DSA_TOPIC':
      return { ...state, dsa: [...state.dsa, action.payload] };
    case 'DELETE_DSA_TOPIC':
      return { ...state, dsa: state.dsa.filter((t: any) => t.id !== action.id) };
    case 'UPDATE_MODULE_TOPIC':
      return { ...state, modules: { ...state.modules, [action.module]: state.modules[action.module].map((t: any) => t.id === action.id ? { ...t, ...action.payload } : t) } };
    case 'ADD_MODULE_TOPIC':
      return { ...state, modules: { ...state.modules, [action.module]: [...state.modules[action.module], action.payload] } };
    case 'DELETE_MODULE_TOPIC':
      return { ...state, modules: { ...state.modules, [action.module]: state.modules[action.module].filter((t: any) => t.id !== action.id) } };
    case 'UPDATE_CORECS_TOPIC':
      return { ...state, corecs: { ...state.corecs, [action.subject]: state.corecs[action.subject].map((t: any) => t.id === action.id ? { ...t, ...action.payload } : t) } };
    case 'ADD_CORECS_TOPIC':
      return { ...state, corecs: { ...state.corecs, [action.subject]: [...state.corecs[action.subject], action.payload] } };
    case 'DELETE_CORECS_TOPIC':
      return { ...state, corecs: { ...state.corecs, [action.subject]: state.corecs[action.subject].filter((t: any) => t.id !== action.id) } };
    case 'ADD_PROBLEM':
      return { ...state, problems: [...state.problems, action.payload] };
    case 'UPDATE_PROBLEM':
      return { ...state, problems: state.problems.map((p: any) => p.id === action.id ? { ...p, ...action.payload } : p) };
    case 'DELETE_PROBLEM':
      return { ...state, problems: state.problems.filter((p: any) => p.id !== action.id) };
    case 'ADD_DAILY_LOG':
      return { ...state, dailyLog: [...state.dailyLog, action.payload] };
    case 'UPDATE_DAILY_LOG':
      return { ...state, dailyLog: state.dailyLog.map((l: any) => l.id === action.id ? { ...l, ...action.payload } : l) };
    case 'DELETE_DAILY_LOG':
      return { ...state, dailyLog: state.dailyLog.filter((l: any) => l.id !== action.id) };
    case 'ADD_WEBDEV_LOG':
      return { ...state, webDevDailyLog: [...state.webDevDailyLog, action.payload] };
    case 'UPDATE_WEBDEV_LOG':
      return { ...state, webDevDailyLog: state.webDevDailyLog.map((l: any) => l.id === action.id ? { ...l, ...action.payload } : l) };
    case 'DELETE_WEBDEV_LOG':
      return { ...state, webDevDailyLog: state.webDevDailyLog.filter((l: any) => l.id !== action.id) };
    case 'ADD_PROJECT':
      return { ...state, projects: [...state.projects, action.payload] };
    case 'UPDATE_PROJECT':
      return { ...state, projects: state.projects.map((p: any) => p.id === action.id ? { ...p, ...action.payload } : p) };
    case 'DELETE_PROJECT':
      return { ...state, projects: state.projects.filter((p: any) => p.id !== action.id) };
    case 'UPDATE_CHECKLIST':
      return { ...state, [action.listName]: state[action.listName].map((i: any) => i.id === action.id ? { ...i, ...action.payload } : i) };
    case 'ADD_LIST_ITEM':
      return { ...state, [action.listName]: [...state[action.listName], action.payload] };
    case 'UPDATE_LIST_ITEM':
      return { ...state, [action.listName]: state[action.listName].map((i: any) => i.id === action.id ? { ...i, ...action.payload } : i) };
    case 'DELETE_LIST_ITEM':
      return { ...state, [action.listName]: state[action.listName].filter((i: any) => i.id !== action.id) };
    case 'UPDATE_THEME':
      return { ...state, settings: { ...state.settings, theme: action.theme } };
    default:
      return state;
  }
}

const DashboardContext = createContext<any>(null);

interface DashboardProviderProps {
  children: React.ReactNode;
  userId: string;
}

export function DashboardProvider({ children, userId }: DashboardProviderProps) {
  // Each user gets their own isolated localStorage key
  const storageKey = `careerDashboardState_${userId}`;

  const [state, dispatch] = useReducer(reducer, null, () => {
    try {
      const local = localStorage.getItem(storageKey);
      if (local) return JSON.parse(local);
    } catch (e) {
      console.error('Failed to load dashboard state:', e);
    }
    return getInitialState();
  });

  const [saveStatus, setSaveStatus] = React.useState<'idle' | 'saving' | 'saved'>('idle');
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setSaveStatus('saving');
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      localStorage.setItem(storageKey, JSON.stringify(state));
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 400);

    // Apply theme
    if (state.settings?.theme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
    }
  }, [state, storageKey]);

  // When RESET_STATE is dispatched, also clear localStorage immediately
  const wrappedDispatch = (action: Action) => {
    if (action.type === 'RESET_STATE') {
      localStorage.removeItem(storageKey);
    }
    dispatch(action);
  };

  return (
    <DashboardContext.Provider value={{ state, dispatch: wrappedDispatch, saveStatus }}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error('useDashboard must be used within DashboardProvider');
  return ctx;
}
