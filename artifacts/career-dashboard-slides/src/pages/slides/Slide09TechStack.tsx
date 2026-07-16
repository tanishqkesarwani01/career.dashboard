export default function Slide09TechStack() {
  return (
    <div style={{width:"100vw",height:"100vh",overflow:"hidden",backgroundColor:"#1A1B26",fontFamily:"'Inter',sans-serif",display:"flex",color:"#C0CAF5",position:"relative"}}>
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

      <div style={{flex:1,padding:"8vh 6vw",display:"flex",flexDirection:"column",position:"relative"}}>
        <div style={{fontSize:"0.88vw",color:"#7AA2F7",textTransform:"uppercase",letterSpacing:"0.08em",fontWeight:600,marginBottom:"1.8vh"}}>Technical</div>
        <h1 style={{fontSize:"4.5vw",fontWeight:700,color:"#FFFFFF",margin:"0 0 2vh 0",letterSpacing:"-0.02em"}}>Technical Stack</h1>
        <p style={{fontSize:"1.3vw",color:"#9AA5CE",lineHeight:1.55,maxWidth:"42vw",margin:"0 0 3.5vh 0"}}>
          Modern, zero-dependency React — every technique used in the app is a skill taught in the curriculum itself.
        </p>

        <div style={{display:"flex",flexDirection:"column",gap:"2vh",maxWidth:"52vw"}}>
          <div style={{display:"flex",alignItems:"center",padding:"1.8vh 2vw",backgroundColor:"rgba(122,162,247,0.08)",border:"1px solid rgba(122,162,247,0.18)",borderRadius:"0.5vw"}}>
            <div style={{display:"flex",alignItems:"center",gap:"0.7vw",width:"16vw",flexShrink:0}}>
              <div style={{fontSize:"0.85vw",color:"#7AA2F7",fontFamily:"'DM Mono',monospace",fontWeight:700}}>GET</div>
              <div style={{fontSize:"0.95vw",color:"#7AA2F7",fontFamily:"'DM Mono',monospace"}}>/tech/react-vite</div>
            </div>
            <div style={{fontSize:"0.95vw",color:"#9AA5CE"}}>SPA scaffolded with Vite 5. Path aliasing, hot reload, and tree-shaking keep the dev loop fast and the bundle small.</div>
          </div>
          <div style={{display:"flex",alignItems:"center",padding:"1.8vh 2vw",backgroundColor:"rgba(158,206,106,0.08)",border:"1px solid rgba(158,206,106,0.18)",borderRadius:"0.5vw"}}>
            <div style={{display:"flex",alignItems:"center",gap:"0.7vw",width:"16vw",flexShrink:0}}>
              <div style={{fontSize:"0.85vw",color:"#9ECE6A",fontFamily:"'DM Mono',monospace",fontWeight:700}}>GET</div>
              <div style={{fontSize:"0.95vw",color:"#9ECE6A",fontFamily:"'DM Mono',monospace"}}>/tech/context-reducer</div>
            </div>
            <div style={{fontSize:"0.95vw",color:"#9AA5CE"}}>Global state via React Context + useReducer. Collocated actions, strongly typed dispatch, no external state library needed.</div>
          </div>
          <div style={{display:"flex",alignItems:"center",padding:"1.8vh 2vw",backgroundColor:"rgba(224,175,104,0.08)",border:"1px solid rgba(224,175,104,0.18)",borderRadius:"0.5vw"}}>
            <div style={{display:"flex",alignItems:"center",gap:"0.7vw",width:"16vw",flexShrink:0}}>
              <div style={{fontSize:"0.85vw",color:"#E0AF68",fontFamily:"'DM Mono',monospace",fontWeight:700}}>GET</div>
              <div style={{fontSize:"0.95vw",color:"#E0AF68",fontFamily:"'DM Mono',monospace"}}>/tech/localstorage</div>
            </div>
            <div style={{fontSize:"0.95vw",color:"#9AA5CE"}}>All state serialized as JSON to localStorage. 400ms debounce on every reducer action. Full import/export for backup and restore.</div>
          </div>
          <div style={{display:"flex",alignItems:"center",padding:"1.8vh 2vw",backgroundColor:"rgba(122,162,247,0.06)",border:"1px solid rgba(122,162,247,0.13)",borderRadius:"0.5vw"}}>
            <div style={{display:"flex",alignItems:"center",gap:"0.7vw",width:"16vw",flexShrink:0}}>
              <div style={{fontSize:"0.85vw",color:"#7AA2F7",fontFamily:"'DM Mono',monospace",fontWeight:700}}>GET</div>
              <div style={{fontSize:"0.95vw",color:"#7AA2F7",fontFamily:"'DM Mono',monospace"}}>/tech/svg-charts</div>
            </div>
            <div style={{fontSize:"0.95vw",color:"#9AA5CE"}}>All charts — bar, pie, ring, line — built as raw SVG elements. Zero chart library, full visual control, no extra bundle weight.</div>
          </div>
          <div style={{display:"flex",alignItems:"center",padding:"1.8vh 2vw",backgroundColor:"rgba(255,158,100,0.06)",border:"1px solid rgba(255,158,100,0.13)",borderRadius:"0.5vw"}}>
            <div style={{display:"flex",alignItems:"center",gap:"0.7vw",width:"16vw",flexShrink:0}}>
              <div style={{fontSize:"0.85vw",color:"#FF9E64",fontFamily:"'DM Mono',monospace",fontWeight:700}}>GET</div>
              <div style={{fontSize:"0.95vw",color:"#FF9E64",fontFamily:"'DM Mono',monospace"}}>/tech/tailwind</div>
            </div>
            <div style={{fontSize:"0.95vw",color:"#9AA5CE"}}>Tailwind CSS v4 for utility-first layout. CSS custom properties for the full dark/light theme toggle without any flicker.</div>
          </div>
        </div>

        <div style={{marginTop:"auto",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{fontSize:"0.9vw",color:"#565F89",fontWeight:500}}>09</div>
          <div style={{fontSize:"0.78vw",color:"#565F89"}}>career.dashboard · College Project</div>
        </div>
      </div>
    </div>
  );
}
