import dashboardImg from '@assets/dashboard-screenshot-wide.jpg';

export default function Slide01Title() {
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
        <div style={{fontSize:"0.88vw",color:"#7AA2F7",textTransform:"uppercase",letterSpacing:"0.08em",fontWeight:600,marginBottom:"1.8vh"}}>Project Presentation · 2026</div>
        <h1 style={{fontSize:"4.5vw",fontWeight:700,color:"#FFFFFF",margin:"0 0 2vh 0",letterSpacing:"-0.02em",fontFamily:"'DM Mono',monospace"}}>career.dashboard</h1>
        <p style={{fontSize:"1.3vw",color:"#9AA5CE",lineHeight:1.55,maxWidth:"38vw",margin:"0 0 3.5vh 0"}}>
          A full-stack React web app for CS students to plan, track, and complete their journey from learning to placement.
        </p>
        <div style={{display:"flex",alignItems:"center",padding:"1.4vh 1.5vw",backgroundColor:"rgba(158,206,106,0.1)",border:"1px solid rgba(158,206,106,0.2)",borderRadius:"0.5vw",marginBottom:"3.5vh",width:"fit-content"}}>
          <div style={{fontSize:"0.95vw",fontWeight:700,color:"#9ECE6A",marginRight:"1.5vw",fontFamily:"'DM Mono',monospace"}}>REACT</div>
          <div style={{fontSize:"1.05vw",color:"#FFFFFF",fontFamily:"'DM Mono',monospace"}}>/artifacts/career-dashboard</div>
        </div>
        <div style={{display:"flex",gap:"2.5vw",alignItems:"flex-start",flex:1,minHeight:0}}>
          <div style={{flex:1,backgroundColor:"#16161E",borderRadius:"0.7vw",border:"1px solid rgba(255,255,255,0.05)",overflow:"hidden",display:"flex",flexDirection:"column"}}>
            <div style={{padding:"1vh 1.5vw",borderBottom:"1px solid rgba(255,255,255,0.06)",display:"flex",alignItems:"center",gap:"0.5vw",flexShrink:0}}>
              <div style={{width:"0.6vw",height:"0.6vw",backgroundColor:"#FF5F57",borderRadius:"50%"}} />
              <div style={{width:"0.6vw",height:"0.6vw",backgroundColor:"#FFBD2E",borderRadius:"50%"}} />
              <div style={{width:"0.6vw",height:"0.6vw",backgroundColor:"#28C840",borderRadius:"50%"}} />
              <div style={{fontSize:"0.7vw",color:"#565F89",marginLeft:"0.8vw",fontFamily:"'DM Mono',monospace"}}>career-dashboard — Live Preview</div>
            </div>
            <img src={dashboardImg} crossOrigin="anonymous" style={{width:"100%",display:"block",objectFit:"cover",objectPosition:"top center",flex:1,minHeight:0}} alt="Career Dashboard preview" />
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:"1.5vh",width:"15vw",flexShrink:0}}>
            <div style={{backgroundColor:"rgba(158,206,106,0.08)",border:"1px solid rgba(158,206,106,0.15)",borderRadius:"0.5vw",padding:"2vh 1.5vw"}}>
              <div style={{fontSize:"0.7vw",fontFamily:"'DM Mono',monospace",color:"#9ECE6A",marginBottom:"0.5vh"}}>PAGES</div>
              <div style={{fontSize:"2.8vw",fontWeight:700,color:"#FFFFFF",lineHeight:1}}>29</div>
              <div style={{fontSize:"0.8vw",color:"#9AA5CE",marginTop:"0.5vh"}}>total sections</div>
            </div>
            <div style={{backgroundColor:"rgba(122,162,247,0.08)",border:"1px solid rgba(122,162,247,0.15)",borderRadius:"0.5vw",padding:"2vh 1.5vw"}}>
              <div style={{fontSize:"0.7vw",fontFamily:"'DM Mono',monospace",color:"#7AA2F7",marginBottom:"0.5vh"}}>MODULES</div>
              <div style={{fontSize:"2.8vw",fontWeight:700,color:"#FFFFFF",lineHeight:1}}>10</div>
              <div style={{fontSize:"0.8vw",color:"#9AA5CE",marginTop:"0.5vh"}}>learning tracks</div>
            </div>
            <div style={{backgroundColor:"rgba(224,175,104,0.08)",border:"1px solid rgba(224,175,104,0.15)",borderRadius:"0.5vw",padding:"2vh 1.5vw"}}>
              <div style={{fontSize:"0.7vw",fontFamily:"'DM Mono',monospace",color:"#E0AF68",marginBottom:"0.5vh"}}>BACKEND</div>
              <div style={{fontSize:"2.8vw",fontWeight:700,color:"#FFFFFF",lineHeight:1}}>0</div>
              <div style={{fontSize:"0.8vw",color:"#9AA5CE",marginTop:"0.5vh"}}>servers required</div>
            </div>
          </div>
        </div>
        <div style={{marginTop:"2vh",display:"flex",justifyContent:"flex-end"}}>
          <div style={{fontSize:"0.78vw",color:"#565F89"}}>career.dashboard · College Project Presentation</div>
        </div>
      </div>
    </div>
  );
}
