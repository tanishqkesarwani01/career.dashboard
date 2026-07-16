export default function Slide03Solution() {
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
        <div style={{fontSize:"0.88vw",color:"#7AA2F7",textTransform:"uppercase",letterSpacing:"0.08em",fontWeight:600,marginBottom:"1.8vh"}}>Solution</div>
        <h1 style={{fontSize:"4.5vw",fontWeight:700,color:"#FFFFFF",margin:"0 0 2vh 0",letterSpacing:"-0.02em"}}>The Solution</h1>
        <p style={{fontSize:"1.3vw",color:"#9AA5CE",lineHeight:1.55,maxWidth:"42vw",margin:"0 0 4vh 0"}}>
          One dashboard replacing notebooks, spreadsheets, and 20 browser tabs — with zero backend required.
        </p>

        <div style={{display:"flex",flexDirection:"column",gap:"2vh",maxWidth:"52vw"}}>
          <div style={{display:"flex",alignItems:"center",padding:"2vh 2vw",backgroundColor:"rgba(158,206,106,0.08)",border:"1px solid rgba(158,206,106,0.18)",borderRadius:"0.5vw"}}>
            <div style={{fontSize:"1vw",fontWeight:700,color:"#9ECE6A",marginRight:"1.5vw",fontFamily:"'DM Mono',monospace",flexShrink:0,width:"6vw"}}>UNIFIED</div>
            <div>
              <div style={{fontSize:"1.1vw",color:"#FFFFFF",fontWeight:600,marginBottom:"0.4vh"}}>One app for all 29 tracking pages</div>
              <div style={{fontSize:"0.95vw",color:"#9AA5CE"}}>Replaces a 20-tab horizontal scroll bar with a structured sidebar in 5 groups.</div>
            </div>
          </div>
          <div style={{display:"flex",alignItems:"center",padding:"2vh 2vw",backgroundColor:"rgba(122,162,247,0.08)",border:"1px solid rgba(122,162,247,0.18)",borderRadius:"0.5vw"}}>
            <div style={{fontSize:"1vw",fontWeight:700,color:"#7AA2F7",marginRight:"1.5vw",fontFamily:"'DM Mono',monospace",flexShrink:0,width:"6vw"}}>OFFLINE</div>
            <div>
              <div style={{fontSize:"1.1vw",color:"#FFFFFF",fontWeight:600,marginBottom:"0.4vh"}}>Zero backend — data lives in the browser</div>
              <div style={{fontSize:"0.95vw",color:"#9AA5CE"}}>All state stored in localStorage with auto-save every 400ms and full JSON export.</div>
            </div>
          </div>
          <div style={{display:"flex",alignItems:"center",padding:"2vh 2vw",backgroundColor:"rgba(224,175,104,0.08)",border:"1px solid rgba(224,175,104,0.18)",borderRadius:"0.5vw"}}>
            <div style={{fontSize:"1vw",fontWeight:700,color:"#E0AF68",marginRight:"1.5vw",fontFamily:"'DM Mono',monospace",flexShrink:0,width:"6vw"}}>SMART</div>
            <div>
              <div style={{fontSize:"1.1vw",color:"#FFFFFF",fontWeight:600,marginBottom:"0.4vh"}}>Spaced repetition keeps revision on track</div>
              <div style={{fontSize:"0.95vw",color:"#9AA5CE"}}>Five revision checkpoints per DSA topic — Day 1, 3, 7, 15, and 30 — surface due items daily.</div>
            </div>
          </div>
          <div style={{display:"flex",alignItems:"center",padding:"2vh 2vw",backgroundColor:"rgba(255,158,100,0.08)",border:"1px solid rgba(255,158,100,0.18)",borderRadius:"0.5vw"}}>
            <div style={{fontSize:"1vw",fontWeight:700,color:"#FF9E64",marginRight:"1.5vw",fontFamily:"'DM Mono',monospace",flexShrink:0,width:"6vw"}}>PRIVATE</div>
            <div>
              <div style={{fontSize:"1.1vw",color:"#FFFFFF",fontWeight:600,marginBottom:"0.4vh"}}>Data never leaves the device</div>
              <div style={{fontSize:"0.95vw",color:"#9AA5CE"}}>Export the full state as JSON anytime. Import to restore. No accounts, no cloud, no data collection.</div>
            </div>
          </div>
        </div>

        <div style={{marginTop:"auto",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{fontSize:"0.9vw",color:"#565F89",fontWeight:500}}>03</div>
          <div style={{fontSize:"0.78vw",color:"#565F89"}}>career.dashboard · College Project</div>
        </div>
      </div>
    </div>
  );
}
