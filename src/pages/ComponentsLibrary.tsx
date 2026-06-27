import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Mail, Search, Calendar, Edit3, Grid, CreditCard, ChevronRight, User, Plus, Check, Bell } from 'lucide-react'
import StatusBar from '../components/StatusBar'

export default function ComponentsLibraryPage() {
  const navigate = useNavigate()

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFC', padding: '32px 24px' }}>
      <button onClick={() => navigate('/')} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, font: '500 13px/20px Inter,sans-serif', color: '#64748B', padding: '8px 16px', borderRadius: 999, background: 'white', border: '1px solid #E2E8F0', cursor: 'pointer', marginBottom: 24 }}>
        <ChevronLeft size={16} /> Voltar ao Navigator
      </button>

      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <h1 style={{ font: '700 28px/36px Inter,sans-serif', color: '#0F172A' }}>Biblioteca de Componentes</h1>
        <p style={{ font: '400 14px/20px Inter,sans-serif', color: '#64748B', marginTop: 8 }}>Página 07 — Biblioteca de componentes reutilizáveis, tokens de design e variantes</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 40, maxWidth: 1200, margin: '0 auto' }}>
        
        {/* Buttons section */}
        <section style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: 'var(--shadow-card)' }}>
          <h2 style={{ font: '600 18px/24px Inter,sans-serif', color: '#0F172A', borderBottom: '1px solid #E2E8F0', paddingBottom: 12, marginBottom: 20 }}>Buttons</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
              <button className="btn btn-primary btn-lg">Primary LG</button>
              <button className="btn btn-primary btn-md">Primary MD</button>
              <button className="btn btn-primary btn-sm">Primary SM</button>
              <button className="btn btn-secondary btn-md">Secondary MD</button>
              <button className="btn btn-danger btn-md">Danger MD</button>
              <button className="btn btn-ghost btn-md">Ghost MD</button>
              <button className="btn btn-outline btn-md">Outline MD</button>
              <button className="btn btn-primary btn-md btn-disabled" disabled>Disabled MD</button>
            </div>
          </div>
        </section>

        {/* Inputs section */}
        <section style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: 'var(--shadow-card)' }}>
          <h2 style={{ font: '600 18px/24px Inter,sans-serif', color: '#0F172A', borderBottom: '1px solid #E2E8F0', paddingBottom: 12, marginBottom: 20 }}>Inputs</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {/* Default State */}
            <div className="input-wrapper">
              <div className="input-field has-icon-left">
                <div className="input-label">Email</div>
                <div className="input-placeholder">seu@email.com</div>
              </div>
              <div className="input-icon-left"><Mail size={20} /></div>
            </div>
            
            {/* Focus state simulation */}
            <div className="input-wrapper">
              <div className="input-field focus-state has-icon-left">
                <div className="input-label">Email (Focus)</div>
                <div className="input-value">usuario@email.com</div>
              </div>
              <div className="input-icon-left"><Mail size={20} color="#2563EB" /></div>
            </div>

            {/* Error state */}
            <div className="input-wrapper">
              <div className="input-field error-state has-icon-left">
                <div className="input-label">Email (Error)</div>
                <div className="input-value">email-invalido</div>
              </div>
              <div className="input-icon-left"><Mail size={20} color="#EF4444" /></div>
              <div className="input-error-msg">Email inválido</div>
            </div>

            {/* Filled state */}
            <div className="input-wrapper">
              <div className="input-field filled has-icon-left">
                <div className="input-label">Email (Preenchido)</div>
                <div className="input-value">usuario.fintrack@email.com</div>
              </div>
              <div className="input-icon-left"><Mail size={20} /></div>
            </div>
          </div>
        </section>

        {/* Navigation components */}
        <section style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: 'var(--shadow-card)' }}>
          <h2 style={{ font: '600 18px/24px Inter,sans-serif', color: '#0F172A', borderBottom: '1px solid #E2E8F0', paddingBottom: 12, marginBottom: 20 }}>Navigation & Status Bar</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div>
              <div style={{ font: '600 12px Inter', color: '#94A3B8', marginBottom: 8 }}>Status Bar Light</div>
              <div style={{ background: '#F1F5F9', border: '1px solid #E2E8F0', borderRadius: 8 }}>
                <StatusBar />
              </div>
            </div>
            <div>
              <div style={{ font: '600 12px Inter', color: '#94A3B8', marginBottom: 8 }}>Status Bar Dark</div>
              <div style={{ background: '#0F172A', border: '1px solid #334155', borderRadius: 8 }}>
                <StatusBar dark />
              </div>
            </div>
            <div>
              <div style={{ font: '600 12px Inter', color: '#94A3B8', marginBottom: 8 }}>Bottom Navigation (Center FAB)</div>
              <div style={{ position: 'relative', height: 83, background: 'white', border: '1px solid #E2E8F0', borderRadius: 8, overflow: 'hidden' }}>
                <div className="bottom-nav" style={{ position: 'static' }}>
                  <div className="bottom-nav-item active">
                    <Grid size={22} color="#2563EB" />
                    <span>Início</span>
                  </div>
                  <div className="bottom-nav-item">
                    <CreditCard size={22} color="#94A3B8" />
                    <span>Despesas</span>
                  </div>
                  <div className="bottom-nav-fab" style={{ marginTop: 0 }}>
                    <Plus size={24} color="white" />
                  </div>
                  <div className="bottom-nav-item">
                    <User size={22} color="#94A3B8" />
                    <span>Categorias</span>
                  </div>
                  <div className="bottom-nav-item">
                    <User size={22} color="#94A3B8" />
                    <span>Config</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Badges & Tags */}
        <section style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: 'var(--shadow-card)' }}>
          <h2 style={{ font: '600 18px/24px Inter,sans-serif', color: '#0F172A', borderBottom: '1px solid #E2E8F0', paddingBottom: 12, marginBottom: 20 }}>Badges & Chips</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <div style={{ font: '600 12px Inter', color: '#94A3B8', marginBottom: 10 }}>Status Badges</div>
              <div style={{ display: 'flex', gap: 12 }}>
                <span className="badge badge-success">Normal / Sucesso</span>
                <span className="badge badge-warning">Atenção / Alerta</span>
                <span className="badge badge-danger">Crítico / Erro</span>
                <span className="badge badge-info">Info / Destaque</span>
              </div>
            </div>
            <div>
              <div style={{ font: '600 12px Inter', color: '#94A3B8', marginBottom: 10 }}>Category Chips</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <span className="category-chip active">🍔 Alimentação</span>
                <span className="category-chip">🚗 Transporte</span>
                <span className="category-chip">🏠 Moradia</span>
                <span className="category-chip">❤️ Saúde</span>
                <span className="category-chip">🎭 Lazer</span>
              </div>
            </div>
          </div>
        </section>

        {/* List items & rows */}
        <section style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: 'var(--shadow-card)' }}>
          <h2 style={{ font: '600 18px/24px Inter,sans-serif', color: '#0F172A', borderBottom: '1px solid #E2E8F0', paddingBottom: 12, marginBottom: 20 }}>List Items & Rows</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
            <div>
              <div style={{ font: '600 12px Inter', color: '#94A3B8', marginBottom: 8 }}>Transaction Row</div>
              <div className="transaction-row">
                <div className="transaction-icon" style={{ background: '#FEF3C7' }}>
                  <Grid size={20} color="#D97706" />
                </div>
                <div className="transaction-info">
                  <div className="transaction-title">iFood — Almoço</div>
                  <div className="transaction-sub">Alimentação · Hoje</div>
                </div>
                <div className="transaction-right">
                  <div className="transaction-amount">- R$ 45,90</div>
                  <div className="transaction-method">Crédito</div>
                </div>
              </div>
            </div>

            <div>
              <div style={{ font: '600 12px Inter', color: '#94A3B8', marginBottom: 8 }}>Settings Row with Toggle</div>
              <div className="settings-group">
                <div className="settings-row">
                  <div className="settings-row-icon"><Bell size={20} /></div>
                  <span className="settings-row-label">Notificações push</span>
                  <div className="toggle on"><div className="toggle-thumb" /></div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  )
}
