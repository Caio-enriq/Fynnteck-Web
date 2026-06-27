import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Sparkles, TrendingUp, Clock, Shield } from 'lucide-react'
import MobileShell from '../../layouts/MobileShell'
import StatusBar from '../../components/StatusBar'
import '../../components/components.css'

const insights = [
  { bar:'#EF4444', iconBg:'rgba(239,68,68,0.15)', Icon:TrendingUp, iconColor:'#EF4444', title:'Lazer acima do esperado', sub:'23% a mais que mês passado', extra:'R$ 891,00 gastos', extraColor:'#EF4444' },
  { bar:'#F59E0B', iconBg:'rgba(245,158,11,0.15)', Icon:Clock, iconColor:'#F59E0B', title:'Pico de gastos às sextas', sub:'Alimentação e lazer sobem 40%', extra:'Toda semana', extraColor:'#F59E0B' },
  { bar:'#10B981', iconBg:'rgba(16,185,129,0.15)', Icon:Shield, iconColor:'#10B981', title:'Transporte sob controle', sub:'34% abaixo do limite', extra:'Continue assim!', extraColor:'#10B981' },
]

export default function AIInsightsMobilePage() {
  const navigate = useNavigate()
  return (
    <MobileShell label="AI Insights · Dark">
      <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'#0F172A', overflowY:'auto' }}>
        <StatusBar dark />

        {/* Header */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'8px 24px 0' }}>
          <button onClick={() => navigate('/mobile/dashboard')} style={{ background:'none', border:'none', cursor:'pointer' }}>
            <ChevronLeft size={24} color="white" />
          </button>
          <span style={{ font:'700 20px/28px Inter,sans-serif', color:'white' }}>IA Insights</span>
          <Sparkles size={22} color="#60A5FA" />
        </div>

        {/* Premium banner */}
        <div style={{ margin:'16px 24px 0', borderRadius:20, padding:20, background:'linear-gradient(135deg, #2563EB, #7C3AED, #DB2777)' }}>
          <div style={{ font:'600 11px/16px Inter,sans-serif', color:'rgba(255,255,255,0.7)', marginBottom:6 }}>✨ Powered by IA</div>
          <div style={{ font:'700 17px/24px Inter,sans-serif', color:'white' }}>Análise Financeira Inteligente</div>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginTop:8 }}>
            <span style={{ font:'400 11px/16px Inter,sans-serif', color:'rgba(255,255,255,0.6)' }}>Atualizado agora mesmo</span>
            <div style={{ display:'flex', gap:4 }}>
              {[0,1,2].map(i => <div key={i} style={{ width:6, height:6, borderRadius:'50%', background:'rgba(255,255,255,0.6)' }} />)}
            </div>
          </div>
        </div>

        {/* Insight cards */}
        <div style={{ display:'flex', flexDirection:'column', gap:12, padding:'16px 24px 0' }}>
          {insights.map((ins, i) => (
            <div key={i} style={{ background:'#1E293B', borderRadius:16, padding:16, display:'flex', gap:12, position:'relative', overflow:'hidden' }}>
              <div style={{ position:'absolute', left:0, top:0, bottom:0, width:4, background:ins.bar, borderRadius:'0 2px 2px 0' }} />
              <div style={{ width:40, height:40, borderRadius:12, background:ins.iconBg, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, marginLeft:8 }}>
                <ins.Icon size={20} color={ins.iconColor} />
              </div>
              <div style={{ flex:1 }}>
                <div style={{ font:'600 14px/20px Inter,sans-serif', color:'white' }}>{ins.title}</div>
                <div style={{ font:'400 13px/20px Inter,sans-serif', color:'#94A3B8', marginTop:2 }}>{ins.sub}</div>
                <div style={{ font:'500 12px/16px Inter,sans-serif', color:ins.extraColor, marginTop:4 }}>{ins.extra}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Recommendation */}
        <div style={{ margin:'16px 24px 0', background:'#1E293B', borderRadius:16, padding:20 }}>
          <div style={{ font:'600 12px/16px Inter,sans-serif', color:'#60A5FA', marginBottom:12 }}>💡 Recomendação principal</div>
          <div style={{ background:'rgba(37,99,235,0.15)', borderRadius:12, padding:16 }}>
            <div style={{ font:'700 16px/24px Inter,sans-serif', color:'white' }}>Reduza pedidos de delivery</div>
            <div style={{ font:'400 13px/20px Inter,sans-serif', color:'#94A3B8', marginTop:4 }}>Cancelando 2 pedidos por semana você economiza:</div>
            <div style={{ font:'700 28px/36px Inter,sans-serif', color:'#34D399', marginTop:8 }}>R$ 420/mês</div>
            <div style={{ font:'500 14px/20px Inter,sans-serif', color:'#94A3B8', marginTop:2 }}>R$ 5.040/ano</div>
          </div>
        </div>

        {/* Forecast */}
        <div style={{ margin:'16px 24px 24px', background:'#1E293B', borderRadius:16, padding:20 }}>
          <div style={{ font:'600 13px/20px Inter,sans-serif', color:'#94A3B8', marginBottom:8 }}>Previsão para este mês</div>
          <div style={{ font:'700 32px/40px Inter,sans-serif', color:'white' }}>R$ 3.850,00</div>
          <div style={{ margin:'12px 0 4px', height:8, background:'rgba(255,255,255,0.08)', borderRadius:4, overflow:'hidden' }}>
            <div style={{ width:'90%', height:'100%', background:'linear-gradient(90deg, #2563EB, #60A5FA)', borderRadius:4 }} />
          </div>
          <div style={{ font:'400 12px/16px Inter,sans-serif', color:'#64748B' }}>90% do orçamento projetado</div>
        </div>
      </div>
    </MobileShell>
  )
}
