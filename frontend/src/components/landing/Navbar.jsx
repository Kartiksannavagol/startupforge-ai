import { Link } from 'react-router-dom'
export default function Navbar() {
  return (
    <nav style={{ position:'fixed',top:0,left:0,right:0,zIndex:100,display:'flex',justifyContent:'center',padding:'16px 20px' }}>
      <div style={{ width:'100%',maxWidth:1100,display:'flex',alignItems:'center',justifyContent:'space-between',padding:'10px 22px',borderRadius:18,background:'rgba(14,17,26,0.88)',backdropFilter:'blur(24px)',border:'1px solid rgba(255,255,255,0.08)' }}>
        {/* Logo */}
        <div style={{ display:'flex',alignItems:'center',gap:10,fontWeight:700,fontSize:15,color:'#fff' }}>
          <div style={{ width:32,height:32,borderRadius:10,background:'linear-gradient(135deg,#7C6FFF,#a78bfa)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 1.5L10.2 6.2L15 7.2L11.5 10.5L12.4 15.2L8 12.8L3.6 15.2L4.5 10.5L1 7.2L5.8 6.2L8 1.5Z" fill="white" fillOpacity=".92"/>
            </svg>
          </div>
          StartupForge <span style={{ color:'#7C6FFF' }}>AI</span>
        </div>

        {/* Links */}
        <ul style={{ display:'flex',gap:32,listStyle:'none' }}>
          {['Features','Workflow','Dashboard','Pricing','Customers'].map(item => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`} style={{ fontSize:14,fontWeight:500,color:'rgba(240,240,248,0.55)',transition:'color .2s' }}
                onMouseEnter={e => e.target.style.color='#fff'}
                onMouseLeave={e => e.target.style.color='rgba(240,240,248,0.55)'}
              >{item}</a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div style={{ display:'flex',alignItems:'center',gap:14 }}>
          <Link to="/signin">
  <button
    style={{
      background: 'none',
      border: 'none',
      fontSize: 14,
      fontWeight: 500,
      color: 'rgba(240,240,248,0.6)',
    }}
  >
    Sign in
  </button>
</Link>
          <Link to="/signup">
  <button
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '9px 20px',
      borderRadius: 11,
      background: 'linear-gradient(135deg,#7C6FFF,#9b5cf6)',
      fontSize: 14,
      fontWeight: 600,
      color: '#fff',
      transition: 'opacity .2s',
      border: 'none',
      cursor: 'pointer',
    }}
  >
    Start Free
  </button>
</Link>
        </div>
      </div>
    </nav>
  )
}
