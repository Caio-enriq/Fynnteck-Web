import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Home, BarChart2, CreditCard, Grid, FileText, Sparkles, Settings, Wallet, Bell, Shield, AlertTriangle, LogOut, Check, X, Edit3 } from 'lucide-react'
import WebShell from '../../layouts/WebShell'
import { useApp } from '../../context/AppContext'
import '../../components/components.css'

const navItems = [
  { icon: Home, label: 'Dashboard', path: '/web/dashboard' },
  { icon: BarChart2, label: 'Analytics', path: '/web/analytics' },
  { icon: CreditCard, label: 'Despesas', path: '/mobile/expenses' },
  { icon: Grid, label: 'Categorias', path: '/mobile/categories' },
  { icon: FileText, label: 'Relatórios', path: '/mobile/export' },
  { icon: Sparkles, label: 'IA Insights', path: '/web/ai-insights' },
  { icon: Settings, label: 'Configurações', path: '/web/settings', active: true },
]

const settingsNavItems = [
  'Perfil e conta', 'Segurança e privacidade', 'Notificações', 'Aparência',
  'Integrações', 'Exportar dados', 'Plano e faturamento',
]

export default function WebSettingsPage() {
  const navigate = useNavigate()
  const { alerts, updateAlertLimit, resetAllData } = useApp()

  const [activeNav, setActiveNav] = useState(2)
  const [t1, setT1] = useState(() => localStorage.getItem('ws_t1') !== 'false')
  const [t2, setT2] = useState(() => localStorage.getItem('ws_t2') === 'true')
  const [t3, setT3] = useState(() => localStorage.getItem('ws_t3') !== 'false')

  // Profile states
  const [userName, setUserName] = useState(() => localStorage.getItem('user_name') || 'Rafael Mendes')
  const [userEmail, setUserEmail] = useState(() => localStorage.getItem('user_email') || 'rafael@email.com')
  const [editingName, setEditingName] = useState(false)
  const [tempName, setTempName] = useState(userName)
  const [tempEmail, setTempEmail] = useState(userEmail)
  const [savedToast, setSavedToast] = useState(false)

  // Limit editing
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingValue, setEditingValue] = useState('')

  useEffect(() => { localStorage.setItem('ws_t1', String(t1)) }, [t1])
  useEffect(() => { localStorage.setItem('ws_t2', String(t2)) }, [t2])
  useEffect(() => { localStorage.setItem('ws_t3', String(t3)) }, [t3])
  useEffect(() => { localStorage.setItem('user_name', userName) }, [userName])
  useEffect(() => { localStorage.setItem('user_email', userEmail) }, [userEmail])

  const handleSaveProfile = () => {
    setUserName(tempName)
    setUserEmail(tempEmail)
    setEditingName(false)
    showSavedToast()
  }

  const showSavedToast = () => {
    setSavedToast(true)
    setTimeout(() => setSavedToast(false), 2500)
  }

  const handleSaveLimit = (id: string) => {
    updateAlertLimit(id, parseFloat(editingValue) || 0)
    setEditingId(null)
    showSavedToast()
  }

  const initials = userName.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)

  const renderContent = () => {
    switch (activeNav) {
      case 0: // Perfil
        return (
          <div>
            <div style={{ font: '700 20px/28px Inter,sans-serif', color: '#0F172A' }}>Perfil e conta</div>
            <div style={{ font: '400 14px/20px Inter,sans-serif', color: '#64748B', marginTop: 4, marginBottom: 28 }}>Gerencie suas informações pessoais</div>

            {/* Avatar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 28, paddingBottom: 28, borderBottom: '1px solid #F1F5F9' }}>
              <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ font: '700 24px Inter,sans-serif', color: 'white' }}>{initials}</span>
              </div>
              <div>
                <div style={{ font: '600 16px Inter,sans-serif', color: '#0F172A' }}>{userName}</div>
                <div style={{ font: '400 13px Inter,sans-serif', color: '#64748B', marginTop: 2 }}>{userEmail}</div>
                <button onClick={() => { setTempName(userName); setTempEmail(userEmail); setEditingName(true) }}
                  style={{ marginTop: 8, padding: '6px 14px', background: '#EFF6FF', border: 'none', borderRadius: 8, font: '600 13px Inter,sans-serif', color: '#2563EB', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Edit3 size={13} /> Editar perfil
                </button>
              </div>
            </div>

            {editingName && (
              <div style={{ background: '#F8FAFC', borderRadius: 12, padding: 20, marginBottom: 20 }}>
                <div style={{ font: '600 14px Inter,sans-serif', color: '#0F172A', marginBottom: 14 }}>Editar informações</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
                  <div>
                    <label style={{ display: 'block', font: '600 12px Inter', color: '#64748B', marginBottom: 6 }}>Nome completo</label>
                    <input type="text" value={tempName} onChange={e => setTempName(e.target.value)}
                      style={{ width: '100%', height: 44, borderRadius: 10, border: '1px solid #E2E8F0', padding: '0 12px', outline: 'none', font: '14px Inter', boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', font: '600 12px Inter', color: '#64748B', marginBottom: 6 }}>Email</label>
                    <input type="email" value={tempEmail} onChange={e => setTempEmail(e.target.value)}
                      style={{ width: '100%', height: 44, borderRadius: 10, border: '1px solid #E2E8F0', padding: '0 12px', outline: 'none', font: '14px Inter', boxSizing: 'border-box' }} />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button onClick={() => setEditingName(false)}
                    style={{ height: 40, padding: '0 20px', borderRadius: 8, border: '1px solid #E2E8F0', background: 'white', font: '600 13px Inter', color: '#64748B', cursor: 'pointer' }}>
                    Cancelar
                  </button>
                  <button onClick={handleSaveProfile}
                    style={{ height: 40, padding: '0 20px', borderRadius: 8, border: 'none', background: '#2563EB', font: '600 13px Inter', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Check size={14} /> Salvar
                  </button>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button onClick={() => { resetAllData(); showSavedToast() }}
                style={{ height: 40, padding: '0 20px', borderRadius: 8, border: '1px solid #EF4444', background: 'white', font: '600 13px Inter', color: '#EF4444', cursor: 'pointer' }}>
                Restaurar dados padrão
              </button>
            </div>
          </div>
        )

      case 2: // Notificações
        return (
          <div>
            <div style={{ font: '700 20px/28px Inter,sans-serif', color: '#0F172A' }}>Notificações</div>
            <div style={{ font: '400 14px/20px Inter,sans-serif', color: '#64748B', marginTop: 4, marginBottom: 24 }}>Controle quando e como receber alertas</div>

            <div style={{ font: '600 13px/20px Inter,sans-serif', color: '#0F172A', marginBottom: 12 }}>Alertas financeiros</div>
            {[
              { icon: <Bell size={20} color="#2563EB" />, label: 'Limite de categoria atingido', desc: 'Aviso quando atingir o limite configurado', state: t1, set: setT1 },
              { icon: <AlertTriangle size={20} color="#F59E0B" />, label: 'Meta de economia alcançada', desc: 'Celebre quando atingir suas metas', state: t2, set: setT2 },
              { icon: <Shield size={20} color="#10B981" />, label: 'Gasto incomum detectado', desc: 'IA detecta padrões fora do normal', state: t3, set: setT3 },
            ].map((row, i) => (
              <div key={i} style={{ borderBottom: '1px solid #F8FAFC', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, paddingBottom: 14, marginBottom: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  {row.icon}
                  <div>
                    <div style={{ font: '600 14px/20px Inter,sans-serif', color: '#0F172A' }}>{row.label}</div>
                    <div style={{ font: '400 12px/16px Inter,sans-serif', color: '#94A3B8', marginTop: 2 }}>{row.desc}</div>
                  </div>
                </div>
                <div className={`toggle ${row.state ? 'on' : 'off'}`} onClick={() => row.set(!row.state)} style={{ flexShrink: 0 }}>
                  <div className="toggle-thumb" />
                </div>
              </div>
            ))}

            <div style={{ font: '600 13px/20px Inter,sans-serif', color: '#0F172A', margin: '20px 0 12px' }}>Limites por categoria</div>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 20 }}>
              <thead>
                <tr style={{ background: '#F8FAFC' }}>
                  {['Categoria', 'Limite mensal', 'Gasto atual', '%', 'Status', 'Ação'].map(h => (
                    <th key={h} style={{ padding: '10px 12px', textAlign: 'left', font: '600 11px/16px Inter,sans-serif', color: '#94A3B8', textTransform: 'uppercase' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {alerts.map((r) => (
                  <tr key={r.id} style={{ borderBottom: '1px solid #F8FAFC' }}>
                    <td style={{ padding: '12px' }}>
                      <span style={{ background: r.fill, color: r.iconColor, padding: '2px 10px', borderRadius: 999, font: '600 12px/16px Inter,sans-serif' }}>{r.name}</span>
                    </td>
                    <td style={{ padding: '12px' }}>
                      {editingId === r.id ? (
                        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                          <input type="number" value={editingValue} onChange={e => setEditingValue(e.target.value)}
                            style={{ width: 80, height: 32, borderRadius: 6, border: '1px solid #2563EB', padding: '0 8px', outline: 'none', font: '13px Inter' }} />
                          <button onClick={() => handleSaveLimit(r.id)}
                            style={{ width: 32, height: 32, borderRadius: 6, border: 'none', background: '#2563EB', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Check size={14} color="white" />
                          </button>
                          <button onClick={() => setEditingId(null)}
                            style={{ width: 32, height: 32, borderRadius: 6, border: '1px solid #E2E8F0', background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <X size={14} color="#64748B" />
                          </button>
                        </div>
                      ) : (
                        <span style={{ font: '400 13px/20px Inter,sans-serif', color: '#64748B' }}>R$ {r.limit.toLocaleString('pt-BR')}</span>
                      )}
                    </td>
                    <td style={{ padding: '12px', font: '600 13px/20px Inter,sans-serif', color: '#0F172A' }}>R$ {r.spent.toLocaleString('pt-BR')}</td>
                    <td style={{ padding: '12px', width: 140 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ flex: 1, height: 6, background: '#E2E8F0', borderRadius: 3, overflow: 'hidden' }}>
                          <div style={{ width: `${Math.min(100, r.pct)}%`, height: '100%', background: r.pct >= 90 ? '#EF4444' : r.pct >= 70 ? '#F59E0B' : r.color, borderRadius: 3 }} />
                        </div>
                        <span style={{ font: '600 12px/16px Inter,sans-serif', color: '#0F172A', width: 34 }}>{r.pct}%</span>
                      </div>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span style={{ background: r.pct >= 90 ? '#FEF2F2' : r.pct >= 70 ? '#FFFBEB' : '#DCFCE7', color: r.pct >= 90 ? '#EF4444' : r.pct >= 70 ? '#D97706' : '#10B981', padding: '2px 10px', borderRadius: 999, font: '600 11px/16px Inter,sans-serif' }}>
                        {r.pct >= 90 ? 'Crítico' : r.pct >= 70 ? 'Atenção' : 'Normal'}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <button onClick={() => { setEditingId(r.id); setEditingValue(String(r.limit)) }}
                        style={{ padding: '4px 12px', borderRadius: 6, border: '1px solid #E2E8F0', background: 'white', font: '500 12px Inter', color: '#64748B', cursor: 'pointer' }}>
                        Editar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button onClick={showSavedToast}
                style={{ height: 48, padding: '0 32px', borderRadius: 10, border: 'none', background: '#2563EB', color: 'white', font: '600 14px/20px Inter,sans-serif', cursor: 'pointer' }}>
                Salvar alterações
              </button>
            </div>
          </div>
        )

      default:
        return (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 200 }}>
            <div style={{ font: '600 15px Inter', color: '#94A3B8' }}>Seção em construção 🔧</div>
            <div style={{ font: '400 13px Inter', color: '#CBD5E1', marginTop: 8 }}>Em breve disponível</div>
          </div>
        )
    }
  }

  return (
    <WebShell label="WEB-04 · Settings">
      <div style={{ display: 'flex', height: '100%', background: '#F8FAFC', position: 'relative' }}>
        {/* Saved Toast */}
        {savedToast && (
          <div style={{ position: 'fixed', bottom: 32, right: 32, background: '#10B981', color: 'white', padding: '12px 20px', borderRadius: 12, font: '600 14px Inter', display: 'flex', alignItems: 'center', gap: 8, zIndex: 9999, boxShadow: '0 4px 24px rgba(16,185,129,0.3)' }}>
            <Check size={16} /> Alterações salvas!
          </div>
        )}

        {/* Sidebar */}
        <div style={{ width: 240, height: '100%', background: 'white', borderRight: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
          <div style={{ padding: '24px 24px 20px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid #F1F5F9' }}>
            <div style={{ width: 32, height: 32, background: '#2563EB', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Wallet size={18} color="white" />
            </div>
            <span style={{ font: '700 18px/24px Inter,sans-serif', color: '#0F172A' }}>FinTrack</span>
          </div>
          <nav style={{ flex: 1, padding: '12px', display: 'flex', flexDirection: 'column', gap: 4 }}>
            {navItems.map((item) => (
              <div key={item.path} onClick={() => navigate(item.path)}
                style={{ height: 44, borderRadius: 10, display: 'flex', alignItems: 'center', gap: 12, padding: '0 12px', cursor: 'pointer', background: item.active ? '#EFF6FF' : 'transparent', position: 'relative' }}>
                {item.active && <div style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', width: 3, height: 20, background: '#2563EB', borderRadius: 2 }} />}
                <item.icon size={20} color={item.active ? '#2563EB' : '#94A3B8'} />
                <span style={{ font: item.active ? '600 14px/20px Inter,sans-serif' : '500 14px/20px Inter,sans-serif', color: item.active ? '#2563EB' : '#64748B' }}>{item.label}</span>
              </div>
            ))}
          </nav>
        </div>

        {/* Main */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ height: 64, background: 'white', borderBottom: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', padding: '0 24px', flexShrink: 0 }}>
            <span style={{ font: '700 20px/28px Inter,sans-serif', color: '#0F172A' }}>Configurações</span>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 20 }}>
              {/* Settings side nav */}
              <div style={{ background: 'white', borderRadius: 16, padding: 16, boxShadow: '0 1px 3px rgba(0,0,0,0.08)', alignSelf: 'start' }}>
                {/* User header */}
                <div style={{ display: 'flex', gap: 12, padding: '8px 8px 16px', borderBottom: '1px solid #F1F5F9', marginBottom: 12, alignItems: 'center' }}>
                  <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ font: '600 16px/20px Inter,sans-serif', color: 'white' }}>{initials}</span>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ font: '600 14px/20px Inter,sans-serif', color: '#0F172A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{userName}</div>
                    <div style={{ font: '400 12px/16px Inter,sans-serif', color: '#64748B', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{userEmail}</div>
                  </div>
                </div>
                {settingsNavItems.map((item, i) => (
                  <div key={item} onClick={() => setActiveNav(i)}
                    style={{ height: 40, borderRadius: 8, display: 'flex', alignItems: 'center', padding: '0 12px', cursor: 'pointer', background: activeNav === i ? '#EFF6FF' : 'transparent', marginBottom: 2 }}>
                    <span style={{ font: activeNav === i ? '600 13px/20px Inter,sans-serif' : '400 13px/20px Inter,sans-serif', color: activeNav === i ? '#2563EB' : '#64748B' }}>{item}</span>
                  </div>
                ))}
                <div style={{ height: 1, background: '#F1F5F9', margin: '8px 0' }} />
                <div onClick={() => navigate('/mobile/login')} style={{ height: 40, borderRadius: 8, display: 'flex', alignItems: 'center', padding: '0 12px', cursor: 'pointer', gap: 8 }}>
                  <LogOut size={16} color="#EF4444" />
                  <span style={{ font: '500 13px/20px Inter,sans-serif', color: '#EF4444' }}>Sair</span>
                </div>
              </div>

              {/* Dynamic content panel */}
              <div style={{ background: 'white', borderRadius: 16, padding: 32, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                {renderContent()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </WebShell>
  )
}
