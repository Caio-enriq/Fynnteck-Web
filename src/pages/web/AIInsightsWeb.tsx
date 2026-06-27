import { useNavigate } from 'react-router-dom'
import { Home, BarChart2, CreditCard, Grid, FileText, Sparkles, Settings, Wallet, TrendingUp, Clock, Shield, Lightbulb, PiggyBank, AlertTriangle, CheckCircle, Calendar, BarChart } from 'lucide-react'
import WebShell from '../../layouts/WebShell'
import '../../components/components.css'

const navItems = [
  { icon: Home, label: 'Dashboard', path: '/web/dashboard' },
  { icon: BarChart2, label: 'Analytics', path: '/web/analytics' },
  { icon: CreditCard, label: 'Despesas', path: '/mobile/expenses' },
  { icon: Grid, label: 'Categorias', path: '/mobile/categories' },
  { icon: FileText, label: 'Relatórios', path: '/mobile/export' },
  { icon: Sparkles, label: 'IA Insights', path: '/web/ai-insights', active: true },
  { icon: Settings, label: 'Configurações', path: '/web/settings' },
]

const insights = [
  { tag: '🔴 Atenção', tagBg: '#FEF2F2', tagColor: '#EF4444', text: 'Você gastou 23% mais em lazer este mês.', pct: 76 },
  { tag: '🟡 Informação', tagBg: '#FFFBEB', tagColor: '#D97706', text: 'Despesas com alimentação sobem nas sextas-feiras.', pct: 55 },
]

const patterns = [
  { desc: 'Pico de gastos toda semana', impact: '⚠️ Alto' },
  { desc: 'Delivery concentrado nos fins de semana', impact: '💡 Médio' },
  { desc: 'Transporte estável há 3 meses', impact: '✅ Baixo' },
]

const recs = [
  { iconBg: '#DCFCE7', iconColor: '#10B981', Icon: PiggyBank, title: 'Reduza pedidos de delivery', desc: 'Você poderia economizar R$ 420/mês cortando 2 pedidos/semana.', type: 'success' },
  { iconBg: '#FEF3C7', iconColor: '#D97706', Icon: AlertTriangle, title: 'Limite de saúde quase atingido', desc: 'Você usou 95% do limite desta categoria.', type: 'warning' },
  { iconBg: '#DCFCE7', iconColor: '#10B981', Icon: CheckCircle, title: 'Transporte dentro do orçamento', desc: 'Você está 34% abaixo do limite. Continue assim!', type: 'success' },
]

const catDiffs = [
  { name: 'Alimentação', prev: 980, curr: 1218, delta: '+R$ 238', up: true },
  { name: 'Transporte', prev: 820, curr: 765, delta: '-R$ 55', up: false },
  { name: 'Lazer', prev: 320, curr: 522, delta: '+R$ 202', up: true },
  { name: 'Saúde', prev: 450, curr: 626, delta: '+R$ 176', up: true },
  { name: 'Pessoal', prev: 290, curr: 351, delta: '+R$ 61', up: true },
]

export default function AIInsightsWebPage() {
  const navigate = useNavigate()
  return (
    <WebShell label="WEB-03 · AI Insights Panel">
      <div style={{ display: 'flex', height: '100%', background: '#F8FAFC' }}>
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
            <span style={{ font: '700 20px/28px Inter,sans-serif', color: '#0F172A' }}>IA Insights</span>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
            {/* Hero banner */}
            <div style={{ borderRadius: 16, padding: '20px 28px', background: 'linear-gradient(135deg, #1E40AF, #2563EB, #0EA5E9)', marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Sparkles size={28} color="white" />
                <div>
                  <div style={{ font: '700 22px/28px Inter,sans-serif', color: 'white' }}>IA Insights</div>
                  <div style={{ font: '400 14px/20px Inter,sans-serif', color: 'rgba(255,255,255,0.75)', marginTop: 2 }}>Análise inteligente dos seus padrões financeiros</div>
                </div>
              </div>
              <span style={{ font: '400 12px/16px Inter,sans-serif', color: 'rgba(255,255,255,0.5)' }}>Última análise: agora mesmo</span>
            </div>

            {/* Two columns */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              {/* LEFT */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {/* Spending analysis */}
                <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                    <TrendingUp size={20} color="#EF4444" />
                    <span style={{ font: '600 15px/20px Inter,sans-serif', color: '#0F172A' }}>Análise de Gastos</span>
                  </div>
                  {insights.map((ins, i) => (
                    <div key={i} style={{ marginBottom: i < insights.length - 1 ? 16 : 0 }}>
                      <span style={{ display: 'inline-block', background: ins.tagBg, color: ins.tagColor, padding: '2px 10px', borderRadius: 999, font: '600 11px/16px Inter,sans-serif', marginBottom: 6 }}>{ins.tag}</span>
                      <div style={{ font: '500 14px/20px Inter,sans-serif', color: '#0F172A' }}>{ins.text}</div>
                      <div style={{ margin: '8px 0 4px', height: 6, background: '#E2E8F0', borderRadius: 3, overflow: 'hidden' }}>
                        <div style={{ width: `${ins.pct}%`, height: '100%', background: ins.tagColor, borderRadius: 3 }} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Patterns */}
                <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                    <BarChart size={20} color="#2563EB" />
                    <span style={{ font: '600 15px/20px Inter,sans-serif', color: '#0F172A' }}>Padrões Detectados</span>
                  </div>
                  {patterns.map((p, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: i < patterns.length - 1 ? '1px solid #F1F5F9' : 'none' }}>
                      <span style={{ font: '500 14px/20px Inter,sans-serif', color: '#0F172A' }}>{p.desc}</span>
                      <span style={{ font: '600 12px/16px Inter,sans-serif', color: '#64748B' }}>{p.impact}</span>
                    </div>
                  ))}
                </div>

                {/* Forecast */}
                <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                    <Calendar size={20} color="#2563EB" />
                    <span style={{ font: '600 15px/20px Inter,sans-serif', color: '#0F172A' }}>Previsão — Junho 2025</span>
                  </div>
                  <div style={{ font: '700 28px/36px Inter,sans-serif', color: '#0F172A' }}>R$ 3.850,00</div>
                  <div style={{ font: '400 12px/16px Inter,sans-serif', color: '#64748B', marginTop: 4 }}>Com base nos seus últimos 3 meses</div>
                  <div style={{ margin: '12px 0 4px', height: 8, background: '#EFF6FF', borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{ width: '90%', height: '100%', background: '#2563EB', borderRadius: 4 }} />
                  </div>
                  <div style={{ font: '500 12px/16px Inter,sans-serif', color: '#64748B' }}>90% do orçamento projetado</div>
                </div>
              </div>

              {/* RIGHT */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {/* Recommendations */}
                <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                    <Lightbulb size={20} color="#F59E0B" />
                    <span style={{ font: '600 15px/20px Inter,sans-serif', color: '#0F172A' }}>Recomendações</span>
                  </div>
                  {recs.map((r, i) => (
                    <div key={i} style={{ background: '#F8FAFC', borderRadius: 12, padding: 16, marginBottom: i < recs.length - 1 ? 12 : 0 }}>
                      <div style={{ display: 'flex', gap: 12 }}>
                        <div style={{ width: 40, height: 40, borderRadius: 12, background: r.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <r.Icon size={20} color={r.iconColor} />
                        </div>
                        <div>
                          <div style={{ font: '600 14px/20px Inter,sans-serif', color: '#0F172A' }}>{r.title}</div>
                          <div style={{ font: '400 13px/20px Inter,sans-serif', color: '#64748B', marginTop: 4 }}>{r.desc}</div>
                          <div style={{ font: '600 13px/20px Inter,sans-serif', color: '#2563EB', marginTop: 8, cursor: 'pointer' }}>Ver detalhes →</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Month vs Month */}
                <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                  <div style={{ font: '600 15px/20px Inter,sans-serif', color: '#0F172A', marginBottom: 16 }}>Mês vs Mês</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
                    <div style={{ flex: 1, textAlign: 'center' }}>
                      <div style={{ font: '500 12px/16px Inter,sans-serif', color: '#64748B' }}>Maio 2025</div>
                      <div style={{ font: '700 22px/28px Inter,sans-serif', color: '#0F172A', marginTop: 4 }}>R$ 3.105,00</div>
                    </div>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#F8FAFC', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <span style={{ font: '600 13px/20px Inter,sans-serif', color: '#64748B' }}>VS</span>
                    </div>
                    <div style={{ flex: 1, textAlign: 'center' }}>
                      <div style={{ font: '500 12px/16px Inter,sans-serif', color: '#64748B' }}>Junho 2025</div>
                      <div style={{ font: '700 22px/28px Inter,sans-serif', color: '#EF4444', marginTop: 4 }}>R$ 3.482,50</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'center', font: '600 14px/20px Inter,sans-serif', color: '#EF4444', marginBottom: 16 }}>+R$ 377,50 (+12%)</div>
                  {catDiffs.map((d) => (
                    <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                      <span style={{ font: '400 12px/16px Inter,sans-serif', color: '#64748B', width: 80, flexShrink: 0 }}>{d.name}</span>
                      <div style={{ flex: 1, height: 4, background: '#E2E8F0', borderRadius: 2, overflow: 'hidden' }}>
                        <div style={{ width: `${(d.prev / 2000) * 100}%`, height: '100%', background: '#93C5FD', borderRadius: 2 }} />
                      </div>
                      <div style={{ width: 60, height: 4, background: '#E2E8F0', borderRadius: 2, overflow: 'hidden' }}>
                        <div style={{ width: `${(d.curr / 2000) * 100}%`, height: '100%', background: '#2563EB', borderRadius: 2 }} />
                      </div>
                      <span style={{ font: '600 11px/16px Inter,sans-serif', color: d.up ? '#EF4444' : '#10B981', width: 64, textAlign: 'right', flexShrink: 0 }}>{d.delta}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </WebShell>
  )
}
