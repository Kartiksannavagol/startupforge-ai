import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

// ── LOGO STRIP ──────────────────────────────────────────────────────────────────────
export function LogoStrip() {
  const logos = ['Notion','Vercel','Framer','Anthropic','OpenAI','Y Combinator','Sequoia','a16z']
  const doubled = [...logos,...logos]
  return (
    <div style={{ padding:'48px 0',borderTop:'1px solid rgba(255,255,255,.06)',borderBottom:'1px solid rgba(255,255,255,.06)',overflow:'hidden' }}>
      <p style={{ textAlign:'center',fontSize:11,fontWeight:600,letterSpacing:'.14em',textTransform:'uppercase',color:'rgba(240,240,248,.25)',marginBottom:28 }}>
        Trusted by 12,000+ founders backed by
      </p>
      <div style={{ position:'relative' }}>
        <div style={{ position:'absolute',left:0,top:0,bottom:0,width:120,background:'linear-gradient(to right,var(--bg),transparent)',zIndex:2,pointerEvents:'none' }}/>
        <div style={{ position:'absolute',right:0,top:0,bottom:0,width:120,background:'linear-gradient(to left,var(--bg),transparent)',zIndex:2,pointerEvents:'none' }}/>
        <div className="logo-scroll">
          {doubled.map((name,i) => (
            <span key={i} style={{ display:'inline-block',padding:'0 48px',fontSize:19,fontWeight:700,color:'rgba(240,240,248,.16)' }}>{name}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── FEATURES ──────────────────────────────────────────────────────────────────────
const FEATURES = [
  { icon:'🧠', grad:'linear-gradient(135deg,#3b82f6,#06b6d4)', title:'AI Startup Analyzer', desc:'Drop in your idea, get a feasibility score, SWOT, market opportunity, and growth potential in seconds.' },
  { icon:'📈', grad:'linear-gradient(135deg,#8b5cf6,#ec4899)', title:'Competitor Intelligence', desc:'Auto-discover competitors, traffic estimates, positioning maps, and AI-generated strategic insights.' },
  { icon:'📽', grad:'linear-gradient(135deg,#0ea5e9,#6366f1)', title:'Pitch Deck Generator', desc:'Generate investor-ready 12-slide decks with editable sections, animated transitions, and PDF export.' },
  { icon:'🎨', grad:'linear-gradient(135deg,#ec4899,#f43f5e)', title:'AI Branding Suite', desc:'Names, logos, taglines, color palettes, and typography — a full brand identity in under 60 seconds.' },
  { icon:'🗺', grad:'linear-gradient(135deg,#14b8a6,#10b981)', title:'Roadmap Planner', desc:'Interactive milestone timeline with budget forecasts, hiring plan, and launch progress tracking.' },
  { icon:'💬', grad:'linear-gradient(135deg,#f59e0b,#ef4444)', title:'AI Co-Founder', desc:'Always-on mentor that strategizes with you 24/7. Voice-enabled, context-aware, deeply opinionated.' },
]

export function Features() {
  return (
    <section id="features" style={{ padding:'96px 20px' }}>
      <div style={{ maxWidth:1100,margin:'0 auto' }}>
        <div style={{ textAlign:'center' }}>
          <div style={{ display:'inline-flex',alignItems:'center',gap:7,padding:'6px 14px',borderRadius:100,background:'rgba(124,111,255,.1)',border:'1px solid rgba(124,111,255,.22)',fontSize:12,fontWeight:600,color:'#a78bfa',marginBottom:28 }}>
            ✦ Capabilities
          </div>
          <h2 style={{ fontSize:'clamp(2.2rem,4.5vw,3.8rem)',fontWeight:800,letterSpacing:'-.04em',lineHeight:1.05,color:'#fff',marginBottom:20 }}>
            Everything you need to<br/><span className="grad-text">go from idea to launch</span>
          </h2>
          <p style={{ fontSize:'1.05rem',color:'var(--muted)',maxWidth:500,margin:'0 auto',lineHeight:1.72,fontWeight:400 }}>
            Nine deeply integrated AI modules. One unified workspace built for founders who ship.
          </p>
        </div>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:16,marginTop:56 }}>
          {FEATURES.map((f,i) => (
            <FeatureCard key={i} {...f} />
          ))}
        </div>
      </div>
    </section>
  )
}

function FeatureCard({ icon, grad, title, desc }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{ padding:28,borderRadius:20,background:hov?'rgba(124,111,255,.04)':'rgba(14,17,26,.82)',border:hov?'1px solid rgba(124,111,255,.3)':'1px solid rgba(255,255,255,.07)',transition:'all .25s',cursor:'default',transform:hov?'translateY(-3px)':'translateY(0)' }}
    >
      <div style={{ width:52,height:52,borderRadius:16,background:grad,display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,marginBottom:20 }}>{icon}</div>
      <div style={{ fontSize:17,fontWeight:700,color:'#fff',marginBottom:10 }}>{title}</div>
      <p style={{ fontSize:13.5,color:'rgba(240,240,248,.48)',lineHeight:1.7 }}>{desc}</p>
      <div style={{ display:'flex',alignItems:'center',gap:hov?10:6,fontSize:13,color:hov?'rgba(240,240,248,.6)':'rgba(240,240,248,.3)',marginTop:18,transition:'all .2s' }}>
        Learn more <span>→</span>
      </div>
    </div>
  )
}

// ── LIVE DEMO ──────────────────────────────────────────────────────────────────────
const DEMO_TEXT = 'AI-powered fitness coaching app for busy professionals'
const DEMO_METRICS = [
  { label:'FEASIBILITY', val:'92', color:'var(--cyan)' },
  { label:'MARKET SIZE', val:'$2.4B', color:'var(--cyan)' },
  { label:'COMPETITION', val:'Medium', color:'var(--amber)' },
  { label:'RATING', val:'A+', color:'rgba(240,240,248,.85)' },
]

export function LiveDemo() {
  const navigate = useNavigate()
  const [typed, setTyped] = useState('')
  const [revealed, setRevealed] = useState(false)
  const idxRef = useRef(0)

  useEffect(() => {
    const start = setTimeout(tick, 1200)
    return () => clearTimeout(start)
  }, [])

  function tick() {
    if (idxRef.current <= DEMO_TEXT.length) {
      setTyped(DEMO_TEXT.slice(0, idxRef.current))
      idxRef.current++
      if (idxRef.current <= DEMO_TEXT.length) {
        setTimeout(tick, 50)
      } else {
        setTimeout(() => setRevealed(true), 400)
        setTimeout(() => { idxRef.current = 0; setTyped(''); setRevealed(false); setTimeout(tick, 500) }, 5500)
      }
    }
  }

  return (
    <section style={{ padding:'96px 20px',borderTop:'1px solid rgba(255,255,255,.05)',position:'relative',overflow:'hidden' }}>
      <div style={{ position:'absolute',inset:0,background:'radial-gradient(ellipse 38% 55% at 5% 50%,rgba(18,48,180,.32) 0%,transparent 65%)',pointerEvents:'none' }}/>
      <div style={{ position:'absolute',inset:0,background:'radial-gradient(ellipse 38% 55% at 95% 50%,rgba(90,40,200,.28) 0%,transparent 65%)',pointerEvents:'none' }}/>
      <div style={{ maxWidth:840,margin:'0 auto',position:'relative',zIndex:1 }}>
        <div style={{ textAlign:'center',marginBottom:48 }}>
          <div style={{ display:'inline-flex',alignItems:'center',gap:7,padding:'6px 14px',borderRadius:100,background:'rgba(124,111,255,.1)',border:'1px solid rgba(124,111,255,.22)',fontSize:12,fontWeight:600,color:'#a78bfa',marginBottom:28 }}>✦ Live demo</div>
          <h2 style={{ fontSize:'clamp(2.2rem,4.5vw,3.5rem)',fontWeight:800,letterSpacing:'-.04em',lineHeight:1.05,color:'#fff' }}>
            Type an idea. Watch AI do <span className="grad-text-blue">the rest.</span>
          </h2>
        </div>
        <div style={{ borderRadius:22,overflow:'hidden',background:'rgba(14,17,26,.92)',border:'1px solid rgba(255,255,255,.1)' }}>
          {/* Header */}
          <div style={{ display:'flex',alignItems:'center',gap:12,padding:'16px 22px',borderBottom:'1px solid var(--border)' }}>
            <div style={{ width:38,height:38,borderRadius:12,background:'linear-gradient(135deg,#3b82f6,#6366f1)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:18,flexShrink:0 }}>🧠</div>
            <div>
              <div style={{ fontSize:14,fontWeight:600,color:'#fff' }}>StartupForge Analyzer</div>
              <div style={{ fontSize:12,color:'rgba(240,240,248,.32)' }}>Powered by GPT-5 · Claude 4 · Gemini 2.5</div>
            </div>
          </div>
          {/* Input */}
          <div style={{ display:'flex',alignItems:'center',gap:10,padding:'13px 16px',borderRadius:12,background:'rgba(255,255,255,.04)',border:'1px solid rgba(255,255,255,.09)',margin:'20px 22px 14px' }}>
            <span style={{ fontSize:10,color:'rgba(240,240,248,.3)',letterSpacing:'.05em' }}>▶</span>
            <span style={{ fontSize:14.5,fontWeight:500,color:'#fff',flex:1,textAlign:'left' }}>{typed}</span>
            <span className="cursor-blink" style={{ color:'var(--accent)',fontSize:16 }}>|</span>
          </div>
          {/* Metrics */}
          <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:10,margin:'0 22px 20px' }}>
            {DEMO_METRICS.map((m,i) => (
              <div key={i} style={{ padding:'14px 16px',borderRadius:12,background:'rgba(255,255,255,.04)',border:'1px solid rgba(255,255,255,.08)',opacity:revealed?1:.35,transition:'opacity .5s' }}>
                <div style={{ fontSize:10,fontWeight:600,letterSpacing:'.08em',textTransform:'uppercase',color:'rgba(240,240,248,.32)',marginBottom:8 }}>{m.label}</div>
                <div style={{ fontSize:22,fontWeight:800,letterSpacing:'-.025em',color:m.color }}>{m.val}</div>
              </div>
            ))}
          </div>
          {/* CTA */}
          <button onClick={() => navigate('/signup')} style={{ margin:'0 22px 22px',padding:15,borderRadius:13,background:'linear-gradient(135deg,#7C6FFF,#9b5cf6 60%,#22d3ee)',fontSize:15,fontWeight:600,color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',gap:10,boxShadow:'0 0 28px rgba(124,111,255,.32)',width:'calc(100% - 44px)',cursor:'pointer',border:'none',transition:'box-shadow .2s' }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1.5L9.8 6H14.5L11 8.5L12.5 13.2L8 10.5L3.5 13.2L5 8.5L1.5 6H6.2L8 1.5Z" fill="white"/></svg>
            Generate Full Startup Report
          </button>
        </div>
      </div>
    </section>
  )
}

// ── WORKFLOW ──────────────────────────────────────────────────────────────────────
const STEPS = [
  { num:'01', icon:'💡', title:'Drop your idea', desc:'Paste 1 sentence. AI extracts problem, audience, and signals.' },
  { num:'02', icon:'🧠', title:'AI analyzes', desc:'Markets, competitors, regulations, and risks — in seconds.' },
  { num:'03', icon:'📚', title:'Build assets', desc:'Pitch decks, brand identity, financial model, and roadmap.' },
  { num:'04', icon:'🚀', title:'Launch & scale', desc:'Investor matching, growth playbooks, and AI co-founder support.' },
]

export function Workflow() {
  return (
    <section id="workflow" style={{ padding:'96px 20px',borderTop:'1px solid rgba(255,255,255,.05)' }}>
      <div style={{ maxWidth:1100,margin:'0 auto' }}>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:14 }}>
          {STEPS.map((step,i) => <StepCard key={i} {...step}/>)}
        </div>
      </div>
    </section>
  )
}

function StepCard({ num, icon, title, desc }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      onMouseEnter={()=>setHov(true)}
      onMouseLeave={()=>setHov(false)}
      style={{ padding:'32px 24px',borderRadius:20,background:'rgba(14,17,26,.82)',border:hov?'1px solid rgba(124,111,255,.28)':'1px solid rgba(255,255,255,.07)',textAlign:'center',transition:'all .25s',cursor:'default',transform:hov?'translateY(-3px)':'translateY(0)' }}
    >
      <div style={{ fontSize:10.5,fontWeight:700,letterSpacing:'.12em',textTransform:'uppercase',color:'var(--accent)',marginBottom:20 }}>STEP &nbsp; {num}</div>
      <div style={{ width:64,height:64,borderRadius:20,background:'linear-gradient(135deg,#7C6FFF,#a78bfa)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:26,margin:'0 auto 22px' }}>{icon}</div>
      <div style={{ fontSize:18,fontWeight:700,color:'#fff',marginBottom:10 }}>{title}</div>
      <p style={{ fontSize:13.5,color:'rgba(240,240,248,.44)',lineHeight:1.68 }}>{desc}</p>
    </div>
  )
}

// ── TESTIMONIALS ──────────────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  { quote:'"StartupForge took us from idea to a $2M seed round in 6 weeks. The pitch deck generator literally got us into YC."', name:'Maya Chen', role:'Founder, Lumen Health', initials:'MC', grad:'linear-gradient(135deg,#3b82f6,#8b5cf6)' },
  { quote:'"The competitor analysis is unreal. We discovered three positioning gaps we\'d completely missed after 4 months of research."', name:'Daniel Park', role:'CEO, Northwind Robotics', initials:'DP', grad:'linear-gradient(135deg,#10b981,#3b82f6)' },
  { quote:'"I run a solo startup. The AI Co-Founder feature is like having a Stanford MBA on call 24/7. Game changer."', name:'Aisha Patel', role:'Co-founder, ClearLedger', initials:'AP', grad:'linear-gradient(135deg,#f59e0b,#ef4444)' },
]

export function Testimonials() {
  return (
    <section id="testimonials" style={{ padding:'96px 20px',borderTop:'1px solid rgba(255,255,255,.05)' }}>
      <div style={{ maxWidth:1100,margin:'0 auto' }}>
        <div style={{ textAlign:'center' }}>
          <div style={{ display:'inline-flex',alignItems:'center',gap:7,padding:'6px 14px',borderRadius:100,background:'rgba(251,191,36,.1)',border:'1px solid rgba(251,191,36,.22)',fontSize:12,fontWeight:600,color:'#fbbf24',marginBottom:28 }}>★ Loved by founders</div>
          <h2 style={{ fontSize:'clamp(2.2rem,4.5vw,3.8rem)',fontWeight:800,letterSpacing:'-.04em',lineHeight:1.05,color:'#fff',marginBottom:20 }}>
            Built by founders.<br/><span className="grad-text">Used by 12,000+ of them.</span>
          </h2>
        </div>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:16,marginTop:56 }}>
          {TESTIMONIALS.map((t,i) => <TestiCard key={i} {...t}/>)}
        </div>
      </div>
    </section>
  )
}

function TestiCard({ quote, name, role, initials, grad }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      onMouseEnter={()=>setHov(true)}
      onMouseLeave={()=>setHov(false)}
      style={{ padding:28,borderRadius:20,background:'rgba(14,17,26,.88)',border:hov?'1px solid rgba(255,255,255,.14)':'1px solid rgba(255,255,255,.08)',transition:'border-color .25s' }}
    >
      <div style={{ display:'flex',gap:3,marginBottom:18 }}>{[1,2,3,4,5].map(i=><span key={i} style={{ color:'#fbbf24',fontSize:15 }}>★</span>)}</div>
      <p style={{ fontSize:14.5,color:'rgba(240,240,248,.62)',lineHeight:1.72,marginBottom:22 }}>{quote}</p>
      <div style={{ display:'flex',alignItems:'center',gap:12 }}>
        <div style={{ width:40,height:40,borderRadius:'50%',background:grad,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,fontSize:13,color:'#fff',flexShrink:0 }}>{initials}</div>
        <div>
          <div style={{ fontSize:14,fontWeight:600,color:'#fff' }}>{name}</div>
          <div style={{ fontSize:12,color:'rgba(240,240,248,.35)',marginTop:1 }}>{role}</div>
        </div>
      </div>
    </div>
  )
}

// ── PRICING ──────────────────────────────────────────────────────────────────────
const PLANS = [
  { name:'Starter', tagline:'Validate your first idea.', price:'$0', period:'/ forever', cta:'Start Free', primary:false, features:['3 AI startup analyses / mo','Basic competitor scan','Branding generator (light)','Community access'] },
  { name:'Pro', tagline:'For serious founders shipping fast.', price:'$29', period:'/ per month', cta:'Start 14-day trial', primary:true, popular:true, features:['Unlimited AI analyses','Full competitor intelligence','Pitch deck generator','AI Co-Founder (GPT-5)','Branding + roadmap suite'] },
  { name:'Scale', tagline:'For teams and accelerators.', price:'$99', period:'/ per month', cta:'Contact sales', primary:false, features:['Everything in Pro','Multi-workspace','Team collaboration','API access','Custom AI models'] },
]

const CheckIcon = () => (
  <div style={{ width:20,height:20,borderRadius:'50%',background:'rgba(34,211,238,.12)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}>
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1.5 5L4 7.5L8.5 2.5" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
  </div>
)

export function Pricing() {
  return (
    <section id="pricing" style={{ padding:'96px 20px',borderTop:'1px solid rgba(255,255,255,.05)' }}>
      <div style={{ maxWidth:1100,margin:'0 auto' }}>
        <div style={{ textAlign:'center' }}>
          <div style={{ display:'inline-block',padding:'6px 14px',borderRadius:100,background:'rgba(255,255,255,.06)',border:'1px solid rgba(255,255,255,.1)',fontSize:12,fontWeight:600,color:'rgba(240,240,248,.65)',marginBottom:28 }}>Pricing</div>
          <h2 style={{ fontSize:'clamp(2.2rem,4.5vw,3.8rem)',fontWeight:800,letterSpacing:'-.04em',lineHeight:1.05,color:'#fff',marginBottom:16 }}>
            Simple pricing. <span className="grad-text">Built to scale.</span>
          </h2>
          <p style={{ color:'rgba(240,240,248,.45)',fontSize:15 }}>Cancel anytime. Annual plans save 20%.</p>
        </div>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:14,marginTop:56 }}>
          {PLANS.map((p,i) => <PriceCard key={i} {...p}/>)}
        </div>
      </div>
    </section>
  )
}

function PriceCard({ name, tagline, price, period, cta, primary, popular, features }) {
  const navigate = useNavigate()
  return (
    <div style={{ padding:32,borderRadius:20,background:primary?'rgba(20,16,52,.97)':'rgba(14,17,26,.85)',border:primary?'1px solid rgba(124,111,255,.42)':'1px solid rgba(255,255,255,.08)',position:'relative' }}>
      {popular && (
        <div style={{ position:'absolute',top:-16,left:'50%',transform:'translateX(-50%)',display:'inline-flex',alignItems:'center',gap:6,padding:'6px 16px',borderRadius:100,background:'linear-gradient(135deg,#7C6FFF,#9b5cf6)',fontSize:12,fontWeight:600,color:'#fff',whiteSpace:'nowrap' }}>
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M5.5 1L6.8 4.4H10.4L7.6 6.2L8.7 9.7L5.5 7.8L2.3 9.7L3.4 6.2L.6 4.4H4.2L5.5 1Z" fill="white"/></svg>
          Most popular
        </div>
      )}
      <div style={{ fontSize:20,fontWeight:700,color:'#fff',marginBottom:4 }}>{name}</div>
      <div style={{ fontSize:13.5,color:'rgba(240,240,248,.38)',marginBottom:24 }}>{tagline}</div>
      <div style={{ fontSize:56,fontWeight:900,letterSpacing:'-.055em',color:'#fff',lineHeight:1,marginBottom:4 }}>{price}</div>
      <div style={{ fontSize:13.5,color:'rgba(240,240,248,.38)',marginBottom:28 }}>{period}</div>
      <button onClick={() => navigate('/signup')} style={{ width:'100%',padding:13,borderRadius:12,fontSize:14.5,fontWeight:600,marginBottom:28,cursor:'pointer',border:primary?'none':'1px solid rgba(255,255,255,.1)',background:primary?'linear-gradient(135deg,#7C6FFF,#9b5cf6)':'rgba(255,255,255,.05)',color:primary?'#fff':'rgba(240,240,248,.75)',boxShadow:primary?'0 0 24px rgba(124,111,255,.3)':'none' }}>
        {cta}
      </button>
      <ul style={{ listStyle:'none',display:'flex',flexDirection:'column',gap:12 }}>
        {features.map(f => (
          <li key={f} style={{ display:'flex',alignItems:'center',gap:11,fontSize:14,color:'rgba(240,240,248,.6)' }}>
            <CheckIcon/>{f}
          </li>
        ))}
      </ul>
    </div>
  )
}

// ── CTA ──────────────────────────────────────────────────────────────────────
export function CTA() {
  const navigate = useNavigate()
  return (
    <div style={{ padding:'60px 20px 80px' }}>
      <div style={{ borderRadius:28,padding:'64px 40px',textAlign:'center',background:'linear-gradient(135deg,#180d60 0%,#2d1b8e 28%,#3b22a8 52%,#2d1b8e 76%,#180d60 100%)',position:'relative',overflow:'hidden',maxWidth:900,margin:'0 auto' }}>
        <div style={{ position:'absolute',inset:0,opacity:.18,backgroundImage:'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',pointerEvents:'none' }}/>
        <div style={{ display:'inline-flex',alignItems:'center',gap:8,padding:'7px 16px',borderRadius:100,background:'rgba(255,255,255,.1)',border:'1px solid rgba(255,255,255,.15)',fontSize:12.5,fontWeight:500,color:'rgba(240,240,248,.72)',marginBottom:28,position:'relative',zIndex:1 }}>
          🔒 Limited beta access
        </div>
        <h2 style={{ fontSize:'clamp(2.5rem,5vw,4.2rem)',fontWeight:900,letterSpacing:'-.045em',lineHeight:1.04,color:'#fff',marginBottom:18,position:'relative',zIndex:1 }}>
          Your startup,<br/><span className="grad-text-cyan">forged by AI.</span>
        </h2>
        <p style={{ fontSize:'1.05rem',color:'rgba(240,240,248,.52)',maxWidth:420,margin:'0 auto 40px',lineHeight:1.72,position:'relative',zIndex:1 }}>
          Join 12,000+ founders building the next billion-dollar companies with StartupForge AI.
        </p>
        <div style={{ display:'flex',alignItems:'center',justifyContent:'center',gap:14,flexWrap:'wrap',position:'relative',zIndex:1 }}>
          <button onClick={() => navigate('/signup')} style={{ display:'flex',alignItems:'center',gap:9,padding:'14px 30px',borderRadius:13,background:'linear-gradient(135deg,#7C6FFF,#9b5cf6)',fontSize:15,fontWeight:600,color:'#fff',cursor:'pointer',border:'none',boxShadow:'0 0 28px rgba(124,111,255,.38)',transition:'transform .2s,box-shadow .2s' }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1.5L9.8 6H14.5L11 8.5L12.5 13.2L8 10.5L3.5 13.2L5 8.5L1.5 6H6.2L8 1.5Z" fill="white"/></svg>
            Start Building Free
          </button>
          <button style={{ display:'flex',alignItems:'center',gap:9,padding:'14px 28px',borderRadius:13,background:'rgba(255,255,255,.08)',border:'1px solid rgba(255,255,255,.15)',fontSize:15,fontWeight:600,color:'rgba(240,240,248,.82)',cursor:'pointer',transition:'background .2s' }}>
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><circle cx="7.5" cy="7.5" r="5.5" stroke="rgba(240,240,248,.7)" strokeWidth="1.3"/><path d="M6 7.5l3.5-2v4L6 7.5z" fill="rgba(240,240,248,.7)"/></svg>
            Watch demo (2 min)
          </button>
        </div>
      </div>
    </div>
  )
}

// ── FOOTER ──────────────────────────────────────────────────────────────────────
const FOOTER_LINKS = {
  Product: ['Features','Pricing','AI Analyzer','Pitch Deck','Roadmap'],
  Company: ['About','Blog','Careers','Customers','Contact'],
  Resources: ['Docs','API','Changelog','Status','Security'],
}

export function Footer() {
  return (
    <footer style={{ borderTop:'1px solid rgba(255,255,255,.06)',padding:'60px 20px 36px' }}>
      <div style={{ maxWidth:1100,margin:'0 auto' }}>
        <div style={{ display:'grid',gridTemplateColumns:'1.6fr 1fr 1fr 1fr',gap:40,marginBottom:56 }}>
          {/* Brand */}
          <div>
            <div style={{ display:'flex',alignItems:'center',gap:10,fontWeight:700,fontSize:15,color:'#fff',marginBottom:18 }}>
              <div style={{ width:36,height:36,borderRadius:11,background:'linear-gradient(135deg,#7C6FFF,#a78bfa)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}>
                <svg width="17" height="17" viewBox="0 0 16 16" fill="none"><path d="M8 1.5L10.2 6.2L15 7.2L11.5 10.5L12.4 15.2L8 12.8L3.6 15.2L4.5 10.5L1 7.2L5.8 6.2L8 1.5Z" fill="white" fillOpacity=".92"/></svg>
              </div>
              StartupForge <span style={{ color:'#7C6FFF' }}>AI</span>
            </div>
            <p style={{ fontSize:13.5,color:'rgba(240,240,248,.32)',lineHeight:1.7,maxWidth:210,marginBottom:22 }}>
              The AI-native platform for founders. Validate, build, pitch and launch — all in one place.
            </p>
            <div style={{ display:'flex',gap:10 }}>
              {['𝕏','⌥','in','✉'].map((icon,i) => (
                <button key={i} style={{ width:36,height:36,borderRadius:10,background:'rgba(255,255,255,.05)',border:'1px solid rgba(255,255,255,.08)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:14,color:'rgba(240,240,248,.38)',cursor:'pointer',transition:'background .2s' }}>
                  {icon}
                </button>
              ))}
            </div>
          </div>
          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([cat, links]) => (
            <div key={cat}>
              <div style={{ fontSize:14,fontWeight:600,color:'#fff',marginBottom:18 }}>{cat}</div>
              <ul style={{ listStyle:'none',display:'flex',flexDirection:'column',gap:12 }}>
                {links.map(l => (
                  <li key={l}><a href="#" style={{ fontSize:13.5,color:'rgba(240,240,248,.32)',transition:'color .2s' }}
                    onMouseEnter={e=>e.target.style.color='rgba(240,240,248,.7)'}
                    onMouseLeave={e=>e.target.style.color='rgba(240,240,248,.32)'}
                  >{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ display:'flex',alignItems:'center',justifyContent:'space-between',paddingTop:28,borderTop:'1px solid rgba(255,255,255,.06)',flexWrap:'wrap',gap:12 }}>
          <p style={{ fontSize:13,color:'rgba(240,240,248,.22)' }}>© 2025 StartupForge AI · Made for founders, by founders.</p>
          <div style={{ display:'flex',gap:22 }}>
            {['Privacy','Terms','Cookies'].map(l => (
              <a key={l} href="#" style={{ fontSize:13,color:'rgba(240,240,248,.22)',transition:'color .2s' }}
                onMouseEnter={e=>e.target.style.color='rgba(240,240,248,.5)'}
                onMouseLeave={e=>e.target.style.color='rgba(240,240,248,.22)'}
              >{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}