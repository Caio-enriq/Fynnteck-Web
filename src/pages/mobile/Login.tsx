import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, Fingerprint, Shield, Wallet } from 'lucide-react'
import MobileShell from '../../layouts/MobileShell'
import StatusBar from '../../components/StatusBar'
import '../../components/components.css'

type LoginState = 'default' | 'error' | 'loading'

export default function LoginPage() {
  const navigate = useNavigate()
  const [state, setState] = useState<LoginState>('default')
  const [showPass, setShowPass] = useState(false)

  return (
    <MobileShell label="HF-01 · Login">
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'white', overflowY: 'auto' }}>
        <StatusBar />

        {/* State switcher */}
        <div style={{ display: 'flex', gap: 6, padding: '8px 16px', background: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
          {(['default','error','loading'] as LoginState[]).map(s => (
            <button key={s} onClick={() => setState(s)}
              style={{ flex: 1, height: 28, borderRadius: 6, border: 'none', cursor: 'pointer',
                background: state === s ? '#2563EB' : '#E2E8F0',
                color: state === s ? 'white' : '#64748B',
                fontSize: 11, fontWeight: 600, fontFamily: 'Inter, sans-serif' }}>
              {s}
            </button>
          ))}
        </div>

        {/* Logo */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 56 }}>
          <div style={{ width: 72, height: 72, borderRadius: 16, background: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Wallet size={36} color="white" />
          </div>
          <div style={{ font: '700 28px/36px Inter, sans-serif', color: '#0F172A', marginTop: 16 }}>FinTrack</div>
          <div style={{ font: '400 14px/20px Inter, sans-serif', color: '#64748B', marginTop: 6, textAlign: 'center', maxWidth: 240 }}>
            Gerencie suas finanças com inteligência
          </div>
        </div>

        {/* Form */}
        <div style={{ padding: '32px 24px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* Email */}
          <div style={{ position: 'relative' }}>
            <div className={`input-field has-icon-left${state === 'error' ? ' error-state' : ''}`}>
              <div className="input-label">Email</div>
              <div className={state === 'error' ? 'input-value' : 'input-placeholder'}>
                {state === 'error' ? 'usuario@email.com' : 'seu@email.com'}
              </div>
            </div>
            <div className="input-icon-left"><Mail size={20} /></div>
          </div>
          {state === 'error' && (
            <div style={{ font: '400 12px/16px Inter, sans-serif', color: '#EF4444', marginTop: -4, paddingLeft: 2 }}>
              Email ou senha incorretos
            </div>
          )}

          {/* Password */}
          <div style={{ position: 'relative' }}>
            <div className={`input-field has-icon-left has-icon-right${state === 'error' ? ' error-state' : ''}`}>
              <div className="input-label">Senha</div>
              <div className="input-placeholder">{showPass ? 'minhasenha123' : '••••••••'}</div>
            </div>
            <div className="input-icon-left"><Lock size={20} /></div>
            <div className="input-icon-right" style={{ cursor: 'pointer' }} onClick={() => setShowPass(!showPass)}>
              {showPass ? <EyeOff size={20} /> : <Eye size={20} />}
            </div>
          </div>

          {/* Forgot */}
          <div style={{ textAlign: 'right' }}>
            <span style={{ font: '500 13px/20px Inter, sans-serif', color: '#2563EB', cursor: 'pointer' }}>
              Esqueceu a senha?
            </span>
          </div>

          {/* Login Button */}
          <button
            onClick={() => navigate('/mobile/dashboard')}
            style={{
              height: 56, width: '100%', borderRadius: 12, border: 'none', cursor: 'pointer',
              background: state === 'loading' ? '#1D4ED8' : '#2563EB',
              color: 'white', font: '600 16px/24px Inter, sans-serif',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
              boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
            }}>
            {state === 'loading' ? (
              <>
                <div style={{ width: 20, height: 20, border: '2px solid rgba(255,255,255,0.4)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                Entrando...
              </>
            ) : 'Entrar'}
          </button>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '4px 0' }}>
            <div style={{ flex: 1, height: 1, background: '#E2E8F0' }} />
            <span style={{ font: '500 12px/16px Inter, sans-serif', color: '#94A3B8', background: 'white', padding: '0 8px' }}>ou</span>
            <div style={{ flex: 1, height: 1, background: '#E2E8F0' }} />
          </div>

          {/* Biometric */}
          <button style={{
            height: 56, width: '100%', borderRadius: 12, border: '1px solid #E2E8F0', cursor: 'pointer',
            background: '#F8FAFC', display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px',
          }}>
            <Fingerprint size={24} color="#2563EB" />
            <span style={{ font: '500 15px/20px Inter, sans-serif', color: '#0F172A', flex: 1, textAlign: 'center' }}>
              Entrar com biometria
            </span>
          </button>
        </div>

        {/* Security */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 32, padding: '0 24px' }}>
          <Shield size={14} color="#94A3B8" />
          <span style={{ font: '400 12px/16px Inter, sans-serif', color: '#94A3B8' }}>Conexão segura 256-bit SSL</span>
        </div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </MobileShell>
  )
}
