export default function Slide06Track() {
  return (
    <div style={{width:"100vw",height:"100vh",overflow:"hidden",backgroundColor:"#1A1B26",fontFamily:"'Inter',sans-serif",display:"flex",color:"#C0CAF5",position:"relative"}}>
      <div style={{width:"22vw",height:"100vh",borderRight:"1px solid rgba(255,255,255,0.05)",padding:"5vh 3vw",display:"flex",flexDirection:"column",flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",gap:"0.8vw",marginBottom:"5vh"}}>
          <div style={{width:"1.3vw",height:"1.3vw",backgroundColor:"#7AA2F7",borderRadius:"0.3vw",flexShrink:0}} />
          <div style={{fontSize:"0.95vw",fontWeight:700,color:"#FFFFFF",fontFamily:"'DM Mono',monospace"}}>career.dashboard</div>
        </div>
        <div style={{fontSize:"0.72vw",fontWeight:600,color:"#565F89",textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:"1.2vh"}}>Navigate</div>
        <div style={{display:"flex",flexDirection:"column",gap:"0.9vh",marginBottom:"2.8vh"}}>
          <div style={{fontSize:"0.82vw",color:"#C0CAF5",opacity:0.6}}>Dashboard</div>
        </div>
        <div style={{fontSize:"0.72vw",fontWeight:600,color:"#565F89",textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:"1.2vh"}}>Learn</div>
        <div style={{display:"flex",flexDirection:"column",gap:"0.9vh",marginBottom:"2.8vh"}}>
          <div style={{fontSize:"0.82vw",color:"#C0CAF5",opacity:0.6}}>DSA · C++ · HTML · CSS</div>
          <div style={{fontSize:"0.82vw",color:"#C0CAF5",opacity:0.6}}>JS · React · Node.js</div>
          <div style={{fontSize:"0.82vw",color:"#C0CAF5",opacity:0.6}}>Express · MongoDB · Git</div>
        </div>
        <div style={{fontSize:"0.72vw",fontWeight:600,color:"#565F89",textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:"1.2vh"}}>Track</div>
        <div style={{display:"flex",flexDirection:"column",gap:"0.9vh",marginBottom:"2.8vh"}}>
          <div style={{fontSize:"0.82vw",color:"#7AA2F7",fontWeight:500,display:"flex",alignItems:"center",gap:"0.7vw"}}>
            <span style={{width:"3px",height:"0.9vw",backgroundColor:"#7AA2F7",borderRadius:"2px",marginLeft:"-3vw",flexShrink:0}} />
            Problems
          </div>
          <div style={{fontSize:"0.82vw",color:"#C0CAF5",opacity:0.6}}>DSA Log · Web Dev Log</div>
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

      <div style={{flex:1,padding:"8vh 6vw",display:"flex",flexDirection:"column",position:"relative"}}>
        <div style={{fontSize:"0.88vw",color:"#7AA2F7",textTransform:"uppercase",letterSpacing:"0.08em",fontWeight:600,marginBottom:"1.8vh"}}>Track</div>
        <h1 style={{fontSize:"4.5vw",fontWeight:700,color:"#FFFFFF",margin:"0 0 2vh 0",letterSpacing:"-0.02em"}}>Logs, Problems &amp; Calendar</h1>
        <p style={{fontSize:"1.3vw",color:"#9AA5CE",lineHeight:1.55,maxWidth:"42vw",margin:"0 0 4vh 0"}}>
          A complete daily tracking system that captures every study session, problem, and streak automatically.
        </p>

        <div style={{display:"flex",flexDirection:"column",gap:"2.8vh",maxWidth:"50vw"}}>
          <div style={{display:"flex",alignItems:"flex-start",gap:"2vw"}}>
            <div style={{width:"2.8vw",height:"2.8vw",borderRadius:"50%",backgroundColor:"rgba(122,162,247,0.1)",display:"flex",alignItems:"center",justifyContent:"center",color:"#7AA2F7",fontSize:"1.1vw",fontWeight:700,flexShrink:0}}>1</div>
            <div>
              <div style={{fontSize:"1.3vw",color:"#FFFFFF",fontWeight:600,marginBottom:"0.6vh"}}>Daily DSA Log</div>
              <div style={{fontSize:"1.05vw",color:"#9AA5CE",lineHeight:1.5}}>Log lecture number, topic, hours studied, problems solved, confidence rating, mistakes made, and next target per session.</div>
            </div>
          </div>
          <div style={{display:"flex",alignItems:"flex-start",gap:"2vw"}}>
            <div style={{width:"2.8vw",height:"2.8vw",borderRadius:"50%",backgroundColor:"rgba(158,206,106,0.1)",display:"flex",alignItems:"center",justifyContent:"center",color:"#9ECE6A",fontSize:"1.1vw",fontWeight:700,flexShrink:0}}>2</div>
            <div>
              <div style={{fontSize:"1.3vw",color:"#FFFFFF",fontWeight:600,marginBottom:"0.6vh"}}>Problems Tracker</div>
              <div style={{fontSize:"1.05vw",color:"#9AA5CE",lineHeight:1.5}}>Capture platform, difficulty, topic, time taken, hints used, optimal solution learned, and revision flag — per problem.</div>
            </div>
          </div>
          <div style={{display:"flex",alignItems:"flex-start",gap:"2vw"}}>
            <div style={{width:"2.8vw",height:"2.8vw",borderRadius:"50%",backgroundColor:"rgba(224,175,104,0.1)",display:"flex",alignItems:"center",justifyContent:"center",color:"#E0AF68",fontSize:"1.1vw",fontWeight:700,flexShrink:0}}>3</div>
            <div>
              <div style={{fontSize:"1.3vw",color:"#FFFFFF",fontWeight:600,marginBottom:"0.6vh"}}>Daily Web Dev Log</div>
              <div style={{fontSize:"1.05vw",color:"#9AA5CE",lineHeight:1.5}}>Track the project worked on, hours spent, confidence, key learning, and mistakes per web dev session alongside DSA logs.</div>
            </div>
          </div>
          <div style={{display:"flex",alignItems:"flex-start",gap:"2vw"}}>
            <div style={{width:"2.8vw",height:"2.8vw",borderRadius:"50%",backgroundColor:"rgba(255,158,100,0.1)",display:"flex",alignItems:"center",justifyContent:"center",color:"#FF9E64",fontSize:"1.1vw",fontWeight:700,flexShrink:0}}>4</div>
            <div>
              <div style={{fontSize:"1.3vw",color:"#FFFFFF",fontWeight:600,marginBottom:"0.6vh"}}>Streak Engine &amp; Calendar</div>
              <div style={{fontSize:"1.05vw",color:"#9AA5CE",lineHeight:1.5}}>Consecutive study days computed across all log sources. Calendar heatmap with event markers and month-over-month navigation.</div>
            </div>
          </div>
        </div>

        <div style={{marginTop:"auto",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{fontSize:"0.9vw",color:"#565F89",fontWeight:500}}>06</div>
          <div style={{fontSize:"0.78vw",color:"#565F89"}}>career.dashboard · College Project</div>
        </div>
      </div>
    </div>
  );
}
