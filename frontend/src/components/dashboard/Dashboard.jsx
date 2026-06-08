import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./dashboard.css";

// ─── ICONS ───────────────────────────────────────────────────────────────────
const Icon = {
  Dashboard:     () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
  Sparkles:      () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z"/><path d="M19 3l.75 2.25L22 6l-2.25.75L19 9l-.75-2.25L16 6l2.25-.75z"/></svg>,
  TrendingUp:    () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  Presentation:  () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h20v13H2z"/><path d="M8 21l4-4 4 4"/><path d="M12 17v-4"/></svg>,
  Palette:       () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 011.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>,
  Map:           () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>,
  MessageSquare: () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>,
  Settings:      () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>,
  ChevronLeft:   () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>,
  ChevronDown:   () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>,
  Zap:           () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  Search:        () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  Bell:          () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>,
  Plus:          () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Shield:        () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  Users:         () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>,
  DollarSign:    () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>,
  Target:        () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
  Clock:         () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  Lightbulb:     () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="9" y1="18" x2="15" y2="18"/><line x1="10" y1="22" x2="14" y2="22"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0018 8 6 6 0 006 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 018.91 14"/></svg>,
  Mic:           () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>,
  Send:          () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  Upload:        () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3"/></svg>,
  User:          () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  CreditCard:    () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
  Key:           () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>,
  Cmd:           () => <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 3a3 3 0 00-3 3v12a3 3 0 003 3 3 3 0 003-3 3 3 0 00-3-3H6a3 3 0 00-3 3 3 3 0 003 3 3 3 0 003-3V6a3 3 0 00-3-3 3 3 0 00-3 3 3 3 0 003 3h12a3 3 0 003-3 3 3 0 00-3-3z"/></svg>,
  Check:         () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  X:             () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Download:      () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  Copy:          () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>,
  Loader:        () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{animation:"spin .7s linear infinite"}}><path d="M21 12a9 9 0 11-6.219-8.56"/></svg>,
};

// ─── TOAST ───────────────────────────────────────────────────────────────────
function Toast({ msg, type, onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 2600); return () => clearTimeout(t); }, [onDone]);
  const bg = type === "success" ? "rgba(16,185,129,0.15)" : type === "error" ? "rgba(239,68,68,0.15)" : "rgba(124,58,237,0.15)";
  const bc = type === "success" ? "rgba(16,185,129,0.35)" : type === "error" ? "rgba(239,68,68,0.35)" : "rgba(124,58,237,0.35)";
  const ic = type === "success" ? <Icon.Check /> : type === "error" ? <Icon.X /> : <Icon.Sparkles />;
  const col = type === "success" ? "#10b981" : type === "error" ? "#ef4444" : "#8b5cf6";
  return (
    <div style={{
      position:"fixed", bottom:28, right:28, zIndex:9999,
      background: bg, border:`1px solid ${bc}`, borderRadius:12,
      padding:"13px 18px", display:"flex", alignItems:"center", gap:9,
      backdropFilter:"blur(12px)", animation:"sfToastIn .25s ease",
      maxWidth:320, boxShadow:"0 8px 32px rgba(0,0,0,0.4)",
    }}>
      <span style={{color:col}}>{ic}</span>
      <span style={{fontSize:13.5, color:"#f1f5f9", fontWeight:500}}>{msg}</span>
    </div>
  );
}

function useToast() {
  const [toast, setToast] = useState(null);
  const show = (msg, type="success") => setToast({ msg, type, id: Date.now() });
  const node = toast ? <Toast key={toast.id} msg={toast.msg} type={toast.type} onDone={() => setToast(null)} /> : null;
  return [show, node];
}

// ─── NAV ─────────────────────────────────────────────────────────────────────
const navItems = [
  { path: "/dashboard/overview",    IconComp: Icon.Dashboard,     label: "Overview" },
  { path: "/dashboard/analyzer",    IconComp: Icon.Sparkles,      label: "AI Analyzer" },
  { path: "/dashboard/competitors", IconComp: Icon.TrendingUp,    label: "Competitors" },
  { path: "/dashboard/pitch-deck",  IconComp: Icon.Presentation,  label: "Pitch Deck" },
  { path: "/dashboard/branding",    IconComp: Icon.Palette,       label: "Branding" },
  { path: "/dashboard/roadmap",     IconComp: Icon.Map,           label: "Roadmap" },
  { path: "/dashboard/chat",        IconComp: Icon.MessageSquare, label: "AI Co-Founder" },
  { path: "/dashboard/settings",    IconComp: Icon.Settings,      label: "Settings" },
];

// ─── SIDEBAR ─────────────────────────────────────────────────────────────────
function Sidebar({ currentPath, onNavigate, collapsed, setCollapsed }) {
  return (
    <aside className="sf-sidebar" style={collapsed ? { width: 64, minWidth: 64 } : {}}>
      <div className="sf-logo">
        <div className="sf-logo-icon"><Icon.Zap /></div>
        {!collapsed && <span className="sf-logo-text">StartupForge</span>}
      </div>
      {!collapsed && (
        <div className="sf-workspace">
          <div className="sf-ws-icon" />
          <div className="sf-ws-info">
            <div className="sf-ws-label">Workspace</div>
            <div className="sf-ws-name">Acme Startup</div>
          </div>
          <span className="sf-ws-chevron"><Icon.ChevronDown /></span>
        </div>
      )}
      <nav className="sf-nav">
        {navItems.map(({ path, IconComp, label }) => {
          const isActive = currentPath === path || currentPath.startsWith(path.replace("/overview","") + "/");
          return (
            <button key={path}
              className={`sf-nav-item${isActive ? " sf-nav-active" : ""}`}
              onClick={() => onNavigate(path)}
              title={collapsed ? label : undefined}
              style={collapsed ? { justifyContent:"center", padding:"10px" } : {}}
            >
              <IconComp />
              {!collapsed && <span>{label}</span>}
            </button>
          );
        })}
      </nav>
      <div className="sf-sidebar-footer">
        {!collapsed && (
          <div className="sf-pro-card">
            <span className="sf-pro-badge">PRO</span>
            <p className="sf-pro-text">Unlock unlimited AI runs.</p>
            <button className="sf-upgrade-btn" onClick={() => onNavigate("/dashboard/settings")}>Upgrade</button>
          </div>
        )}
        <button className="sf-collapse-btn" onClick={() => setCollapsed(v => !v)}>
          <span style={{ transform: collapsed ? "rotate(180deg)" : "none", display:"inline-flex" }}>
            <Icon.ChevronLeft />
          </span>
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  );
}

// ─── TOPBAR ──────────────────────────────────────────────────────────────────
function TopBar({ onNavigate }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const handleLogout = () => { logout(); navigate("/", { replace: true }); };

  return (
    <header className="sf-topbar">
      <div className="sf-search-bar">
        <span className="sf-search-icon"><Icon.Search /></span>
        <input type="text" placeholder="Search projects, ideas, reports..." className="sf-search-input" />
        <div className="sf-kbd"><Icon.Cmd /><span>K</span></div>
      </div>
      <div className="sf-topbar-actions">
        <button className="sf-new-project-btn" onClick={() => onNavigate("/dashboard/analyzer")}>
          <Icon.Plus /> New Project
        </button>
        <div style={{ position:"relative" }}>
          <button className="sf-icon-btn" onClick={() => setNotifOpen(v => !v)}>
            <Icon.Bell /><span className="sf-notif-dot" />
          </button>
          {notifOpen && (
            <div style={{
              position:"absolute", right:0, top:"calc(100% + 8px)", width:300,
              background:"#151528", border:"1px solid rgba(255,255,255,0.1)",
              borderRadius:14, padding:"16px", zIndex:200,
              boxShadow:"0 16px 48px rgba(0,0,0,0.5)",
            }}>
              <div style={{fontSize:13, fontWeight:700, color:"#f1f5f9", marginBottom:12}}>Notifications</div>
              {[
                { text:"AI analyzed your pitch deck", time:"2m ago", color:"#7c3aed" },
                { text:"Investor match: a16z (88% fit)", time:"1h ago", color:"#10b981" },
                { text:"Roadmap Q2 milestone due soon", time:"3h ago", color:"#f59e0b" },
              ].map((n,i) => (
                <div key={i} style={{display:"flex",gap:10,padding:"9px 0",borderBottom:i<2?"1px solid rgba(255,255,255,0.05)":"none"}}>
                  <div style={{width:7,height:7,borderRadius:"50%",background:n.color,marginTop:5,flexShrink:0}}/>
                  <div>
                    <div style={{fontSize:13,color:"#e2e8f0"}}>{n.text}</div>
                    <div style={{fontSize:11,color:"#64748b",marginTop:2}}>{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div style={{ position:"relative" }}>
          <div style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer"}} onClick={() => setShowUserMenu(v => !v)}>
            <div className="sf-user-avatar">{user?.avatar || "F"}</div>
            <span className="sf-user-name">{user?.name || "Founder"}</span>
            <Icon.ChevronDown />
          </div>
          {showUserMenu && (
            <div style={{
              position:"absolute", right:0, top:"calc(100% + 8px)", width:200,
              background:"#151528", border:"1px solid rgba(255,255,255,0.1)",
              borderRadius:12, padding:"8px", zIndex:200,
              boxShadow:"0 16px 48px rgba(0,0,0,0.5)",
            }}>
              {[
                { label:"Profile", action: () => { onNavigate("/dashboard/settings"); setShowUserMenu(false); }},
                { label:"Settings", action: () => { onNavigate("/dashboard/settings"); setShowUserMenu(false); }},
              ].map(item => (
                <button key={item.label} onClick={item.action} style={{
                  display:"block",width:"100%",padding:"9px 13px",borderRadius:8,
                  background:"transparent",border:"none",color:"#94a3b8",
                  fontSize:13.5,fontWeight:500,cursor:"pointer",textAlign:"left",
                  fontFamily:"inherit",transition:"background .15s",
                }}
                  onMouseEnter={e => e.currentTarget.style.background="rgba(255,255,255,0.05)"}
                  onMouseLeave={e => e.currentTarget.style.background="transparent"}
                >{item.label}</button>
              ))}
              <div style={{borderTop:"1px solid rgba(255,255,255,0.07)",margin:"6px 0"}} />
              <button onClick={handleLogout} style={{
                display:"block",width:"100%",padding:"9px 13px",borderRadius:8,
                background:"transparent",border:"none",color:"#ef4444",
                fontSize:13.5,fontWeight:500,cursor:"pointer",textAlign:"left",
                fontFamily:"inherit",transition:"background .15s",
              }}
                onMouseEnter={e => e.currentTarget.style.background="rgba(239,68,68,0.08)"}
                onMouseLeave={e => e.currentTarget.style.background="transparent"}
              >Sign out</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

// ─── SPARKLINE CHART ─────────────────────────────────────────────────────────
const chartPoints = [20,38,52,70,90,115,148,180,215,255,310,385];
const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function SparkChart() {
  const [hovered, setHovered] = useState(null);
  const w=560,h=180,pad={t:10,r:10,b:30,l:8};
  const innerW=w-pad.l-pad.r,innerH=h-pad.t-pad.b;
  const min=Math.min(...chartPoints),max=Math.max(...chartPoints);
  const xScale=i=>pad.l+(i/(chartPoints.length-1))*innerW;
  const yScale=v=>pad.t+innerH-((v-min)/(max-min))*innerH;
  const pts=chartPoints.map((v,i)=>[xScale(i),yScale(v)]);
  const linePath=pts.map((p,i)=>`${i===0?"M":"L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const areaPath=linePath+` L${pts[pts.length-1][0].toFixed(1)},${(pad.t+innerH).toFixed(1)} L${pts[0][0].toFixed(1)},${(pad.t+innerH).toFixed(1)} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{width:"100%",height:200,overflow:"visible"}} onMouseLeave={()=>setHovered(null)}>
      <defs>
        <linearGradient id="sfAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.38"/>
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.02"/>
        </linearGradient>
      </defs>
      {[0.25,0.5,0.75,1].map(t=>(
        <line key={t} x1={pad.l} y1={pad.t+innerH*t} x2={pad.l+innerW} y2={pad.t+innerH*t} stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
      ))}
      <path d={areaPath} fill="url(#sfAreaGrad)"/>
      <path d={linePath} fill="none" stroke="#8b5cf6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      {pts.map(([x,y],i)=>(
        <g key={i} style={{cursor:"pointer"}} onMouseEnter={()=>setHovered(i)}>
          <circle cx={x} cy={y} r="8" fill="transparent"/>
          <circle cx={x} cy={y} r={hovered===i?4.5:3} fill="#fff" stroke="#8b5cf6" strokeWidth="2"/>
        </g>
      ))}
      {hovered!==null && (
        <g>
          <rect x={xScale(hovered)-34} y={yScale(chartPoints[hovered])-38} width="68" height="26" rx="6" fill="#1e1e38" stroke="rgba(255,255,255,0.12)" strokeWidth="1"/>
          <text x={xScale(hovered)} y={yScale(chartPoints[hovered])-20} textAnchor="middle" fontSize="12" fill="#f1f5f9" fontWeight="700">${(chartPoints[hovered]*125).toLocaleString()}</text>
        </g>
      )}
      {months.map((m,i)=>(
        <text key={m} x={xScale(i)} y={h-6} textAnchor="middle" fontSize="11" fill="#64748b">{m}</text>
      ))}
    </svg>
  );
}

// ─── OVERVIEW ────────────────────────────────────────────────────────────────
const aiRecs = [
  { title:"Target enterprise SaaS first",    sub:"Higher LTV, better retention" },
  { title:"Pivot to usage-based pricing",    sub:"37% revenue lift expected" },
  { title:"Hire 2 ML engineers Q3",          sub:"Velocity is your moat" },
  { title:"Partner with YC Series A cohort", sub:"8 high-fit warm intros" },
];
const activities = [
  { IconComp:Icon.Sparkles,   text:'AI analyzed "dog walking marketplace"', time:"2 min ago", color:"#7c3aed" },
  { IconComp:Icon.TrendingUp, text:"Pitch deck v3 exported as PDF",         time:"1h ago",    color:"#06b6d4" },
  { IconComp:Icon.Users,      text:"Branding generated: 6 names + logos",   time:"3h ago",    color:"#8b5cf6" },
  { IconComp:Icon.Shield,     text:"Roadmap milestone Q2 marked active",    time:"Yesterday", color:"#64748b" },
];
const savedIdeas = [
  { name:"AI dog-walking marketplace",        score:87 },
  { name:"Vertical SaaS for dental clinics",  score:92 },
  { name:"No-code internal tools (fintech)",  score:79 },
  { name:"B2B sustainability analytics",      score:84 },
];

function OverviewPage({ onNavigate }) {
  return (
    <div className="sf-page">
      <div className="sf-hero">
        <div className="sf-hero-left">
          <div className="sf-welcome-badge"><Icon.Sparkles /> Welcome back</div>
          <h1 className="sf-hero-title">Let&apos;s build your <span className="sf-highlight">unicorn</span></h1>
          <p className="sf-hero-sub">Your startup score is <strong>+9</strong> from last week. Keep shipping.</p>
        </div>
        <div className="sf-hero-actions">
          <button className="sf-analyze-btn" onClick={() => onNavigate("/dashboard/analyzer")}>
            <Icon.Sparkles /> Analyze new idea
          </button>
          <button className="sf-generate-btn" onClick={() => onNavigate("/dashboard/pitch-deck")}>
            Generate deck
          </button>
        </div>
      </div>

      <div className="sf-stats-grid">
        {[
          { label:"STARTUP SCORE",     value:"87",    change:"+9 this week",          IconComp:Icon.Shield,    iconColor:"#7c3aed", iconBg:"rgba(124,58,237,0.18)", positive:true },
          { label:"MARKET DEMAND",     value:"$4.8B", change:"TAM growing 24% YoY",  IconComp:Icon.TrendingUp,iconColor:"#ec4899", iconBg:"rgba(236,72,153,0.18)",  positive:true },
          { label:"COMPETITORS",       value:"14",    change:"3 direct · 11 adjacent",IconComp:Icon.Users,    iconColor:"#06b6d4", iconBg:"rgba(6,182,212,0.18)",   positive:false },
          { label:"INVESTOR READINESS",value:"94",    change:"Ready for Seed",         IconComp:Icon.Sparkles, iconColor:"#10b981", iconBg:"rgba(16,185,129,0.18)",  positive:true },
        ].map(({ label,value,change,IconComp,iconColor,iconBg,positive }) => (
          <div key={label} className="sf-stat-card">
            <div className="sf-stat-header">
              <span className="sf-stat-label">{label}</span>
              <div className="sf-stat-icon" style={{ background:iconBg, color:iconColor }}><IconComp /></div>
            </div>
            <div className="sf-stat-value">{value}</div>
            <div className={`sf-stat-change${positive?" sf-positive":""}`}>{change}</div>
          </div>
        ))}
      </div>

      <div className="sf-mid-grid">
        <div className="sf-chart-card">
          <div className="sf-chart-header">
            <div>
              <div className="sf-chart-title">Revenue Projection</div>
              <div className="sf-chart-sub">Next 12 months · AI forecast</div>
            </div>
            <span className="sf-chart-badge">+184%</span>
          </div>
          <SparkChart />
        </div>
        <div className="sf-ai-card">
          <div className="sf-ai-header">
            <div className="sf-ai-title"><Icon.Sparkles /> AI Recommendations</div>
            <span className="sf-ai-dot" />
          </div>
          {aiRecs.map((r,i) => (
            <div key={i} className="sf-ai-item" style={{cursor:"pointer"}} onClick={() => onNavigate("/dashboard/analyzer")}>
              <div className="sf-ai-item-title">{r.title}</div>
              <div className="sf-ai-item-sub">{r.sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="sf-bottom-grid">
        <div className="sf-section-card">
          <div className="sf-section-head"><Icon.TrendingUp /> Activity</div>
          {activities.map((a,i) => (
            <div key={i} className="sf-activity-item">
              <div className="sf-act-icon" style={{ background:`${a.color}22` }}>
                <span style={{ color:a.color }}><a.IconComp /></span>
              </div>
              <div>
                <div className="sf-act-text">{a.text}</div>
                <div className="sf-act-time">{a.time}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="sf-section-card">
          <div className="sf-section-head">
            <Icon.Lightbulb /> Saved ideas
            <button className="sf-new-link" style={{marginLeft:"auto",background:"none",border:"none",cursor:"pointer"}}
              onClick={() => onNavigate("/dashboard/analyzer")}>New →</button>
          </div>
          {savedIdeas.map((idea,i) => {
            const sc=idea.score>=90?"#10b981":idea.score>=80?"#8b5cf6":"#94a3b8";
            const bg=idea.score>=90?"rgba(16,185,129,0.12)":idea.score>=80?"rgba(124,58,237,0.15)":"rgba(100,116,139,0.15)";
            return (
              <div key={i} className="sf-idea-item" style={{cursor:"pointer"}}>
                <span className="sf-idea-name">{idea.name}</span>
                <span className="sf-idea-score" style={{color:sc,background:bg}}>{idea.score}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── AI ANALYZER ─────────────────────────────────────────────────────────────
function AnalyzerPage() {
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [showToast, toastNode] = useToast();

  const generate = () => {
    if (!idea.trim()) { showToast("Please describe your idea first.", "error"); return; }
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setLoading(false);
      const score = Math.floor(Math.random() * 25) + 70;
      setResult({
        idea: idea.trim(),
        score,
        market: ["$2.1B","$4.8B","$8.3B","$12B","$1.4B"][Math.floor(Math.random()*5)],
        competitors: Math.floor(Math.random()*18)+4,
        growth: Math.floor(Math.random()*40)+15,
        strengths: ["Clear market pain point","Scalable SaaS model","Low CAC potential","Network effects possible"],
        risks: ["Crowded space","Long sales cycles","High churn risk"],
        verdict: score>=85?"Strong opportunity — move fast.":score>=75?"Solid concept — validate with 10 users.":"Niche play — needs sharper positioning.",
      });
      showToast("Analysis complete!", "success");
    }, 2200);
  };

  return (
    <div className="sf-page">
      {toastNode}
      <div className="sf-feature-card">
        <div className="sf-feature-badge"><Icon.Sparkles /> AI Startup Analyzer</div>
        <h1 className="sf-feature-title">Drop your idea. <span className="sf-highlight">Get an instant report.</span></h1>
        <p className="sf-feature-sub">Powered by GPT-5 · Claude 4 · Gemini 2.5</p>
        <div className="sf-input-card">
          <textarea className="sf-textarea" rows={4}
            placeholder="e.g. An AI-powered dog walking marketplace that matches walkers based on dog temperament..."
            value={idea} onChange={e => setIdea(e.target.value)}
            onKeyDown={e => { if ((e.metaKey || e.ctrlKey) && e.key==="Enter") generate(); }}
          />
          <div className="sf-input-footer">
            <span className="sf-input-hint">⌘ + Enter to analyze</span>
            <button className="sf-action-btn" onClick={generate} disabled={loading}>
              {loading ? <><Icon.Loader /> Analyzing...</> : <><Icon.Sparkles /> Generate report</>}
            </button>
          </div>
        </div>
      </div>

      {loading && (
        <div className="sf-feature-card" style={{textAlign:"center",padding:"40px"}}>
          <div style={{display:"flex",justifyContent:"center",marginBottom:14}}>
            <Icon.Loader />
          </div>
          <div style={{fontSize:14,color:"#94a3b8"}}>AI is analyzing your idea across 47 market signals...</div>
        </div>
      )}

      {result && !loading && (
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14}}>
            {[
              {label:"STARTUP SCORE",value:result.score,color:result.score>=85?"#10b981":result.score>=75?"#8b5cf6":"#f59e0b",suffix:""},
              {label:"MARKET SIZE",value:result.market,color:"#06b6d4",suffix:""},
              {label:"COMPETITORS",value:result.competitors,color:"#ec4899",suffix:""},
              {label:"YOY GROWTH",value:result.growth+"%",color:"#10b981",suffix:""},
            ].map(m => (
              <div key={m.label} className="sf-stat-card">
                <div className="sf-stat-label" style={{marginBottom:10}}>{m.label}</div>
                <div className="sf-stat-value" style={{color:m.color,fontSize:28}}>{m.value}</div>
              </div>
            ))}
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
            <div className="sf-section-card">
              <div className="sf-section-head" style={{color:"#10b981",marginBottom:4}}>✓ Strengths</div>
              {result.strengths.map((s,i) => (
                <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 0",borderBottom:"1px solid rgba(255,255,255,0.04)",fontSize:13.5,color:"#e2e8f0"}}>
                  <span style={{color:"#10b981",flexShrink:0}}><Icon.Check /></span>{s}
                </div>
              ))}
            </div>
            <div className="sf-section-card">
              <div className="sf-section-head" style={{color:"#f59e0b",marginBottom:4}}>⚠ Risks</div>
              {result.risks.map((r,i) => (
                <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 0",borderBottom:"1px solid rgba(255,255,255,0.04)",fontSize:13.5,color:"#e2e8f0"}}>
                  <span style={{color:"#f59e0b",flexShrink:0}}>▲</span>{r}
                </div>
              ))}
            </div>
          </div>

          <div className="sf-feature-card" style={{background:"rgba(124,58,237,0.1)",borderColor:"rgba(124,58,237,0.25)"}}>
            <div style={{fontSize:12,fontWeight:600,letterSpacing:.6,textTransform:"uppercase",color:"#8b5cf6",marginBottom:8}}>AI Verdict</div>
            <div style={{fontSize:17,fontWeight:700,color:"#f1f5f9"}}>{result.verdict}</div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── COMPETITORS ─────────────────────────────────────────────────────────────
function CompetitorsPage() {
  const [query, setQuery] = useState("AI productivity tool");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [showToast, toastNode] = useToast();

  const scan = () => {
    if (!query.trim()) { showToast("Enter a startup description.", "error"); return; }
    setLoading(true); setResults(null);
    setTimeout(() => {
      setLoading(false);
      setResults([
        { name:"Notion AI", traffic:"12.4M/mo", funding:"$343M", score:88, pos:"All-in-one workspace" },
        { name:"Otter.ai",  traffic:"3.2M/mo",  funding:"$63M",  score:74, pos:"Meeting transcription" },
        { name:"Jasper",    traffic:"2.8M/mo",  funding:"$131M", score:71, pos:"AI copywriting" },
        { name:"Copy.ai",   traffic:"1.9M/mo",  funding:"$13.9M",score:65, pos:"Marketing copy" },
        { name:"Writesonic",traffic:"1.1M/mo",  funding:"$2.6M", score:58, pos:"Content generation" },
      ]);
      showToast("Competitor scan complete!", "success");
    }, 1800);
  };

  return (
    <div className="sf-page">
      {toastNode}
      <div className="sf-feature-card">
        <div className="sf-feature-badge"><Icon.TrendingUp /> Competitor Intelligence</div>
        <h1 className="sf-feature-title">Know your battlefield.</h1>
        <p className="sf-feature-sub">Auto-discover competitors, traffic estimates, and positioning gaps.</p>
        <div className="sf-search-row">
          <input type="text" className="sf-search-field" placeholder="Describe your startup or market..."
            value={query} onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key==="Enter" && scan()} />
          <button className="sf-action-btn" onClick={scan} disabled={loading}>
            {loading ? <><Icon.Loader /> Scanning...</> : <><Icon.Sparkles /> Scan</>}
          </button>
        </div>
      </div>

      {results && (
        <div className="sf-feature-card" style={{padding:0,overflow:"hidden"}}>
          <div style={{padding:"18px 24px",borderBottom:"1px solid rgba(255,255,255,0.07)",fontSize:14,fontWeight:600,color:"#f1f5f9"}}>
            Found {results.length} competitors
          </div>
          <div>
            {results.map((r,i) => (
              <div key={i} style={{
                display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr 80px",
                alignItems:"center",gap:16,padding:"16px 24px",
                borderBottom:i<results.length-1?"1px solid rgba(255,255,255,0.05)":"none",
                transition:"background .15s",
              }}
                onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.03)"}
                onMouseLeave={e=>e.currentTarget.style.background="transparent"}
              >
                <div>
                  <div style={{fontSize:14,fontWeight:600,color:"#f1f5f9"}}>{r.name}</div>
                  <div style={{fontSize:12,color:"#64748b",marginTop:2}}>{r.pos}</div>
                </div>
                <div style={{fontSize:13,color:"#94a3b8"}}>{r.traffic}</div>
                <div style={{fontSize:13,color:"#94a3b8"}}>{r.funding}</div>
                <div style={{width:"100%",background:"rgba(255,255,255,0.07)",borderRadius:4,height:6}}>
                  <div style={{width:`${r.score}%`,height:"100%",background:"linear-gradient(90deg,#7c3aed,#06b6d4)",borderRadius:4}}/>
                </div>
                <div style={{fontSize:13,fontWeight:700,color:r.score>=80?"#10b981":r.score>=65?"#8b5cf6":"#94a3b8",textAlign:"right"}}>{r.score}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── PITCH DECK ───────────────────────────────────────────────────────────────
function PitchDeckPage() {
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [deck, setDeck] = useState(null);
  const [showToast, toastNode] = useToast();

  const generate = () => {
    if (!idea.trim()) { showToast("Describe your startup first.", "error"); return; }
    setLoading(true); setDeck(null);
    setTimeout(() => {
      setLoading(false);
      setDeck([
        { slide:1, title:"Problem",       preview:"The problem you solve for your customers...",       color:"#7c3aed" },
        { slide:2, title:"Solution",      preview:"Your unique AI-powered approach...",                color:"#06b6d4" },
        { slide:3, title:"Market Size",   preview:"$4.8B TAM · $1.2B SAM · $240M SOM",               color:"#10b981" },
        { slide:4, title:"Product",       preview:"Core features, demo flow, and key screenshots...", color:"#ec4899" },
        { slide:5, title:"Traction",      preview:"1,200 users · $24K MRR · 18% MoM growth",         color:"#f59e0b" },
        { slide:6, title:"Business Model",preview:"Usage-based SaaS · $29/mo Starter · $99 Pro",     color:"#8b5cf6" },
        { slide:7, title:"Team",          preview:"Ex-Google, ex-Stripe, 3 prior exits...",            color:"#06b6d4" },
        { slide:8, title:"Ask",           preview:"Raising $2M Seed · 18mo runway · Product + GTM",   color:"#7c3aed" },
      ]);
      showToast("Pitch deck generated!", "success");
    }, 2400);
  };

  return (
    <div className="sf-page">
      {toastNode}
      <div className="sf-feature-card">
        <div className="sf-feature-badge"><Icon.Presentation /> AI Pitch Deck Generator</div>
        <h1 className="sf-feature-title">Investor-ready deck <span className="sf-highlight">in 60 seconds.</span></h1>
        <div className="sf-search-row">
          <input type="text" className="sf-search-field"
            placeholder="e.g. AI-powered cold email tool for sales teams"
            value={idea} onChange={e => setIdea(e.target.value)}
            onKeyDown={e => e.key==="Enter" && generate()} />
          <button className="sf-action-btn" onClick={generate} disabled={loading}>
            {loading ? <><Icon.Loader /> Generating...</> : <><Icon.Sparkles /> Generate deck</>}
          </button>
        </div>
      </div>

      {loading && (
        <div className="sf-feature-card" style={{textAlign:"center",padding:"40px"}}>
          <div style={{display:"flex",justifyContent:"center",marginBottom:14}}><Icon.Loader /></div>
          <div style={{fontSize:14,color:"#94a3b8"}}>Building your investor-ready deck...</div>
        </div>
      )}

      {deck && !loading && (
        <>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12}}>
            {deck.map(s => (
              <div key={s.slide} className="sf-stat-card" style={{cursor:"pointer",transition:"all .2s"}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(124,58,237,0.35)";e.currentTarget.style.transform="translateY(-2px)"}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor="";e.currentTarget.style.transform=""}}>
                <div style={{width:"100%",height:70,borderRadius:8,background:`${s.color}18`,border:`1px solid ${s.color}33`,marginBottom:10,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,color:s.color,fontWeight:800}}>{s.slide}</div>
                <div style={{fontSize:13,fontWeight:700,color:"#f1f5f9",marginBottom:5}}>{s.title}</div>
                <div style={{fontSize:11.5,color:"#64748b",lineHeight:1.5}}>{s.preview}</div>
              </div>
            ))}
          </div>
          <div style={{display:"flex",gap:10}}>
            <button className="sf-action-btn" onClick={()=>showToast("Downloading PDF...", "info")}><Icon.Download /> Download PDF</button>
            <button className="sf-generate-btn" style={{display:"flex",alignItems:"center",gap:7,padding:"11px 20px",borderRadius:12,fontSize:14,fontWeight:600,cursor:"pointer"}}
              onClick={()=>showToast("Presentation mode ready!", "success")}>
              Present
            </button>
          </div>
        </>
      )}
    </div>
  );
}

// ─── BRANDING ─────────────────────────────────────────────────────────────────
function BrandingPage() {
  const [desc, setDesc] = useState("");
  const [loading, setLoading] = useState(false);
  const [brand, setBrand] = useState(null);
  const [showToast, toastNode] = useToast();

  const palettes = [
    ["#6c6fff","#22d3ee","#0d0d1a"],
    ["#7c3aed","#ec4899","#0f0f1a"],
    ["#10b981","#06b6d4","#0a1628"],
    ["#f59e0b","#ef4444","#1a0f00"],
    ["#8b5cf6","#a855f7","#0d0020"],
  ];

  const generate = () => {
    if (!desc.trim()) { showToast("Describe your startup first.", "error"); return; }
    setLoading(true); setBrand(null);
    setTimeout(() => {
      setLoading(false);
      const pal = palettes[Math.floor(Math.random()*palettes.length)];
      setBrand({
        names: ["Nexora","Velox","Orbient","Lumara","Zynthr","Flarex"],
        taglines: ["Ship faster. Scale smarter.","Built for builders.","The future, forged today."],
        palette: pal,
        fonts: { heading:"Syne", body:"DM Sans" },
        logoStyle: "Wordmark + icon mark",
      });
      showToast("Brand identity generated!", "success");
    }, 1900);
  };

  return (
    <div className="sf-page">
      {toastNode}
      <div className="sf-feature-card">
        <div className="sf-feature-badge"><Icon.Palette /> AI Branding Generator</div>
        <h1 className="sf-feature-title">Full brand identity <span className="sf-highlight">in 60 seconds.</span></h1>
        <div className="sf-search-row">
          <input type="text" className="sf-search-field" placeholder="Describe your startup..."
            value={desc} onChange={e => setDesc(e.target.value)}
            onKeyDown={e => e.key==="Enter" && generate()} />
          <button className="sf-action-btn" onClick={generate} disabled={loading}>
            {loading ? <><Icon.Loader /> Generating...</> : <><Icon.Sparkles /> Generate brand</>}
          </button>
        </div>
      </div>

      {loading && (
        <div className="sf-feature-card" style={{textAlign:"center",padding:"40px"}}>
          <div style={{display:"flex",justifyContent:"center",marginBottom:14}}><Icon.Loader /></div>
          <div style={{fontSize:14,color:"#94a3b8"}}>Crafting your brand identity...</div>
        </div>
      )}

      {brand && !loading && (
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <div className="sf-section-card">
            <div className="sf-section-head">Brand Names</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:8,marginTop:4}}>
              {brand.names.map((n,i) => (
                <div key={i} style={{
                  padding:"8px 16px",borderRadius:20,border:"1px solid rgba(124,58,237,0.28)",
                  background:"rgba(124,58,237,0.1)",fontSize:13.5,fontWeight:600,
                  color:"#e2e8f0",cursor:"pointer",transition:"all .15s",
                }}
                  onMouseEnter={e=>{e.currentTarget.style.background="rgba(124,58,237,0.22)";e.currentTarget.style.borderColor="rgba(124,58,237,0.5)"}}
                  onMouseLeave={e=>{e.currentTarget.style.background="rgba(124,58,237,0.1)";e.currentTarget.style.borderColor="rgba(124,58,237,0.28)"}}
                  onClick={()=>showToast(`${n} copied!`,"success")}
                >{n}</div>
              ))}
            </div>
            <div style={{marginTop:16}}>
              <div style={{fontSize:12,color:"#64748b",marginBottom:8,fontWeight:600}}>TAGLINES</div>
              {brand.taglines.map((t,i) => (
                <div key={i} style={{fontSize:13.5,color:"#94a3b8",padding:"6px 0",borderBottom:"1px solid rgba(255,255,255,0.04)"}}>{t}</div>
              ))}
            </div>
          </div>
          <div className="sf-section-card">
            <div className="sf-section-head">Color Palette</div>
            <div style={{display:"flex",gap:12,marginTop:8,marginBottom:16}}>
              {brand.palette.map((c,i) => (
                <div key={i} style={{textAlign:"center"}}>
                  <div style={{width:52,height:52,borderRadius:12,background:c,border:"1px solid rgba(255,255,255,0.1)",marginBottom:6}}/>
                  <div style={{fontSize:10,color:"#64748b",fontFamily:"monospace"}}>{c}</div>
                </div>
              ))}
            </div>
            <div style={{fontSize:12,color:"#64748b",marginBottom:4,fontWeight:600}}>TYPOGRAPHY</div>
            <div style={{fontSize:13.5,color:"#94a3b8"}}>Heading: <strong style={{color:"#e2e8f0"}}>{brand.fonts.heading}</strong></div>
            <div style={{fontSize:13.5,color:"#94a3b8",marginTop:4}}>Body: <strong style={{color:"#e2e8f0"}}>{brand.fonts.body}</strong></div>
            <div style={{marginTop:12,fontSize:12,color:"#64748b",fontWeight:600}}>LOGO STYLE</div>
            <div style={{fontSize:13.5,color:"#94a3b8",marginTop:4}}>{brand.logoStyle}</div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── ROADMAP ─────────────────────────────────────────────────────────────────
const quarters = [
  { id:"q1",q:"Q1 2025",status:"done",   title:"Foundation",  budget:"$80K",  tasks:["Hire founding 3 (CTO, design, growth)","Onboard first 100 design partners","Ship MVP closed beta","Set up data warehouse"] },
  { id:"q2",q:"Q2 2025",status:"active", title:"Validation",  budget:"$145K", tasks:["Public launch on Product Hunt","Series of investor conversations","First 1,000 paying users","Launch AI agent v2"] },
  { id:"q3",q:"Q3 2025",status:"planned",title:"Scale",       budget:"$320K", tasks:["Close seed round ($4M)","Launch enterprise tier","Hire 6 engineers + 2 GTM","Partner with 3 hyperscalers"] },
  { id:"q4",q:"Q4 2025",status:"planned",title:"Expansion",   budget:"$410K", tasks:["EU + APAC launch","Marketplace + API platform","SOC 2 Type II","Reach $1M ARR"] },
  { id:"q5",q:"Q1 2026",status:"planned",title:"Series A prep",budget:"$580K",tasks:["Mid-market expansion","Mobile app launch","Hire VP Sales","Data team build-out"] },
];
const statusColors = { done:"#10b981", active:"#06b6d4", planned:"#64748b" };
const hiringPlan = [
  { count:6, role:"Engineering", color:"#7c3aed" },
  { count:2, role:"Design",      color:"#ec4899" },
  { count:3, role:"GTM",         color:"#06b6d4" },
  { count:1, role:"Operations",  color:"#f59e0b" },
];

function RoadmapPage() {
  const [statuses, setStatuses] = useState({ q1:"done",q2:"active",q3:"planned",q4:"planned",q5:"planned" });
  const [showToast, toastNode] = useToast();

  const cycle = (id) => {
    const order = ["planned","active","done"];
    setStatuses(prev => {
      const next = order[(order.indexOf(prev[id])+1)%3];
      showToast(`Marked ${quarters.find(q=>q.id===id)?.title} as ${next}`, "success");
      return { ...prev, [id]: next };
    });
  };

  return (
    <div className="sf-page">
      {toastNode}
      <div className="sf-feature-card">
        <div className="sf-feature-badge"><Icon.Map /> Startup Roadmap</div>
        <h1 className="sf-feature-title">From idea to <span className="sf-highlight">Series A.</span></h1>
        <p className="sf-feature-sub">5-quarter execution plan with budgets, milestones, and AI-suggested priorities.</p>
      </div>
      <div className="sf-summary-grid">
        {[
          { IconComp:Icon.DollarSign, label:"TOTAL BUDGET", value:"$1535K", bg:"rgba(16,185,129,0.14)",  color:"#10b981" },
          { IconComp:Icon.Target,     label:"MILESTONES",   value:"20",     bg:"rgba(6,182,212,0.14)",   color:"#06b6d4" },
          { IconComp:Icon.Clock,      label:"QUARTERS",     value:"5",      bg:"rgba(245,158,11,0.14)",  color:"#f59e0b" },
        ].map(({ IconComp,label,value,bg,color }) => (
          <div key={label} className="sf-summary-card">
            <div className="sf-summary-icon" style={{ background:bg, color }}><IconComp /></div>
            <div><div className="sf-summary-label">{label}</div><div className="sf-summary-value">{value}</div></div>
          </div>
        ))}
      </div>
      <div className="sf-timeline-section">
        <h2 className="sf-section-title-sm">Execution Timeline</h2>
        {quarters.map((q,i) => {
          const st = statuses[q.id];
          return (
            <div key={q.id} className="sf-timeline-item">
              <div className="sf-tl-left">
                <div className="sf-tl-dot" style={{ background:st!=="planned"?statusColors[st]:"transparent", borderColor:statusColors[st] }} />
                {i < quarters.length-1 && <div className="sf-tl-line" />}
              </div>
              <div className="sf-tl-card">
                <div className="sf-tl-header">
                  <div className="sf-tl-meta">
                    <span className="sf-tl-q">{q.q}</span>
                    <button className="sf-tl-status" onClick={()=>cycle(q.id)}
                      style={{ background:`${statusColors[st]}22`, color:statusColors[st], border:"none", cursor:"pointer", borderRadius:20, padding:"3px 9px", fontSize:11, fontWeight:600, fontFamily:"inherit" }}>
                      {st}
                    </button>
                  </div>
                  <span className="sf-tl-budget">Budget <strong>{q.budget}</strong></span>
                </div>
                <h3 className="sf-tl-title">{q.title}</h3>
                <div className="sf-task-grid">
                  {q.tasks.map((t,j) => <div key={j} className="sf-task"><span className="sf-task-dot" />{t}</div>)}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="sf-hiring-section">
        <h2 className="sf-section-title-sm sf-section-title-icon"><Icon.Users /> Hiring Plan</h2>
        <div className="sf-hiring-grid">
          {hiringPlan.map(({ count,role,color }) => (
            <div key={role} className="sf-hiring-card">
              <div className="sf-hiring-icon" style={{ background:`${color}22`, color }}><Icon.Users /></div>
              <div className="sf-hiring-count">{count}</div>
              <div className="sf-hiring-role">{role}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── AI CO-FOUNDER ────────────────────────────────────────────────────────────
const quickPrompts = [
  "Help me validate my startup idea",
  "What pricing model should I use?",
  "How do I find my first 10 customers?",
  "Should I raise a pre-seed or bootstrap?",
];

const aiResponses = {
  "Help me validate my startup idea": "Great question! Start with 20 discovery calls — not to sell, but to listen. Look for 3 signals: (1) they've tried to solve this before, (2) they'd pay for it today, (3) they're embarrassed by their current workaround. If 15 of 20 have all 3, you've got a real problem.",
  "What pricing model should I use?": "For early-stage B2B: charge per seat or per usage. Seat pricing is predictable; usage-based scales with customer success. I'd start with seat-based ($29-$99/mo), add a usage cap, then migrate power users to usage-based. Flat pricing kills you at scale.",
  "How do I find my first 10 customers?": "Don't do inbound yet. Go direct: (1) Post in 3 niche Slack/Discord communities where your ICP hangs out. (2) DM 50 LinkedIn connections in your ICP. (3) List on Product Hunt, Betalist, and HN Show HN. Your first 10 should come from your network + warm intros.",
  "Should I raise a pre-seed or bootstrap?": "Bootstrap if: you have personal runway for 12+ months and can reach $5K MRR in 6 months. Raise if: your market requires speed, your competition is funded, or you need enterprise sales. Pre-seed is $500K-$2M — only raise if you can show strong conviction metrics within 18 months.",
};

function AICoFounderPage() {
  const [messages, setMessages] = useState([
    { role:"ai", text:"Hey 👋 I'm your AI Co-Founder. I've worked with 1,200+ founders. What's on your mind today?", time:"11:03" }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:"smooth" }); }, [messages]);

  function send(text) {
    if (!text.trim() || typing) return;
    const now = new Date().toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",hour12:false});
    setMessages(p => [...p, { role:"user", text:text.trim(), time:now }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const reply = aiResponses[text.trim()] || "Great insight! Based on your startup context, I'd recommend focusing on the highest-leverage action: talk to 5 potential customers this week and come back with their exact words about the problem. That'll clarify everything.";
      setMessages(p => [...p, { role:"ai", text:reply, time:new Date().toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",hour12:false}) }]);
      setTyping(false);
    }, 1000 + Math.random()*600);
  }

  return (
    <div className="sf-page sf-chat-page">
      <div className="sf-feature-card sf-chat-header-card">
        <div className="sf-feature-badge"><Icon.Sparkles /> AI Co-Founder · GPT-5</div>
        <h1 className="sf-feature-title">Your AI mentor, <span className="sf-highlight">always on.</span></h1>
      </div>
      <div className="sf-chat-container">
        <div className="sf-messages">
          {messages.map((msg,i) => (
            <div key={i} className={`sf-msg${msg.role==="user"?" sf-msg-user":" sf-msg-ai"}`}>
              {msg.role==="ai" && <div className="sf-ai-bubble-icon"><Icon.Sparkles /></div>}
              <div className="sf-bubble">
                <span>{msg.text}</span>
                <span className="sf-msg-time">{msg.time}</span>
              </div>
            </div>
          ))}
          {typing && (
            <div className="sf-msg sf-msg-ai">
              <div className="sf-ai-bubble-icon"><Icon.Sparkles /></div>
              <div className="sf-bubble" style={{padding:"12px 17px"}}>
                <span style={{display:"flex",gap:5,alignItems:"center"}}>
                  {[0,1,2].map(i=><span key={i} style={{width:7,height:7,borderRadius:"50%",background:"#8b5cf6",animation:`sfTyping 1s ${i*0.2}s infinite`}}/>)}
                </span>
              </div>
            </div>
          )}
          <div ref={bottomRef}/>
        </div>
        <div className="sf-prompts-area">
          <span className="sf-prompts-label">Try one of these</span>
          <div className="sf-prompt-chips">
            {quickPrompts.map(p => (
              <button key={p} className="sf-prompt-chip" onClick={() => send(p)}>{p}</button>
            ))}
          </div>
        </div>
        <div className="sf-chat-input-row">
          <button className="sf-mic-btn"><Icon.Mic /></button>
          <input type="text" className="sf-chat-input" placeholder="Ask anything..."
            value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key==="Enter" && send(input)} />
          <button className="sf-send-btn" onClick={() => send(input)}><Icon.Send /></button>
        </div>
      </div>
    </div>
  );
}

// ─── SETTINGS ─────────────────────────────────────────────────────────────────
const settingsSections = [
  { id:"profile",       label:"Profile",       IconComp:Icon.User       },
  { id:"workspace",     label:"Workspace",     IconComp:Icon.Settings   },
  { id:"subscription",  label:"Subscription",  IconComp:Icon.CreditCard },
  { id:"api-keys",      label:"API Keys",      IconComp:Icon.Key        },
  { id:"notifications", label:"Notifications", IconComp:Icon.Bell       },
  { id:"security",      label:"Security",      IconComp:Icon.Shield     },
];

function SettingsPage() {
  const { user } = useAuth();
  const [active, setActive] = useState("profile");
  const [theme, setTheme] = useState("dark");
  const [notifs, setNotifs] = useState({ weekly:true, aiReady:true, investor:true, product:false });
  const [profileForm, setProfileForm] = useState({ name: user?.name||"Founder", email: user?.email||"founder@startup.ai", role:"Founder", company:"Acme Startup" });
  const [apiKeyCopied, setApiKeyCopied] = useState(false);
  const [showToast, toastNode] = useToast();

  const copyKey = () => {
    navigator.clipboard.writeText("sf_live_••••••••••••Hk2pX9").catch(()=>{});
    setApiKeyCopied(true);
    showToast("API key copied!", "success");
    setTimeout(() => setApiKeyCopied(false), 2000);
  };

  return (
    <div className="sf-page">
      {toastNode}
      <div className="sf-feature-card">
        <div className="sf-feature-badge"><Icon.Settings /> Settings</div>
        <h1 className="sf-settings-title">Manage your account</h1>
      </div>
      <div className="sf-settings-body">
        <nav className="sf-settings-nav">
          {settingsSections.map(({ id, label, IconComp }) => (
            <button key={id} className={`sf-settings-nav-item${active===id?" sf-settings-nav-active":""}`} onClick={() => setActive(id)}>
              <IconComp /> {label}
            </button>
          ))}
        </nav>
        <div className="sf-settings-content">
          {active==="profile" && (
            <div className="sf-settings-section">
              <h2 className="sf-settings-section-title">Profile</h2>
              <div className="sf-avatar-row">
                <div className="sf-settings-avatar">{user?.avatar||"F"}</div>
                <button className="sf-upload-btn"><Icon.Upload /> Upload new</button>
              </div>
              <div className="sf-form-grid">
                {[
                  { label:"Full name",  key:"name",    type:"text"  },
                  { label:"Email",      key:"email",   type:"email" },
                  { label:"Role",       key:"role",    type:"text"  },
                  { label:"Company",    key:"company", type:"text"  },
                ].map(f => (
                  <div key={f.key} className="sf-form-group">
                    <label>{f.label}</label>
                    <input type={f.type} value={profileForm[f.key]}
                      onChange={e => setProfileForm(p => ({...p, [f.key]:e.target.value}))} />
                  </div>
                ))}
              </div>
              <div className="sf-theme-group">
                <label>Theme</label>
                <div className="sf-theme-toggle">
                  <button className={`sf-theme-btn${theme==="dark"?" sf-theme-active":""}`} onClick={() => setTheme("dark")}>🌙 Dark</button>
                  <button className={`sf-theme-btn${theme==="light"?" sf-theme-active":""}`} onClick={() => setTheme("light")}>☀️ Light</button>
                </div>
              </div>
              <button className="sf-save-btn" onClick={() => showToast("Profile saved!", "success")}>Save changes</button>
            </div>
          )}
          {active==="workspace" && (
            <div className="sf-settings-section">
              <h2 className="sf-settings-section-title">Workspace</h2>
              <div className="sf-form-stack">
                <div className="sf-form-group"><label>Workspace name</label><input type="text" defaultValue="Acme Startup" /></div>
                <div className="sf-form-group"><label>Workspace URL</label><input type="text" defaultValue="acme.startupforge.ai" /></div>
              </div>
              <button className="sf-save-btn" onClick={() => showToast("Workspace saved!", "success")}>Save</button>
            </div>
          )}
          {active==="subscription" && (
            <div className="sf-settings-section">
              <div className="sf-plan-card">
                <span className="sf-plan-badge">PRO PLAN</span>
                <div className="sf-plan-price">$29<span>/month</span></div>
                <div className="sf-plan-next">Next billing on Aug 12, 2025</div>
                <div className="sf-plan-actions">
                  <button className="sf-manage-btn" onClick={() => showToast("Redirecting to billing...", "info")}>Manage payment</button>
                  <button className="sf-cancel-btn" onClick={() => showToast("Plan cancellation requested.", "error")}>Cancel plan</button>
                </div>
              </div>
              <div className="sf-usage-card">
                <h3 className="sf-usage-title">Usage this month</h3>
                {[
                  { label:"AI analyses", val:"42 / unlimited", pct:"40%", color:"#7c3aed" },
                  { label:"Pitch decks", val:"8 / unlimited",  pct:"15%", color:"#06b6d4" },
                  { label:"API calls",   val:"12473 / 50000",  pct:"25%", color:"#7c3aed" },
                ].map(({ label,val,pct,color }) => (
                  <div key={label} className="sf-usage-row">
                    <span className="sf-usage-label">{label}</span>
                    <div className="sf-usage-bar"><div className="sf-usage-fill" style={{ width:pct, background:color }} /></div>
                    <span className="sf-usage-count">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {active==="api-keys" && (
            <div className="sf-settings-section">
              <h2 className="sf-settings-section-title">API Keys</h2>
              <div className="sf-api-key-row">
                <span className="sf-api-key-text">sf_live_••••••••••••Hk2pX9</span>
                <button className="sf-copy-btn" onClick={copyKey} style={{display:"flex",alignItems:"center",gap:5}}>
                  {apiKeyCopied ? <><Icon.Check /> Copied!</> : <><Icon.Copy /> Copy</>}
                </button>
              </div>
              <button className="sf-save-btn" onClick={() => showToast("New API key generated!", "success")}>Generate new key</button>
            </div>
          )}
          {active==="notifications" && (
            <div className="sf-settings-section">
              <h2 className="sf-settings-section-title">Notifications</h2>
              {[
                { key:"weekly",   label:"Email me weekly digest" },
                { key:"aiReady",  label:"Notify when AI report is ready" },
                { key:"investor", label:"Investor match alerts" },
                { key:"product",  label:"Product updates" },
              ].map(({ key, label }) => (
                <div key={key} className="sf-notif-item">
                  <span>{label}</span>
                  <input type="checkbox" checked={notifs[key]} className="sf-checkbox"
                    onChange={e => {
                      setNotifs(p => ({ ...p, [key]:e.target.checked }));
                      showToast(`${label} ${e.target.checked?"enabled":"disabled"}`, "success");
                    }} />
                </div>
              ))}
            </div>
          )}
          {active==="security" && (
            <div className="sf-settings-section">
              <h2 className="sf-settings-section-title">Security</h2>
              <div className="sf-security-item">
                <div><div className="sf-security-label">Two-factor authentication</div><div className="sf-security-sub">Recommended for all accounts</div></div>
                <button className="sf-enable-btn" onClick={() => showToast("2FA setup initiated!", "info")}>Enable</button>
              </div>
              <div className="sf-security-item">
                <div><div className="sf-security-label">Active sessions</div><div className="sf-security-sub">3 devices</div></div>
                <button className="sf-enable-btn" onClick={() => showToast("Session details sent to email.", "success")}>Review</button>
              </div>
              <button className="sf-delete-btn" onClick={() => showToast("Please contact support to delete account.", "error")}>Delete account</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── GLOBAL STYLES (injected once) ───────────────────────────────────────────
const GLOBAL_CSS = `
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes sfToastIn { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
@keyframes sfTyping { 0%,80%,100% { transform:scale(0.7); opacity:.4; } 40% { transform:scale(1); opacity:1; } }
`;

// ─── MAIN EXPORT ──────────────────────────────────────────────────────────────
export default function Dashboard() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const path      = location.pathname;
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (path === "/dashboard" || path === "/dashboard/") {
      navigate("/dashboard/overview", { replace: true });
    }
  }, [path, navigate]);

  const pageMap = {
    "/dashboard/overview":    <OverviewPage    onNavigate={navigate} />,
    "/dashboard/analyzer":    <AnalyzerPage />,
    "/dashboard/competitors": <CompetitorsPage />,
    "/dashboard/pitch-deck":  <PitchDeckPage />,
    "/dashboard/branding":    <BrandingPage />,
    "/dashboard/roadmap":     <RoadmapPage />,
    "/dashboard/chat":        <AICoFounderPage />,
    "/dashboard/settings":    <SettingsPage />,
  };

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <div className="sf-layout">
        <Sidebar currentPath={path} onNavigate={navigate} collapsed={collapsed} setCollapsed={setCollapsed} />
        <div className="sf-main">
          <TopBar onNavigate={navigate} />
          <div className="sf-content">
            {pageMap[path] || <OverviewPage onNavigate={navigate} />}
          </div>
        </div>
      </div>
    </>
  );
}
