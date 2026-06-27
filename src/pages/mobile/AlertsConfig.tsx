import { useState, useEffect } from 'react'
import { Edit2, Utensils, Car, Heart, Star, X } from 'lucide-react'
import MobileShell from '../../layouts/MobileShell'
import StatusBar from '../../components/StatusBar'
import BottomNav from '../../components/BottomNav'
import { useApp } from '../../context/AppContext'
import '../../components/components.css'

const iconMap: Record<string, any> = { utensils:Utensils, car:Car, heart:Heart, star:Star }

export default function AlertsConfigPage() {
  const { alerts, updateAlertLimit } = useApp()
  const [globalOn, setGlobalOn] = useState(() => localStorage.getItem('alert_global_on') !== 'false')
  const [warn80, setWarn80] = useState(() => localStorage.getItem('alert_warn_80') !== 'false')
  const [block100, setBlock100] = useState(() => localStorage.getItem('alert_block_100') !== 'false')

  // Edit modal states
  const [editingAlert, setEditingAlert] = useState<any>(null)
  const [newLimit, setNewLimit] = useState('')

  useEffect(() => {
    localStorage.setItem('alert_global_on', String(globalOn))
  }, [globalOn])

  useEffect(() => {
    localStorage.setItem('alert_warn_80', String(warn80))
  }, [warn80])

  useEffect(() => {
    localStorage.setItem('alert_block_100', String(block100))
  }, [block100])

  const handleEditClick = (alertObj: any) => {
    setEditingAlert(alertObj)
    setNewLimit(alertObj.limit.toString())
  }

  const handleSaveLimit = () => {
    if (editingAlert && newLimit) {
      updateAlertLimit(editingAlert.id, parseFloat(newLimit) || 0)
      setEditingAlert(null)
    }
  }

  return (
    <MobileShell label="HF-07 · Alerts Config">
      <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'#F8FAFC', overflowY:'auto', paddingBottom:83 }}>
        <StatusBar />
        <div style={{ height:56, background:'white', borderBottom:'1px solid #E2E8F0', display:'flex', flexDirection:'column', justifyContent:'center', padding:'0 24px', flexShrink:0 }}>
          <div style={{ font:'700 20px/28px Inter,sans-serif', color:'#0F172A' }}>Alertas de limite</div>
          <div style={{ font:'400 13px/20px Inter,sans-serif', color:'#64748B' }}>Receba notificações ao atingir limites</div>
        </div>

        {/* Global toggle */}
        <div style={{ margin:'12px 24px 0', height:60, background:'white', borderRadius:12, boxShadow:'0 1px 3px rgba(0,0,0,0.08)', display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 20px', flexShrink:0 }}>
          <span style={{ font:'600 15px/20px Inter,sans-serif', color:'#0F172A' }}>Ativar notificações</span>
          <div className={`toggle ${globalOn?'on':'off'}`} onClick={() => setGlobalOn(!globalOn)}>
            <div className="toggle-thumb" />
          </div>
        </div>

        <div style={{ padding:'16px 24px 8px', flexShrink:0 }}>
          <span style={{ font:'600 15px/20px Inter,sans-serif', color:'#0F172A' }}>Limite por categoria</span>
        </div>

        <div style={{ display:'flex', flexDirection:'column', gap:8, padding:'0 24px' }}>
          {alerts.map((a) => {
            const Icon = iconMap[a.icon] || Utensils
            return (
              <div key={a.id} style={{ background:'white', borderRadius:14, boxShadow:'0 1px 3px rgba(0,0,0,0.08)', padding:'14px 16px', display:'flex', alignItems:'center', gap:12 }}>
                <div style={{ width:40, height:40, borderRadius:10, background:a.fill, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <Icon size={20} color={a.iconColor} />
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ font:'600 14px/20px Inter,sans-serif', color:'#0F172A' }}>{a.name}</div>
                  <div style={{ margin:'6px 0 4px', height:6, background:'#E2E8F0', borderRadius:3, overflow:'hidden' }}>
                     <div style={{ height:'100%', width:`${Math.min(100, a.pct)}%`, background:a.color, borderRadius:3 }} />
                  </div>
                  <div style={{ font:'400 11px/16px Inter,sans-serif', color:'#94A3B8' }}>R$ {a.spent.toLocaleString('pt-BR')} / R$ {a.limit.toLocaleString('pt-BR')}</div>
                </div>
                <div style={{ textAlign:'right', cursor: 'pointer' }} onClick={() => handleEditClick(a)}>
                  <div style={{ font:'700 13px/20px Inter,sans-serif', color:a.color }}>{a.pct}%</div>
                  <Edit2 size={14} color="#CBD5E1" style={{ marginTop:4 }} />
                </div>
              </div>
            )
          })}
        </div>

        {/* Edit Limit Modal */}
        {editingAlert && (
          <div className="modal-overlay" style={{ zIndex: 999 }}>
            <div className="modal-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <span style={{ font: '700 18px Inter, sans-serif', color: '#0F172A' }}>Editar Limite: {editingAlert.name}</span>
                <button onClick={() => setEditingAlert(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                  <X size={20} color="#64748B" />
                </button>
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', font: '600 12px Inter', color: '#64748B', marginBottom: 6 }}>Novo limite mensal (R$)</label>
                <input 
                  type="number" 
                  value={newLimit} 
                  onChange={(e) => setNewLimit(e.target.value)} 
                  style={{ width: '100%', height: 44, borderRadius: 10, border: '1px solid #E2E8F0', padding: '0 12px', outline: 'none', font: '16px Inter' }} 
                />
              </div>
              <button 
                onClick={handleSaveLimit} 
                style={{ width: '100%', height: 44, borderRadius: 10, border: 'none', background: '#2563EB', color: 'white', font: '600 14px Inter', cursor: 'pointer' }}
              >
                Salvar Limite
              </button>
            </div>
          </div>
        )}

        {/* Threshold toggles */}
        <div style={{ padding:'16px 24px 8px', flexShrink:0 }}>
          <span style={{ font:'600 15px/20px Inter,sans-serif', color:'#0F172A' }}>Regras de disparo</span>
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:8, padding:'0 24px' }}>
          {[
            { label:'⚠️ Aviso em 80% do limite', state:warn80, set:setWarn80 },
            { label:'🚨 Bloqueio em 100% do limite', state:block100, set:setBlock100 },
          ].map((r,i) => (
            <div key={i} style={{ height:52, background:'white', borderRadius:12, boxShadow:'0 1px 3px rgba(0,0,0,0.08)', display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 20px' }}>
              <span style={{ font:'500 14px/20px Inter,sans-serif', color:'#0F172A' }}>{r.label}</span>
              <div className={`toggle ${r.state?'on':'off'}`} onClick={() => r.set(!r.state)}>
                <div className="toggle-thumb" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav active="/mobile/settings" />
    </MobileShell>
  )
}
