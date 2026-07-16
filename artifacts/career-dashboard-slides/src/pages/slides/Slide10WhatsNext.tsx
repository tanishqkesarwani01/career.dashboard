export default function Slide10WhatsNext() {
  return (
    <div style={{width:"100vw",height:"100vh",overflow:"hidden",backgroundColor:"#1A1B26",fontFamily:"'Inter',sans-serif",display:"flex",alignItems:"center",justifyContent:"center",color:"#C0CAF5",position:"relative"}}>
      {/* Radial gradient background */}
      <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 80% 70% at 50% 50%, rgba(122,162,247,0.08) 0%, rgba(26,27,38,0) 70%)",pointerEvents:"none"}} />

      {/* Top bar accent */}
      <div style={{position:"absolute",top:0,left:0,right:0,height:"3px",background:"linear-gradient(90deg, #7AA2F7 0%, #9ECE6A 50%, #7AA2F7 100%)"}} />

      {/* Center content */}
      <div style={{textAlign:"center",position:"relative",zIndex:1,maxWidth:"70vw"}}>
        <div style={{fontSize:"0.88vw",color:"#7AA2F7",textTransform:"uppercase",letterSpacing:"0.12em",fontWeight:600,marginBottom:"2.5vh",fontFamily:"'DM Mono',monospace"}}>roadmap / future</div>
        <h1 style={{fontSize:"5vw",fontWeight:700,color:"#FFFFFF",margin:"0 0 1.5vh 0",letterSpacing:"-0.03em",fontFamily:"'DM Mono',monospace"}}>What's Next</h1>
        <p style={{fontSize:"1.3vw",color:"#9AA5CE",lineHeight:1.6,maxWidth:"46vw",margin:"0 auto 5vh auto"}}>
          career.dashboard is live and working. Here's what could make it even more powerful.
        </p>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"2vw",marginBottom:"5vh",textAlign:"left"}}>
          <div style={{backgroundColor:"rgba(122,162,247,0.07)",border:"1px solid rgba(122,162,247,0.18)",borderRadius:"0.8vw",padding:"2.5vh 2.5vw"}}>
            <div style={{display:"flex",alignItems:"center",gap:"1vw",marginBottom:"1.2vh"}}>
              <div style={{width:"2.2vw",height:"2.2vw",borderRadius:"50%",backgroundColor:"rgba(122,162,247,0.15)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <div style={{width:"0.8vw",height:"0.8vw",borderRadius:"50%",backgroundColor:"#7AA2F7"}} />
              </div>
              <div style={{fontSize:"1.05vw",fontWeight:700,color:"#FFFFFF"}}>Cloud Sync</div>
            </div>
            <div style={{fontSize:"0.95vw",color:"#9AA5CE",lineHeight:1.55}}>Sync progress across devices without losing the offline-first model. Optional auth — the app works without it.</div>
          </div>
          <div style={{backgroundColor:"rgba(158,206,106,0.07)",border:"1px solid rgba(158,206,106,0.18)",borderRadius:"0.8vw",padding:"2.5vh 2.5vw"}}>
            <div style={{display:"flex",alignItems:"center",gap:"1vw",marginBottom:"1.2vh"}}>
              <div style={{width:"2.2vw",height:"2.2vw",borderRadius:"50%",backgroundColor:"rgba(158,206,106,0.15)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <div style={{width:"0.8vw",height:"0.8vw",borderRadius:"50%",backgroundColor:"#9ECE6A"}} />
              </div>
              <div style={{fontSize:"1.05vw",fontWeight:700,color:"#FFFFFF"}}>AI Study Coach</div>
            </div>
            <div style={{fontSize:"0.95vw",color:"#9AA5CE",lineHeight:1.55}}>Pattern-match weak DSA areas from log history and generate a personalized weekly study plan automatically.</div>
          </div>
          <div style={{backgroundColor:"rgba(224,175,104,0.07)",border:"1px solid rgba(224,175,104,0.18)",borderRadius:"0.8vw",padding:"2.5vh 2.5vw"}}>
            <div style={{display:"flex",alignItems:"center",gap:"1vw",marginBottom:"1.2vh"}}>
              <div style={{width:"2.2vw",height:"2.2vw",borderRadius:"50%",backgroundColor:"rgba(224,175,104,0.15)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <div style={{width:"0.8vw",height:"0.8vw",borderRadius:"50%",backgroundColor:"#E0AF68"}} />
              </div>
              <div style={{fontSize:"1.05vw",fontWeight:700,color:"#FFFFFF"}}>Peer Benchmarks</div>
            </div>
            <div style={{fontSize:"0.95vw",color:"#9AA5CE",lineHeight:1.55}}>Anonymous placement readiness percentile so students know how their progress compares to peers at the same stage.</div>
          </div>
          <div style={{backgroundColor:"rgba(255,158,100,0.07)",border:"1px solid rgba(255,158,100,0.18)",borderRadius:"0.8vw",padding:"2.5vh 2.5vw"}}>
            <div style={{display:"flex",alignItems:"center",gap:"1vw",marginBottom:"1.2vh"}}>
              <div style={{width:"2.2vw",height:"2.2vw",borderRadius:"50%",backgroundColor:"rgba(255,158,100,0.15)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <div style={{width:"0.8vw",height:"0.8vw",borderRadius:"50%",backgroundColor:"#FF9E64"}} />
              </div>
              <div style={{fontSize:"1.05vw",fontWeight:700,color:"#FFFFFF"}}>Mobile App</div>
            </div>
            <div style={{fontSize:"0.95vw",color:"#9AA5CE",lineHeight:1.55}}>Expo React Native port so problems and logs can be added on the go without opening a laptop.</div>
          </div>
        </div>

        <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"1.2vh"}}>
          <div style={{fontSize:"2.8vw",fontWeight:700,color:"#FFFFFF",fontFamily:"'DM Mono',monospace",letterSpacing:"-0.02em"}}>career.dashboard</div>
          <div style={{fontSize:"1.1vw",color:"#565F89"}}>Built with React · Vite · TypeScript · No backend needed</div>
          <div style={{display:"flex",alignItems:"center",gap:"0.8vw",marginTop:"1vh"}}>
            <div style={{width:"0.5vw",height:"0.5vw",borderRadius:"50%",backgroundColor:"#9ECE6A"}} />
            <div style={{fontSize:"1vw",color:"#9ECE6A",fontWeight:500}}>Live and running in production</div>
          </div>
        </div>
      </div>

      <div style={{position:"absolute",bottom:"3.5vh",left:"5vw",fontSize:"0.9vw",color:"#565F89",fontWeight:500}}>10</div>
      <div style={{position:"absolute",bottom:"3.5vh",right:"5vw",fontSize:"0.78vw",color:"#565F89"}}>career.dashboard · College Project</div>
    </div>
  );
}
