import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Shield, Lock, Bell, AlertTriangle, Download, Trash2, LogOut, ChevronRight, Edit3, X, Check } from 'lucide-react'
import MobileShell from '../../layouts/MobileShell'
import StatusBar from '../../components/StatusBar'
import BottomNav from '../../components/BottomNav'
import { useApp } from '../../context/AppContext'
import '../../components/components.css'

export default function SettingsPage() {
  const navigate = useNavigate()
  const { resetAllData } = useApp()

  const [bio, setBio] = useState(() => localStorage.getItem('setting_bio') !== 'false')
  const [notif, setNotif] = useState(() => localStorage.getItem('setting_notif') !== 'false')

  const [userName, setUserName] = useState(() => localStorage.getItem('user_name') || 'Rafael Mendes')
  const [userEmail, setUserEmail] = useState(() => localStorage.getItem('user_email') || 'rafael@email.com')
  const [editingProfile, setEditingProfile] = useState(false)
  const [tempName, setTempName] = useState(userName)
  const [tempEmail, setTempEmail] = useState(userEmail)

  const [showClearModal, setShowClearModal] = useState(false)
  const [showLogoutModal, setShowLogoutModal] = useState(false)

  useEffect(() => { localStorage.setItem('setting_bio', String(bio)) }, [bio])
  useEffect(() => { localStorage.setItem('setting_notif', String(notif)) }, [notif])
  useEffect(() => { localStorage.setItem('user_name', userName) }, [userName])
  useEffect(() => { localStorage.setItem('user_email', userEmail) }, [userEmail])

  const handleSaveProfile = () => {
    setUserName(tempName)
    setUserEmail(tempEmail)
    setEditingProfile(false)
  }

  const handleClearHistory = () => {
    resetAllData()
    setShowClearModal(false)
  }

  const initials = userName.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)

  return (
    <MobileShell label="HF-08 · Settings">
      <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'#F8FAFC', overflowY:'auto', paddingBottom:83 }}>
        <StatusBar />
        <div style={{ height:56, background:'white', borderBottom:'1px solid #E2E8F0', display:'flex', alignItems:'center', padding:'0 24px', flexShrink:0 }}>
          <span style={{ font:'700 20px/28px Inter,sans-serif', color:'#0F172A' }}>Configurações</span>
        </div>

        {/* User card */}
        <div style={{ margin:'16px 24px 0', height:88, background:'white', borderRadius:16, boxShadow:'0 1px 3px rgba(0,0,0,0.08)', display:'flex', alignItems:'center', padding:'0 20px', gap:16 }}>
          <div style={{ width:52, height:52, borderRadius:'50%', background:'#2563EB', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
            <span style={{ font:'600 18px/24px Inter,sans-serif', color:'white' }}>{initials}</span>
          </div>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ font:'600 16px/22px Inter,sans-serif', color:'#0F172A', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{userName}</div>
            <div style={{ font:'400 13px/20px Inter,sans-serif', color:'#64748B', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{userEmail}</div>
          </div>
          <button onClick={() => { setTempName(userName); setTempEmail(userEmail); setEditingProfile(true) }}
            style={{ background:'none', border:'none', cursor:'pointer', font:'500 13px/20px Inter,sans-serif', color:'#2563EB', display:'flex', alignItems:'center', gap:4, flexShrink:0 }}>
            <Edit3 size={14} /> Editar
          </button>
        </div>

        {/* Security */}
        <div style={{ margin:'16px 24px 0' }}>
          <div style={{ font:'600 11px/16px Inter,sans-serif', color:'#94A3B8', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:8 }}>Segurança</div>
          <div className="settings-group">
            <div className="settings-row">
              <div className="settings-row-icon"><Shield size={20} /></div>
              <span className="settings-row-label">Autenticação biométrica</span>
              <div className={`toggle ${bio?'on':'off'}`} onClick={() => setBio(!bio)}><div className="toggle-thumb"/></div>
            </div>
            <div className="settings-row" style={{ cursor:'pointer' }}>
              <div className="settings-row-icon"><Lock size={20} /></div>
              <span className="settings-row-label">Alterar senha</span>
              <ChevronRight size={18} color="#CBD5E1" />
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div style={{ margin:'16px 24px 0' }}>
          <div style={{ font:'600 11px/16px Inter,sans-serif', color:'#94A3B8', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:8 }}>Notificações</div>
          <div className="settings-group">
            <div className="settings-row">
              <div className="settings-row-icon"><Bell size={20} /></div>
              <span className="settings-row-label">Notificações push</span>
              <div className={`toggle ${notif?'on':'off'}`} onClick={() => setNotif(!notif)}><div className="toggle-thumb"/></div>
            </div>
            <div className="settings-row" style={{ cursor:'pointer' }} onClick={() => navigate('/mobile/alerts')}>
              <div className="settings-row-icon"><AlertTriangle size={20} /></div>
              <span className="settings-row-label">Alertas de limite</span>
              <ChevronRight size={18} color="#CBD5E1" />
            </div>
          </div>
        </div>

        {/* Data */}
        <div style={{ margin:'16px 24px 0' }}>
          <div style={{ font:'600 11px/16px Inter,sans-serif', color:'#94A3B8', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:8 }}>Dados</div>
          <div className="settings-group">
            <div className="settings-row" style={{ cursor:'pointer' }} onClick={() => navigate('/mobile/export')}>
              <div className="settings-row-icon"><Download size={20} /></div>
              <span className="settings-row-label">Exportar meus dados</span>
              <ChevronRight size={18} color="#CBD5E1" />
            </div>
            <div className="settings-row" style={{ cursor:'pointer' }} onClick={() => setShowClearModal(true)}>
              <div className="settings-row-icon" style={{ color:'#EF4444' }}><Trash2 size={20} /></div>
              <span className="settings-row-label danger">Limpar histórico</span>
            </div>
          </div>
        </div>

        {/* Logout */}
        <div style={{ margin:'16px 24px 0' }}>
          <div className="settings-group">
            <div className="settings-row" style={{ cursor:'pointer' }} onClick={() => setShowLogoutModal(true)}>
              <div className="settings-row-icon" style={{ color:'#EF4444' }}><LogOut size={20} /></div>
              <span className="settings-row-label danger" style={{ fontWeight:600 }}>Sair</span>
            </div>
          </div>
        </div>

        {/* Profile Edit Modal */}
        {editingProfile && (
          <div className="modal-overlay" style={{ zIndex:999 }}>
            <div className="modal-card">
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
                <span style={{ font:'700 18px Inter,sans-serif', color:'#0F172A' }}>Editar Perfil</span>
                <button onClick={() => setEditingProfile(false)} style={{ background:'none', border:'none', cursor:'pointer' }}><X size={20} color="#64748B" /></button>
              </div>
              <div style={{ marginBottom:12 }}>
                <label style={{ display:'block', font:'600 12px Inter', color:'#64748B', marginBottom:6 }}>Nome</label>
                <input type="text" value={tempName} onChange={e => setTempName(e.target.value)}
                  style={{ width:'100%', height:44, borderRadius:10, border:'1px solid #E2E8F0', padding:'0 12px', outline:'none', font:'14px Inter', boxSizing:'border-box' }} />
              </div>
              <div style={{ marginBottom:20 }}>
                <label style={{ display:'block', font:'600 12px Inter', color:'#64748B', marginBottom:6 }}>Email</label>
                <input type="email" value={tempEmail} onChange={e => setTempEmail(e.target.value)}
                  style={{ width:'100%', height:44, borderRadius:10, border:'1px solid #E2E8F0', padding:'0 12px', outline:'none', font:'14px Inter', boxSizing:'border-box' }} />
              </div>
              <button onClick={handleSaveProfile}
                style={{ width:'100%', height:44, borderRadius:10, border:'none', background:'#2563EB', color:'white', font:'600 14px Inter', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
                <Check size={16} /> Salvar alterações
              </button>
            </div>
          </div>
        )}

        {/* Clear History Modal */}
        {showClearModal && (
          <div className="modal-overlay" style={{ zIndex:999 }}>
            <div className="modal-card" style={{ textAlign:'center' }}>
              <div style={{ width:56, height:56, borderRadius:'50%', background:'#FEF2F2', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px' }}>
                <Trash2 size={24} color="#EF4444" />
              </div>
              <div style={{ font:'700 18px Inter,sans-serif', color:'#0F172A' }}>Limpar histórico?</div>
              <div style={{ font:'400 14px Inter,sans-serif', color:'#64748B', marginTop:8 }}>Todos os dados serão restaurados para o estado inicial.</div>
              <div style={{ display:'flex', gap:12, marginTop:24 }}>
                <button onClick={() => setShowClearModal(false)} style={{ flex:1, height:44, borderRadius:10, border:'none', background:'#F1F5F9', color:'#64748B', font:'600 14px Inter', cursor:'pointer' }}>Cancelar</button>
                <button onClick={handleClearHistory} style={{ flex:1, height:44, borderRadius:10, border:'none', background:'#EF4444', color:'white', font:'600 14px Inter', cursor:'pointer' }}>Limpar</button>
              </div>
            </div>
          </div>
        )}

        {/* Logout Confirm Modal */}
        {showLogoutModal && (
          <div className="modal-overlay" style={{ zIndex:999 }}>
            <div className="modal-card" style={{ textAlign:'center' }}>
              <div style={{ width:56, height:56, borderRadius:'50%', background:'#FEF2F2', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px' }}>
                <LogOut size={24} color="#EF4444" />
              </div>
              <div style={{ font:'700 18px Inter,sans-serif', color:'#0F172A' }}>Sair da conta?</div>
              <div style={{ font:'400 14px Inter,sans-serif', color:'#64748B', marginTop:8 }}>Você será redirecionado para a tela de login.</div>
              <div style={{ display:'flex', gap:12, marginTop:24 }}>
                <button onClick={() => setShowLogoutModal(false)} style={{ flex:1, height:44, borderRadius:10, border:'none', background:'#F1F5F9', color:'#64748B', font:'600 14px Inter', cursor:'pointer' }}>Cancelar</button>
                <button onClick={() => navigate('/mobile/login')} style={{ flex:1, height:44, borderRadius:10, border:'none', background:'#EF4444', color:'white', font:'600 14px Inter', cursor:'pointer' }}>Sair</button>
              </div>
            </div>
          </div>
        )}
      </div>
      <BottomNav active="/mobile/settings" />
    </MobileShell>
  )
}
