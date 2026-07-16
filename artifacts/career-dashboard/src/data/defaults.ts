import { z } from "zod";

export const RAW_DSA = [
  ["Arrays","Easy","High"],["Strings","Easy","High"],["Searching","Easy","High"],["Sorting","Easy","High"],
  ["Recursion","Medium","High"],["Backtracking","Hard","Medium"],["Linked List","Medium","High"],
  ["Stack","Easy","High"],["Queue","Easy","Medium"],["Deque","Medium","Medium"],
  ["HashMap","Medium","High"],["Heap","Medium","High"],["Trie","Hard","Medium"],
  ["BST","Medium","High"],["Binary Tree","Medium","High"],["Graph","Hard","High"],
  ["Greedy","Medium","Medium"],["Dynamic Programming","Hard","High"],
  ["Bit Manipulation","Medium","Medium"],["STL","Medium","High"],
  ["Segment Tree","Hard","Low"],["Disjoint Set","Hard","Low"],
  ["Sliding Window","Medium","High"],["Two Pointer","Medium","High"],
  ["Prefix Sum","Easy","Medium"],["Binary Search","Medium","High"],
  ["Monotonic Stack","Hard","Medium"],["Priority Queue","Medium","Medium"]
];

export const MODULE_TOPICS: Record<string, string[]> = {
  cpp: ["Variables & Data Types","Operators","Conditional Statements","Loops","Functions","Pointers","References","Arrays (language feature)","Strings (std::string)","Structures","Classes & OOP","Templates","STL (vector, map, set, queue, stack, priority_queue)","File Handling","Exception Handling","Memory Management","Namespaces","Preprocessor","Modern C++ (auto, lambda, smart pointers, etc.)"],
  html: ["Document Structure","Semantic Elements","Text Formatting Tags","Links & Navigation","Images & Media","Tables","Forms & Inputs","Form Validation","Audio & Video","Meta Tags & SEO","Accessibility (ARIA)","Iframes","Web Storage (localStorage/sessionStorage)","Canvas & SVG Basics","HTML5 APIs (Geolocation, Drag & Drop)"],
  css: ["Selectors & Specificity","Box Model","Positioning","Flexbox","Grid","Typography & Fonts","Colors & Backgrounds","Transitions","Animations","Transform","Responsive Design & Media Queries","Pseudo-classes & Pseudo-elements","CSS Variables","Z-index & Stacking Context","Sass/SCSS Basics"],
  js: ["Variables","Functions","Scope","Closures","Objects","Arrays","DOM","BOM","Events","ES6","Promises","Fetch","Async Await","OOP","Modules","Error Handling","Storage","Timers","Projects"],
  react: ["JSX","Components","Props","State","Hooks","Context API","Routing","Redux","API","Forms","Optimization","Authentication","Projects","Deployment"],
  node: ["Node Basics & Runtime","Modules (CommonJS/ES)","NPM & Package Management","File System (fs)","Path Module","Events & EventEmitter","HTTP Module","Streams & Buffers","Middleware Concept","Async Patterns in Node","Environment Variables","Error Handling","Debugging Node Apps","Building a REST API"],
  express: ["Setting Up Express","Routing","Middleware","Request & Response Objects","Route Params & Query Strings","Error Handling Middleware","Serving Static Files","Templating Engines (EJS)","RESTful API Design","Authentication (JWT/Sessions)","File Uploads (Multer)","CORS","Connecting to Databases","Deployment"],
  mongo: ["NoSQL vs SQL","Documents & Collections","CRUD Operations","Schema Design","Mongoose Basics","Data Modeling & Relationships","Indexes","Aggregation Pipeline","Validation","Querying & Filtering","Connecting to Node/Express","Atlas (Cloud Setup)","Transactions","Backup & Security Basics"],
  gitgithub: ["Git Basics (init, add, commit)","Branching & Merging","Status / Log / Diff","Remote Repositories","Push & Pull","Pull Requests","Merge Conflicts","Rebasing",".gitignore","GitHub Profile & README","GitHub Issues & Projects","Forking & Cloning","GitHub Actions (CI/CD Basics)","Collaboration Workflow"]
};

export const CORECS_TOPICS: Record<string, string[]> = {
  dbms: ["ER Model","Relational Model","Normalization (1NF–BCNF)","Keys (Primary/Foreign/Candidate)","SQL Basics","Joins","Transactions & ACID","Concurrency Control","Indexing","Query Optimization","Views","Stored Procedures & Triggers","NoSQL Basics"],
  os: ["Process vs Thread","Process Scheduling","CPU Scheduling Algorithms","Memory Management","Paging & Segmentation","Virtual Memory","Deadlocks","Synchronization (Semaphores/Mutex)","File Systems","I/O Management","Disk Scheduling"],
  cn: ["OSI Model","TCP/IP Model","IP Addressing & Subnetting","TCP vs UDP","HTTP/HTTPS","DNS","Routing Algorithms","Congestion Control","Network Security Basics","Sockets","Application Layer Protocols"],
  oop: ["Classes & Objects","Encapsulation","Abstraction","Inheritance","Polymorphism","Constructors & Destructors","Interfaces vs Abstract Classes","Method Overloading/Overriding","SOLID Principles","Design Patterns Basics"],
  sysdesign: ["Scalability Basics","Load Balancing","Caching","Database Sharding","CAP Theorem","Microservices vs Monolith","Message Queues","API Design (REST/GraphQL)","Rate Limiting","High-Level Design Practice","Low-Level Design Practice"],
  sql: ["SELECT & Filtering","Joins (Inner/Outer/Self)","Aggregate Functions","GROUP BY & HAVING","Subqueries","Window Functions","Indexes","Views","Stored Procedures","Transactions","Query Optimization"],
  aptitude: ["Number System","Percentages","Profit & Loss","Time & Work","Time Speed & Distance","Permutations & Combinations","Probability","Ratio & Proportion","Averages","Logical Reasoning","Verbal Ability","Data Interpretation"]
};

export const PORTFOLIO_ITEMS = [
  "Domain / Hosting Set Up","Homepage / Landing Section","About Me Section","Projects Showcase","Skills Section",
  "Resume Download Link","Contact Form / Info","Responsive Design (Mobile-Friendly)","Custom Styling / Branding",
  "SEO Basics (meta tags, title)","Deployed Live (public URL)","Social / GitHub Links",
  "Dark / Light Mode (optional)","Performance Optimized","Analytics Added (optional)"
];

export const INTERVIEW_ITEMS = [
  "Resume-Based Q&A Prep","Project Deep-Dive Prep","DSA Mock Interview","System Design Mock Interview",
  "Behavioral Questions (STAR Method)","Company Research","Mock Interview with Peer/Mentor",
  "Whiteboard / Online Judge Practice","Common CS Fundamentals Q&A","Salary Negotiation Basics",
  "Questions to Ask the Interviewer","Dress & Logistics Prep"
];

export const SOFT_ITEMS = [
  "Communication Skills","Public Speaking Practice","Group Discussion Practice","Teamwork & Collaboration",
  "Time Management","Email / Professional Writing","LinkedIn Profile Optimization","Networking Basics",
  "Conflict Resolution","Leadership Experience"
];

export const PLACEMENTPREP_ITEMS = [
  "Updated Resume Ready","Portfolio Live & Linked","LinkedIn Updated","Target Companies List Made",
  "Aptitude Practice Done","Mock Placement Test Taken","Reference List Prepared",
  "Offer Comparison Criteria Defined","Interview Wardrobe Ready","Placement Cell Registration Done"
];

export const CORECS_SUBJECTS = [
  {id:"dbms", name:"DBMS"},{id:"os", name:"Operating System"},{id:"cn", name:"Computer Networks"},
  {id:"oop", name:"OOP"},{id:"sysdesign", name:"System Design"},{id:"sql", name:"SQL"},{id:"aptitude", name:"Aptitude"}
];

export const REVISION_INTERVALS = [
  {field:"rev1",day:1},
  {field:"rev2",day:3},
  {field:"rev3",day:7},
  {field:"rev4",day:15},
  {field:"rev5",day:30}
];

export function generateId(prefix: string) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`;
}

export function freshDsaTopics() {
  return RAW_DSA.map((row, i) => ({
    id: `dsa_${i}`,
    name: row[0],
    difficulty: row[1],
    importance: row[2],
    completed: false,
    lecture: "",
    dateLearned: "",
    confidence: "Medium",
    practiceQs: 0,
    rev1: false,
    rev2: false,
    rev3: false,
    rev4: false,
    rev5: false,
    notes: ""
  }));
}

export function freshModuleTopics(moduleKey: string) {
  return (MODULE_TOPICS[moduleKey] || []).map((topic, i) => ({
    id: `${moduleKey}_${i}`,
    name: topic,
    completed: false,
    practice: false,
    miniProject: false,
    revision: false,
    confidence: "Medium",
    notes: ""
  }));
}

export function freshCoreCsTopics(subjectId: string) {
  return (CORECS_TOPICS[subjectId] || []).map((topic, i) => ({
    id: `${subjectId}_${i}`,
    name: topic,
    completed: false,
    practice: false,
    revision: false,
    confidence: "Medium",
    notes: ""
  }));
}

export function defaultProjects() {
  return [
    {id: generateId('proj'), name:"Portfolio",category:"Personal",difficulty:"Easy",status:"Completed",technologies:"HTML, CSS",learning:"Built structure and layout",improvements:"",priority:"Medium",rating:"4", githubLink:"",liveLink:"",startDate:"",completionDate:"",timeInvested:""},
    {id: generateId('proj'), name:"Amazon Clone",category:"E-commerce",difficulty:"Medium",status:"In Progress",technologies:"HTML, CSS, JavaScript",learning:"",improvements:"Add cart, search filtering, dynamic rendering",priority:"High",rating:"3", githubLink:"",liveLink:"",startDate:"",completionDate:"",timeInvested:""},
    {id: generateId('proj'), name:"Netflix Clone",category:"Clone",difficulty:"Medium",status:"Planned",technologies:"",learning:"",improvements:"",priority:"Low",rating:"", githubLink:"",liveLink:"",startDate:"",completionDate:"",timeInvested:""},
    {id: generateId('proj'), name:"Weather App",category:"Utility",difficulty:"Easy",status:"Planned",technologies:"",learning:"",improvements:"",priority:"Low",rating:"", githubLink:"",liveLink:"",startDate:"",completionDate:"",timeInvested:""},
    {id: generateId('proj'), name:"Chat App",category:"Realtime",difficulty:"Hard",status:"Planned",technologies:"",learning:"",improvements:"",priority:"Low",rating:"", githubLink:"",liveLink:"",startDate:"",completionDate:"",timeInvested:""},
    {id: generateId('proj'), name:"Expense Tracker",category:"Utility",difficulty:"Medium",status:"Planned",technologies:"",learning:"",improvements:"",priority:"Low",rating:"", githubLink:"",liveLink:"",startDate:"",completionDate:"",timeInvested:""},
    {id: generateId('proj'), name:"E-commerce",category:"Full Stack",difficulty:"Hard",status:"Planned",technologies:"",learning:"",improvements:"",priority:"Medium",rating:"", githubLink:"",liveLink:"",startDate:"",completionDate:"",timeInvested:""},
    {id: generateId('proj'), name:"Blog",category:"Full Stack",difficulty:"Medium",status:"Planned",technologies:"",learning:"",improvements:"",priority:"Low",rating:"", githubLink:"",liveLink:"",startDate:"",completionDate:"",timeInvested:""},
    {id: generateId('proj'), name:"Task Manager",category:"Full Stack",difficulty:"Medium",status:"Planned",technologies:"",learning:"",improvements:"",priority:"Medium",rating:"", githubLink:"",liveLink:"",startDate:"",completionDate:"",timeInvested:""},
  ];
}

export function defaultPortfolio() {
  return PORTFOLIO_ITEMS.map((name, i) => ({
    id: `portfolio_${i}`,
    name,
    completed: false,
    notes: ""
  }));
}

export function getInitialState() {
  return {
    profile: { phase: "Web Development (JavaScript)", semester: "Set your semester", focus: "Finish JavaScript, then add cart & search logic to the Amazon Clone" },
    dsa: freshDsaTopics(),
    modules: {
      cpp: freshModuleTopics('cpp'),
      html: freshModuleTopics('html'),
      css: freshModuleTopics('css'),
      js: freshModuleTopics('js'),
      react: freshModuleTopics('react'),
      node: freshModuleTopics('node'),
      express: freshModuleTopics('express'),
      mongo: freshModuleTopics('mongo'),
      gitgithub: freshModuleTopics('gitgithub')
    },
    problems: [],
    dailyLog: [],
    webDevDailyLog: [],
    projects: defaultProjects(),
    githubRepos: [{id: generateId('repo'), repository:"amazon-clone", language:"JavaScript", stars:"0", commits:"0", issues:"0", status:"Active", lastUpdated:"", readme:false, liveDemo:false, contribution:""}],
    resume: [{id: generateId('res'), version:"v1", lastUpdated:"", projectsAdded:false, skillsAdded:false, certificationsAdded:false, reviewStatus:"Not Reviewed"}],
    portfolio: defaultPortfolio(),
    corecs: {
      dbms: freshCoreCsTopics('dbms'),
      os: freshCoreCsTopics('os'),
      cn: freshCoreCsTopics('cn'),
      oop: freshCoreCsTopics('oop'),
      sysdesign: freshCoreCsTopics('sysdesign'),
      sql: freshCoreCsTopics('sql'),
      aptitude: freshCoreCsTopics('aptitude')
    },
    notes: [],
    events: [],
    interview: INTERVIEW_ITEMS.map((name, i) => ({ id:`interview_${i}`, name, completed:false, notes:"" })),
    soft: SOFT_ITEMS.map((name, i) => ({ id:`soft_${i}`, name, completed:false, notes:"" })),
    placementPrep: PLACEMENTPREP_ITEMS.map((name, i) => ({ id:`placement_${i}`, name, completed:false, notes:"" })),
    internships: [],
    certifications: [],
    settings: { theme: "dark", lastBackupAt: "" }
  };
}
