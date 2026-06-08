import { useNavigate } from 'react-router-dom'

const s = {
  section: { position:'relative',minHeight:'100vh',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'120px 20px 60px',overflow:'hidden',textAlign:'center' },
  glowR: { position:'absolute',inset:0,pointerEvents:'none',background:'radial-gradient(ellipse 55% 55% at 68% 42%,rgba(100,55,255,.38) 0%,transparent 65%)' },
  glowL: { position:'absolute',inset:0,pointerEvents:'none',background:'radial-gradient(ellipse 38% 65% at 5% 50%,rgba(18,48,180,.44) 0%,transparent 65%)' },
  badge: { display:'inline-flex',alignItems:'center',gap:10,padding:'7px 16px',borderRadius:100,background:'rgba(14,17,26,.92)',border:'1px solid rgba(255,255,255,0.11)',fontSize:13,fontWeight:500,color:'rgba(240,240,248,.82)',marginBottom:36,position:'relative',zIndex:1 },
  badgeDot: { width:8,height:8,borderRadius:'50%',background:'var(--cyan)',flexShrink:0 },
  title: { fontSize:'clamp(3.5rem,8.5vw,7rem)',fontWeight:900,letterSpacing:'-.045em',lineHeight:1,color:'#fff',marginBottom:24,position:'relative',zIndex:1 },
  sub: { fontSize:'1.1rem',color:'rgba(240,240,248,.52)',maxWidth:520,lineHeight:1.72,marginBottom:40,fontWeight:400,position:'relative',zIndex:1 },
  btns: { display:'flex',alignItems:'center',gap:14,flexWrap:'wrap',justifyContent:'center',marginBottom:28,position:'relative',zIndex:1 },
  btnPrimary: { display:'flex',alignItems:'center',gap:9,padding:'14px 30px',borderRadius:13,background:'linear-gradient(135deg,#7C6FFF,#9b5cf6)',fontSize:15,fontWeight:600,color:'#fff',boxShadow:'0 0 32px rgba(124,111,255,.38)',cursor:'pointer',border:'none',transition:'transform .2s,box-shadow .2s' },
  btnSecondary: { display:'flex',alignItems:'center',gap:9,padding:'14px 28px',borderRadius:13,background:'rgba(255,255,255,.055)',border:'1px solid rgba(255,255,255,.12)',fontSize:15,fontWeight:600,color:'rgba(240,240,248,.88)',cursor:'pointer',transition:'background .2s' },
  trust: { display:'flex',alignItems:'center',gap:20,fontSize:13,color:'rgba(240,240,248,.38)',marginBottom:64,position:'relative',zIndex:1,flexWrap:'wrap',justifyContent:'center' },
}

export default function Hero() {
  const navigate = useNavigate()
  return (
    <section style={s.section} id="home">
      <div style={s.glowR} />
      <div style={s.glowL} />

      <div className="anim-1" style={s.badge}>
        <span className="dot-pulse" style={s.badgeDot} />
        Introducing StartupForge AI 2.0 — Now with GPT-5 Co-Founder
        <span style={{ color:'rgba(240,240,248,.35)' }}>›</span>
      </div>

      <h1 className="anim-2" style={s.title}>
        Build Your Startup<br/>
        <span className="grad-text">With AI</span>
      </h1>

      <p className="anim-3" style={s.sub}>
        Validate ideas, analyze markets, generate business plans, and launch<br/>
        faster using AI built by elite product engineers.
      </p>

      <div className="anim-4" style={s.btns}>
        <button style={s.btnPrimary}
          onClick={() => navigate('/signup')}
          onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 0 50px rgba(124,111,255,.55)'}}
          onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='0 0 32px rgba(124,111,255,.38)'}}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1.5L9.8 6H14.5L11 8.5L12.5 13.2L8 10.5L3.5 13.2L5 8.5L1.5 6H6.2L8 1.5Z" fill="white"/></svg>
          Start Building
        </button>
        <button style={s.btnSecondary}
          onClick={() => navigate('/signup')}
          onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,.09)'}
          onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,.055)'}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1.5L9.8 6H14.5L11 8.5L12.5 13.2L8 10.5L3.5 13.2L5 8.5L1.5 6H6.2L8 1.5Z" stroke="rgba(240,240,248,.7)" strokeWidth="1.2" fill="none"/></svg>
          Generate Startup Plan
        </button>
      </div>

      <div className="anim-4" style={s.trust}>
        <span style={{ color:'var(--cyan)',fontSize:12 }}>✓</span> No credit card required
        <span style={{ width:3,height:3,borderRadius:'50%',background:'rgba(255,255,255,.2)',display:'inline-block' }} />
        <span style={{ color:'var(--cyan)',fontSize:12 }}>✓</span> Free 14-day pro trial
      </div>

      {/* Dashboard Mock */}
      <DashboardPreview />

      <div style={{ display:'inline-flex',alignItems:'center',gap:8,padding:'10px 18px',borderRadius:100,background:'rgba(14,17,26,.95)',border:'1px solid rgba(255,255,255,.1)',fontSize:13,fontWeight:500,color:'rgba(240,240,248,.65)',marginTop:22,position:'relative',zIndex:1 }}>
        <span className="dot-pulse" style={{ width:8,height:8,borderRadius:'50%',background:'var(--cyan)',flexShrink:0,display:'inline-block' }} />
        AI Co-Founder is analyzing your market...
      </div>
    </section>
  )
}

function DashboardPreview() {
  return (
    <div className="anim-5 float-anim" style={{ width:'100%',maxWidth:1000,borderRadius:20,overflow:'hidden',border:'1px solid rgba(255,255,255,.1)',background:'rgba(14,17,26,.97)',position:'relative',zIndex:1 }}>
      {/* Browser bar */}
      <div style={{ display:'flex',alignItems:'center',gap:8,padding:'12px 18px',borderBottom:'1px solid var(--border)',background:'rgba(255,255,255,.02)' }}>
        <span style={{ width:12,height:12,borderRadius:'50%',background:'#FF5F57',display:'inline-block' }} />
        <span style={{ width:12,height:12,borderRadius:'50%',background:'#FFBD2E',display:'inline-block' }} />
        <span style={{ width:12,height:12,borderRadius:'50%',background:'#28C840',display:'inline-block' }} />
        <div style={{ flex:1,display:'flex',alignItems:'center',gap:8,padding:'6px 14px',borderRadius:8,background:'rgba(255,255,255,.045)',border:'1px solid rgba(255,255,255,.08)',fontSize:12,color:'rgba(240,240,248,.38)',maxWidth:340,margin:'0 auto' }}>
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><circle cx="4.5" cy="4.5" r="3" stroke="rgba(240,240,248,.3)" strokeWidth="1.2"/><path d="M7 7L9.5 9.5" stroke="rgba(240,240,248,.3)" strokeWidth="1.2" strokeLinecap="round"/></svg>
          app.startupforge.ai/dashboard
        </div>
      </div>
      {/* Body */}
      <div style={{ display:'grid',gridTemplateColumns:'192px 1fr' }}>
        {/* Sidebar */}
        <div style={{ padding:14,borderRight:'1px solid var(--border)' }}>
          <div style={{ fontSize:10,fontWeight:600,letterSpacing:'.1em',textTransform:'uppercase',color:'rgba(240,240,248,.18)',padding:'6px 10px',marginBottom:4 }}>Workspace</div>
          {[{icon:'🧠',label:'AI Analyzer',active:true},{icon:'📊',label:'Competitors'},{icon:'📽',label:'Pitch Deck'},{icon:'🎨',label:'Branding'},{icon:'🗺',label:'Roadmap'},{icon:'💬',label:'Co-Founder'},{icon:'⚙️',label:'Settings'}].map(item => (
            <div key={item.label} style={{ display:'flex',alignItems:'center',gap:9,padding:'8px 10px',borderRadius:9,fontSize:12.5,fontWeight:500,color:item.active?'#a78bfa':'rgba(240,240,248,.42)',background:item.active?'rgba(124,111,255,.12)':'transparent',marginBottom:2 }}>
              <span style={{ fontSize:14,width:16,textAlign:'center' }}>{item.icon}</span>
              {item.label}
            </div>
          ))}
        </div>
        {/* Content */}
        <div style={{ padding:18 }}>
          <div style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12,marginBottom:14 }}>
            {[
              { label:'STARTUP SCORE',val:'87',sub:'+9 this week',subColor:'#4ade80',icon:'🎯' },
              { label:'MARKET DEMAND',val:'$4.8B',sub:'TAM growing 24% YoY',subColor:'#4ade80',icon:'📈' },
              { label:'COMPETITORS',val:'14',sub:'3 direct · 11 adjacent',subColor:'rgba(240,240,248,.35)',icon:'👥' },
            ].map(m => (
              <div key={m.label} style={{ padding:14,borderRadius:12,background:'rgba(255,255,255,.03)',border:'1px solid var(--border)' }}>
                <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',fontSize:10,fontWeight:600,letterSpacing:'.08em',textTransform:'uppercase',color:'rgba(240,240,248,.32)',marginBottom:10 }}>
                  {m.label}
                  <span style={{ width:28,height:28,borderRadius:'50%',background:'rgba(124,111,255,.18)',display:'inline-flex',alignItems:'center',justifyContent:'center',fontSize:13 }}>{m.icon}</span>
                </div>
                <div style={{ fontSize:28,fontWeight:800,letterSpacing:'-.035em',lineHeight:1,color:'#fff',marginBottom:4 }}>{m.val}</div>
                <div style={{ fontSize:12,color:m.subColor }}>{m.sub}</div>
              </div>
            ))}
          </div>
          <div style={{ display:'grid',gridTemplateColumns:'3fr 2fr',gap:12 }}>
            {/* Chart */}
            <div style={{ padding:14,borderRadius:12,background:'rgba(255,255,255,.03)',border:'1px solid var(--border)' }}>
              <div style={{ display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:4 }}>
                <div>
                  <div style={{ fontSize:13,fontWeight:600,color:'#fff',marginBottom:2 }}>Revenue Projection</div>
                  <div style={{ fontSize:11,color:'rgba(240,240,248,.32)',marginBottom:12 }}>Next 12 months · AI forecast</div>
                </div>
                <span style={{ padding:'2px 8px',borderRadius:5,fontSize:11,fontWeight:600,background:'rgba(74,222,128,.12)',color:'#4ade80' }}>+184%</span>
              </div>
              <svg viewBox="0 0 320 110" style={{ width:'100%',height:110 }}>
                <defs>
                  <linearGradient id="lg1" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#818cf8"/>
                    <stop offset="100%" stopColor="#22d3ee"/>
                  </linearGradient>
                  <linearGradient id="lg2" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#7C6FFF" stopOpacity=".28"/>
                    <stop offset="100%" stopColor="#7C6FFF" stopOpacity="0"/>
                  </linearGradient>
                </defs>
                <path d="M10 92 C 60 85 80 76 110 66 C 140 56 160 52 190 44 C 220 36 250 26 300 12" fill="none" stroke="url(#lg1)" strokeWidth="2.5" strokeLinecap="round" className="chart-line"/>
                <path d="M10 92 C 60 85 80 76 110 66 C 140 56 160 52 190 44 C 220 36 250 26 300 12 L300 108 L10 108 Z" fill="url(#lg2)"/>
                {[[10,92,'Q1'],[110,66,'Q2'],[205,44,'Q3'],[300,12,'Q4']].map(([x,y,l]) => (
                  <g key={l}><circle cx={x} cy={y} r="4" fill="white"/><text x={x} y="108" fill="rgba(240,240,248,.28)" fontSize="9" textAnchor="middle">{l}</text></g>
                ))}
              </svg>
            </div>
            {/* AI Suggestions */}
            <div style={{ padding:14,borderRadius:12,background:'rgba(255,255,255,.03)',border:'1px solid var(--border)' }}>
              <div style={{ display:'flex',alignItems:'center',gap:8,marginBottom:16 }}>
                <span style={{ width:20,height:20,borderRadius:'50%',background:'rgba(124,111,255,.2)',display:'inline-flex',alignItems:'center',justifyContent:'center',fontSize:10,color:'#a78bfa' }}>✦</span>
                <span style={{ fontSize:13,fontWeight:600,color:'#fff' }}>AI Suggestions</span>
                <span className="dot-pulse" style={{ width:7,height:7,borderRadius:'50%',background:'var(--cyan)',marginLeft:'auto',display:'block' }}/>
              </div>
              {['Target enterprise SaaS first','Pivot pricing to usage-based','Hire 2 ML engineers Q3'].map(tip => (
                <div key={tip} style={{ display:'flex',alignItems:'flex-start',gap:8,marginBottom:10 }}>
                  <div style={{ width:6,height:6,borderRadius:'50%',background:'var(--accent)',marginTop:5,flexShrink:0 }}/>
                  <span style={{ fontSize:12.5,color:'rgba(240,240,248,.58)' }}>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}