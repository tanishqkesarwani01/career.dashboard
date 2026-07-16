export default function Slide04Navigation() {
  return (
    <div style={{width:"100vw",height:"100vh",overflow:"hidden",backgroundColor:"#1A1B26",fontFamily:"'Inter',sans-serif",display:"flex",color:"#C0CAF5",position:"relative"}}>
      {/* Sidebar */}
      <div style={{width:"22vw",height:"100vh",borderRight:"1px solid rgba(255,255,255,0.05)",padding:"5vh 3vw",display:"flex",flexDirection:"column",flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",gap:"0.8vw",marginBottom:"5vh"}}>
          <div style={{width:"1.3vw",height:"1.3vw",backgroundColor:"#7AA2F7",borderRadius:"0.3vw",flexShrink:0}} />
          <div style={{fontSize:"0.95vw",fontWeight:700,color:"#FFFFFF",fontFamily:"'DM Mono',monospace"}}>career.dashboard</div>
        </div>
        <div style={{fontSize:"0.72vw",fontWeight:600,color:"#565F89",textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:"1.2vh"}}>Navigate</div>
        <div style={{display:"flex",flexDirection:"column",gap:"0.9vh",marginBottom:"2.8vh"}}>
          <div style={{fontSize:"0.82vw",color:"#7AA2F7",fontWeight:500,display:"flex",alignItems:"center",gap:"0.7vw"}}>
            <span style={{width:"3px",height:"0.9vw",backgroundColor:"#7AA2F7",borderRadius:"2px",marginLeft:"-3vw",flexShrink:0}} />
            Dashboard
          </div>
        </div>
        <div style={{fontSize:"0.72vw",fontWeight:600,color:"#565F89",textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:"1.2vh"}}>Learn</div>
        <div style={{display:"flex",flexDirection:"column",gap:"0.9vh",marginBottom:"2.8vh"}}>
          <div style={{fontSize:"0.82vw",color:"#C0CAF5",opacity:0.6}}>DSA · C++ · HTML · CSS</div>
          <div style={{fontSize:"0.82vw",color:"#C0CAF5",opacity:0.6}}>JS · React · Node.js</div>
          <div style={{fontSize:"0.82vw",color:"#C0CAF5",opacity:0.6}}>Express · MongoDB · Git</div>
        </div>
        <div style={{fontSize:"0.72vw",fontWeight:600,color:"#565F89",textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:"1.2vh"}}>Track</div>
        <div style={{display:"flex",flexDirection:"column",gap:"0.9vh",marginBottom:"2.8vh"}}>
          <div style={{fontSize:"0.82vw",color:"#C0CAF5",opacity:0.6}}>Problems · Logs</div>
          <div style={{fontSize:"0.82vw",color:"#C0CAF5",opacity:0.6}}>Notes · Calendar</div>
        </div>
        <div style={{fontSize:"0.72vw",fontWeight:600,color:"#565F89",textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:"1.2vh"}}>Career</div>
        <div style={{display:"flex",flexDirection:"column",gap:"0.9vh",marginBottom:"2.8vh"}}>
          <div style={{fontSize:"0.82vw",color:"#C0CAF5",opacity:0.6}}>Projects · Internship</div>
          <div style={{fontSize:"0.82vw",color:"#C0CAF5",opacity:0.6}}>Core CS · Checklists</div>
        </div>
        <div style={{fontSize:"0.72vw",fontWeight:600,color:"#565F89",textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:"1.2vh"}}>Review</div>
        <div style={{display:"flex",flexDirection:"column",gap:"0.9vh"}}>
          <div style={{fontSize:"0.82vw",color:"#C0CAF5",opacity:0.6}}>Analytics · Achievements</div>
        </div>
        <div style={{marginTop:"auto",fontSize:"0.68vw",color:"#565F89"}}>v2026 · React + Vite</div>
      </div>

      {/* Main */}
      <div style={{flex:1,padding:"8vh 6vw",display:"flex",flexDirection:"column",position:"relative"}}>
        <div style={{fontSize:"0.88vw",color:"#7AA2F7",textTransform:"uppercase",letterSpacing:"0.08em",fontWeight:600,marginBottom:"1.8vh"}}>Architecture</div>
        <h1 style={{fontSize:"4.5vw",fontWeight:700,color:"#FFFFFF",margin:"0 0 2vh 0",letterSpacing:"-0.02em"}}>Navigation Architecture</h1>
        <p style={{fontSize:"1.3vw",color:"#9AA5CE",lineHeight:1.55,maxWidth:"44vw",margin:"0 0 3.5vh 0"}}>
          29 pages in 5 navigation groups — replacing a 20-tab horizontal scroll bar with a structured sidebar.
        </p>

        <div style={{display:"flex",gap:"3vw",flex:1,minHeight:0}}>
          {/* Code block */}
          <div style={{flex:1,backgroundColor:"#16161E",borderRadius:"0.6vw",padding:"2.5vh 2.5vw",border:"1px solid rgba(255,255,255,0.05)",fontFamily:"'DM Mono',monospace",fontSize:"0.88vw",lineHeight:1.7,color:"#C0CAF5",overflow:"hidden"}}>
            <div style={{color:"#7AA2F7",marginBottom:"0.3vh"}}>src/pages/</div>
            <div><span style={{color:"#565F89"}}>├── </span><span style={{color:"#9ECE6A"}}>Dashboard.tsx</span><span style={{color:"#565F89"}}>        — overview &amp; placement readiness</span></div>
            <div style={{marginTop:"0.5vh",color:"#565F89"}}>│</div>
            <div style={{marginTop:"0.5vh"}}><span style={{color:"#565F89"}}>├── </span><span style={{color:"#E0AF68"}}>learn/</span></div>
            <div style={{paddingLeft:"1.5vw"}}><span style={{color:"#565F89"}}>├── </span><span style={{color:"#9ECE6A"}}>DsaPage.tsx</span><span style={{color:"#565F89"}}>     — 28 topics + spaced revision</span></div>
            <div style={{paddingLeft:"1.5vw"}}><span style={{color:"#565F89"}}>└── </span><span style={{color:"#9ECE6A"}}>ModulePage.tsx</span><span style={{color:"#565F89"}}>  — 10 modules: C++ → Git</span></div>
            <div style={{marginTop:"0.5vh",color:"#565F89"}}>│</div>
            <div style={{marginTop:"0.5vh"}}><span style={{color:"#565F89"}}>├── </span><span style={{color:"#E0AF68"}}>track/</span></div>
            <div style={{paddingLeft:"1.5vw"}}><span style={{color:"#565F89"}}>├── </span><span style={{color:"#9ECE6A"}}>Problems.tsx</span><span style={{color:"#565F89"}}>    — coding problem log</span></div>
            <div style={{paddingLeft:"1.5vw"}}><span style={{color:"#565F89"}}>├── </span><span style={{color:"#9ECE6A"}}>DailyLog.tsx</span><span style={{color:"#565F89"}}>    — DSA &amp; web dev entries</span></div>
            <div style={{paddingLeft:"1.5vw"}}><span style={{color:"#565F89"}}>└── </span><span style={{color:"#9ECE6A"}}>Calendar.tsx</span><span style={{color:"#565F89"}}>    — streak heatmap &amp; events</span></div>
            <div style={{marginTop:"0.5vh",color:"#565F89"}}>│</div>
            <div style={{marginTop:"0.5vh"}}><span style={{color:"#565F89"}}>├── </span><span style={{color:"#E0AF68"}}>career/</span></div>
            <div style={{paddingLeft:"1.5vw"}}><span style={{color:"#565F89"}}>├── </span><span style={{color:"#9ECE6A"}}>Projects.tsx</span><span style={{color:"#565F89"}}>    — status, links &amp; ratings</span></div>
            <div style={{paddingLeft:"1.5vw"}}><span style={{color:"#565F89"}}>├── </span><span style={{color:"#9ECE6A"}}>Internships.tsx</span><span style={{color:"#565F89"}}>  — Applied → Offer pipeline</span></div>
            <div style={{paddingLeft:"1.5vw"}}><span style={{color:"#565F89"}}>├── </span><span style={{color:"#9ECE6A"}}>CoreCS.tsx</span><span style={{color:"#565F89"}}>      — 7 subjects × topic tables</span></div>
            <div style={{paddingLeft:"1.5vw"}}><span style={{color:"#565F89"}}>└── </span><span style={{color:"#9ECE6A"}}>Checklists.tsx</span><span style={{color:"#565F89"}}>  — resume, portfolio, skills</span></div>
            <div style={{marginTop:"0.5vh",color:"#565F89"}}>│</div>
            <div style={{marginTop:"0.5vh"}}><span style={{color:"#565F89"}}>└── </span><span style={{color:"#E0AF68"}}>review/</span></div>
            <div style={{paddingLeft:"1.5vw"}}><span style={{color:"#565F89"}}>├── </span><span style={{color:"#9ECE6A"}}>Analytics.tsx</span><span style={{color:"#565F89"}}>   — SVG charts &amp; readiness</span></div>
            <div style={{paddingLeft:"1.5vw"}}><span style={{color:"#565F89"}}>└── </span><span style={{color:"#9ECE6A"}}>Achievements.tsx</span><span style={{color:"#565F89"}}> — 11 milestone badges</span></div>
          </div>

          {/* Stats column */}
          <div style={{display:"flex",flexDirection:"column",gap:"1.8vh",width:"14vw",flexShrink:0}}>
            <div style={{backgroundColor:"rgba(122,162,247,0.08)",border:"1px solid rgba(122,162,247,0.15)",borderRadius:"0.5vw",padding:"2vh 1.5vw",textAlign:"center"}}>
              <div style={{fontSize:"2.8vw",fontWeight:700,color:"#7AA2F7",lineHeight:1}}>5</div>
              <div style={{fontSize:"0.82vw",color:"#9AA5CE",marginTop:"0.5vh"}}>nav groups</div>
            </div>
            <div style={{backgroundColor:"rgba(158,206,106,0.08)",border:"1px solid rgba(158,206,106,0.15)",borderRadius:"0.5vw",padding:"2vh 1.5vw",textAlign:"center"}}>
              <div style={{fontSize:"2.8vw",fontWeight:700,color:"#9ECE6A",lineHeight:1}}>29</div>
              <div style={{fontSize:"0.82vw",color:"#9AA5CE",marginTop:"0.5vh"}}>total pages</div>
            </div>
            <div style={{backgroundColor:"rgba(224,175,104,0.08)",border:"1px solid rgba(224,175,104,0.15)",borderRadius:"0.5vw",padding:"2vh 1.5vw",textAlign:"center"}}>
              <div style={{fontSize:"2.8vw",fontWeight:700,color:"#E0AF68",lineHeight:1}}>0</div>
              <div style={{fontSize:"0.82vw",color:"#9AA5CE",marginTop:"0.5vh"}}>page reloads</div>
            </div>
          </div>
        </div>

        <div style={{marginTop:"2vh",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{fontSize:"0.9vw",color:"#565F89",fontWeight:500}}>04</div>
          <div style={{fontSize:"0.78vw",color:"#565F89"}}>career.dashboard · College Project</div>
        </div>
      </div>
    </div>
  );
}
