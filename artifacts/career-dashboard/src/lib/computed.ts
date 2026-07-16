import { REVISION_INTERVALS } from "../data/defaults";

export function getPercentage(done: number, total: number) {
  if (total === 0) return 0;
  return Math.round((done / total) * 100);
}

export function computeStats(items: any[], doneCondition: (item: any) => boolean) {
  const total = items.length;
  const done = items.filter(doneCondition).length;
  return { total, done, pct: getPercentage(done, total) };
}

export function computeDsaStats(dsa: any[]) {
  return computeStats(dsa, (t) => t.completed);
}

export function computeModuleStats(moduleItems: any[]) {
  return computeStats(moduleItems, (t) => t.completed);
}

export function computeProjectStats(projects: any[]) {
  return computeStats(projects, (p) => p.status === "Completed");
}

export function computeGithubStats(repos: any[]) {
  if (!repos.length) return { total: 0, done: 0, pct: 0 };
  let score = 0;
  repos.forEach((r) => {
    if (r.readme) score += 0.5;
    if (r.liveDemo) score += 0.5;
  });
  return { total: repos.length, done: score, pct: getPercentage(score, repos.length) };
}

export function computeResumeStats(resumes: any[]) {
  if (!resumes.length) return { total: 0, done: 0, pct: 0 };
  const latest = resumes[0]; // Assuming first is latest or sort them
  let pct = 0;
  if (latest.reviewStatus === "Approved") pct = 100;
  else if (latest.reviewStatus === "Reviewed") pct = 66;
  else if (latest.reviewStatus === "Needs Edits") pct = 33;
  return { total: resumes.length, done: 0, pct };
}

export function computePortfolioStats(portfolio: any[]) {
  return computeStats(portfolio, (p) => p.completed);
}

export function computeChecklistStats(items: any[]) {
  return computeStats(items, (i) => i.completed);
}

export function computeReadinessScore(state: any) {
  const dsaPct = computeDsaStats(state.dsa).pct;
  
  const webModules = ['html', 'css', 'js', 'react', 'node', 'express', 'mongo', 'gitgithub'];
  let webSum = 0;
  webModules.forEach(m => {
    webSum += computeModuleStats(state.modules[m] || []).pct;
  });
  const webDevAvg = webSum / webModules.length;

  const projPct = computeProjectStats(state.projects).pct;
  const gitPct = computeGithubStats(state.githubRepos).pct;
  const resPct = computeResumeStats(state.resume).pct;
  
  const corecsKeys = Object.keys(state.corecs);
  let csSum = 0;
  corecsKeys.forEach(k => {
    csSum += computeModuleStats(state.corecs[k] || []).pct;
  });
  const corecsAvg = corecsKeys.length ? csSum / corecsKeys.length : 0;

  const readinessPct = (dsaPct * 0.3) + (webDevAvg * 0.15) + (projPct * 0.2) + (gitPct * 0.1) + (resPct * 0.1) + (corecsAvg * 0.15);
  return Math.round(readinessPct);
}

export function computeStudyStreak(state: any) {
  const dates = new Set<string>();
  state.dailyLog.forEach((l: any) => dates.add(l.date));
  state.webDevDailyLog.forEach((l: any) => dates.add(l.date));
  state.problems.forEach((p: any) => dates.add(p.date));
  
  const sortedDates = Array.from(dates).sort().reverse();
  if (!sortedDates.length) return 0;
  
  let streak = 0;
  let currentDate = new Date();
  // Normalize current date
  currentDate.setHours(0, 0, 0, 0);

  // Check if today or yesterday is the first date
  const firstLogDate = new Date(sortedDates[0]);
  firstLogDate.setHours(0, 0, 0, 0);
  
  const diffDays = Math.floor((currentDate.getTime() - firstLogDate.getTime()) / (1000 * 3600 * 24));
  
  if (diffDays > 1) return 0;

  let checkDate = new Date(sortedDates[0]);
  checkDate.setHours(0,0,0,0);
  
  for (let i = 0; i < sortedDates.length; i++) {
    const logDate = new Date(sortedDates[i]);
    logDate.setHours(0, 0, 0, 0);
    
    if (checkDate.getTime() === logDate.getTime()) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }
  
  return streak;
}

export function getDueRevisions(dsa: any[]) {
  const today = new Date();
  today.setHours(0,0,0,0);
  const due: any[] = [];

  dsa.forEach(topic => {
    if (!topic.completed || !topic.dateLearned) return;
    const learnedDate = new Date(topic.dateLearned);
    learnedDate.setHours(0,0,0,0);

    for (let i = 0; i < REVISION_INTERVALS.length; i++) {
      const interval = REVISION_INTERVALS[i];
      if (!topic[interval.field]) {
        const dueDate = new Date(learnedDate);
        dueDate.setDate(dueDate.getDate() + interval.day);
        if (dueDate <= today) {
          due.push({
            id: topic.id,
            name: topic.name,
            revField: interval.field,
            day: interval.day,
            dueDate: dueDate.toISOString().split('T')[0]
          });
        }
        break; // Only show the earliest pending revision
      }
    }
  });

  return due;
}
