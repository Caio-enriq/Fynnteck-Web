import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

const Node = ({ label, x, y, type='screen' }: any) => (
  <div style={{ position:'absolute', left:x, top:y, width:150, height:50,
    background: type==='screen'?'#EFF6FF':'#F0FDF4',
    border:`1.5px solid ${type==='screen'?'#2563EB':'#10B981'}`,
    borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center',
    textAlign:'center', font:`${type==='screen'?'600':'500'} 12px/16px Inter,sans-serif`,
    color:type==='screen'?'#1E40AF':'#065F46', padding:'0 8px', zIndex:2 }}>
    {label}
  </div>
)

export default function UserFlowPage() {
  const navigate = useNavigate()
  return (
    <div style={{ minHeight:'100vh', background:'#F8FAFC', padding:'32px 24px' }}>
      <button onClick={() => navigate('/')} style={{ display:'inline-flex', alignItems:'center', gap:8, font:'500 13px/20px Inter,sans-serif', color:'#64748B', padding:'8px 16px', borderRadius:999, background:'white', border:'1px solid #E2E8F0', cursor:'pointer', marginBottom:24 }}>
        <ChevronLeft size={16} /> Voltar ao Navigator
      </button>
      <h1 style={{ font:'700 24px/32px Inter,sans-serif', color:'#0F172A', textAlign:'center', marginBottom:8 }}>User Flow — FinTrack</h1>
      <p style={{ font:'400 14px/20px Inter,sans-serif', color:'#64748B', textAlign:'center', marginBottom:32 }}>Diagrama de navegação completo do aplicativo</p>

      <div style={{ overflowX:'auto' }}>
        <div style={{ position:'relative', width:1300, height:960, margin:'0 auto' }}>
          <svg style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none', overflow:'visible' }}>
            <defs>
              <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#94A3B8"/>
              </marker>
            </defs>
            {/* Auth arrows */}
            <line x1="225" y1="110" x2="320" y2="110" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arr)"/>
            <line x1="395" y1="130" x2="395" y2="170" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arr)"/>
            {/* Auth to Dashboard */}
            <line x1="225" y1="140" x2="225" y2="300" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arr)"/>
            {/* Dashboard branches */}
            <line x1="225" y1="350" x2="100" y2="430" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arr)"/>
            <line x1="225" y1="350" x2="300" y2="430" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arr)"/>
            <line x1="225" y1="350" x2="480" y2="430" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arr)"/>
            <line x1="225" y1="350" x2="680" y2="430" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arr)"/>
            <line x1="225" y1="350" x2="100" y2="600" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arr)"/>
            <line x1="225" y1="350" x2="480" y2="600" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arr)"/>
            <line x1="225" y1="350" x2="680" y2="600" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arr)"/>
            {/* Sub-branches */}
            <line x1="175" y1="480" x2="175" y2="540" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arr)"/>
            <line x1="375" y1="480" x2="375" y2="540" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arr)"/>
            <line x1="555" y1="480" x2="555" y2="540" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arr)"/>
            <line x1="755" y1="480" x2="755" y2="540" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arr)"/>
            <line x1="175" y1="650" x2="175" y2="710" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arr)"/>
            <line x1="555" y1="650" x2="555" y2="710" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arr)"/>
            <line x1="755" y1="650" x2="755" y2="710" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arr)"/>
            {/* Web group */}
            <line x1="980" y1="110" x2="1050" y2="110" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arr)"/>
            <line x1="1125" y1="140" x2="1125" y2="210" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arr)"/>
            <line x1="1125" y1="260" x2="1125" y2="330" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arr)"/>
            <line x1="1125" y1="380" x2="1125" y2="450" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arr)"/>
            <line x1="1125" y1="500" x2="1125" y2="570" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arr)"/>
            {/* Arrow labels */}
            <text x="240" y="220" fontSize="11" fill="#64748B" fontFamily="Inter">autenticado</text>
            <text x="245" y="105" fontSize="10" fill="#64748B" fontFamily="Inter">Esqueceu?</text>
          </svg>

          {/* Auth */}
          <div style={{ position:'absolute', left:20, top:20, font:'600 10px/16px Inter,sans-serif', color:'#94A3B8', textTransform:'uppercase', letterSpacing:'0.08em' }}>ENTRADA / AUTENTICAÇÃO</div>
          <Node label="Login Screen" x={150} y={85} />
          <Node label="Forgot Password" x={320} y={85} type="action" />
          <Node label="Reset Link Sent" x={320} y={170} type="action" />

          {/* Mobile */}
          <div style={{ position:'absolute', left:20, top:270, font:'600 10px/16px Inter,sans-serif', color:'#94A3B8', textTransform:'uppercase', letterSpacing:'0.08em' }}>MOBILE APP</div>
          <Node label="Mobile Dashboard" x={150} y={300} />
          <Node label="Add Expense" x={25} y={430} />
          <Node label="Expense List" x={225} y={430} />
          <Node label="Categories" x={405} y={430} />
          <Node label="Payment Methods" x={605} y={430} />
          <Node label="Success Feedback" x={25} y={540} type="action" />
          <Node label="Edit Expense" x={225} y={540} type="action" />
          <Node label="Create Category" x={405} y={540} type="action" />
          <Node label="Create Method" x={605} y={540} type="action" />
          <Node label="Filters & Search" x={25} y={600} />
          <Node label="Settings" x={405} y={600} />
          <Node label="Export Reports" x={605} y={600} />
          <Node label="Filtered Results" x={25} y={710} type="action" />
          <Node label="Alert Config" x={405} y={710} type="action" />
          <Node label="PDF/Excel Preview" x={605} y={710} type="action" />

          {/* AI Mobile */}
          <Node label="AI Insights Mobile" x={850} y={300} />
          <svg style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none', overflow:'visible' }}>
            <line x1="300" y1="325" x2="850" y2="325" stroke="#8B5CF6" strokeWidth="1.5" strokeDasharray="6,3" markerEnd="url(#arr)"/>
            <text x="530" y="315" fontSize="10" fill="#8B5CF6" fontFamily="Inter">IA Insights</text>
          </svg>

          {/* Web */}
          <div style={{ position:'absolute', left:980, top:60, font:'600 10px/16px Inter,sans-serif', color:'#94A3B8', textTransform:'uppercase', letterSpacing:'0.08em' }}>WEB APP (entrada separada)</div>
          <div style={{ position:'absolute', left:960, top:80, width:300, height:560, border:'1px dashed #CBD5E1', borderRadius:12 }} />
          <Node label="Web Dashboard" x={1050} y={90} />
          <Node label="Analytics" x={1050} y={215} />
          <Node label="AI Insights Panel" x={1050} y={340} />
          <Node label="Reports" x={1050} y={465} />
          <Node label="Web Settings" x={1050} y={590} />

          {/* Legend */}
          <div style={{ position:'absolute', bottom:20, right:20, background:'white', borderRadius:12, padding:16, boxShadow:'0 1px 3px rgba(0,0,0,0.08)' }}>
            <div style={{ font:'600 11px/16px Inter,sans-serif', color:'#64748B', marginBottom:10 }}>LEGENDA</div>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8 }}>
              <div style={{ width:30, height:18, background:'#EFF6FF', border:'1.5px solid #2563EB', borderRadius:4 }}/>
              <span style={{ font:'400 12px/16px Inter,sans-serif', color:'#64748B' }}>Tela principal</span>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8 }}>
              <div style={{ width:30, height:18, background:'#F0FDF4', border:'1.5px solid #10B981', borderRadius:4 }}/>
              <span style={{ font:'400 12px/16px Inter,sans-serif', color:'#64748B' }}>Ação / Modal</span>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
              <div style={{ width:30, height:2, background:'#8B5CF6', borderRadius:1 }}/>
              <span style={{ font:'400 12px/16px Inter,sans-serif', color:'#64748B' }}>Funcionalidade IA</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
