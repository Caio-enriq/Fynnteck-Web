import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Home, BarChart2, CreditCard, Grid, FileText, Sparkles, Settings, Wallet } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Area, AreaChart, PieChart, Pie, Cell, Tooltip } from 'recharts'
import WebShell from '../../layouts/WebShell'
import { useApp } from '../../context/AppContext'
import '../../components/components.css'

const navItems = [
  { icon: Home, label: 'Dashboard', path: '/web/dashboard' },
  { icon: BarChart2, label: 'Analytics', path: '/web/analytics', active: true },
  { icon: CreditCard, label: 'Despesas', path: '/mobile/expenses' },
  { icon: Grid, label: 'Categorias', path: '/mobile/categories' },
  { icon: FileText, label: 'Relatórios', path: '/mobile/export' },
  { icon: Sparkles, label: 'IA Insights', path: '/web/ai-insights' },
  { icon: Settings, label: 'Configurações', path: '/web/settings' },
]

const periods = ['Este mês', 'Últimos 3 meses', 'Este ano', 'Personalizado']

export default function AnalyticsPage() {
  const navigate = useNavigate()
  const { transactions, categories, paymentMethods } = useApp()
  const [activePeriod, setActivePeriod] = useState(0)

  // Compute dynamic stats
  const totalSpent = transactions.reduce((sum, t) => sum + Math.abs(t.amount), 0)

  // 1. Dynamic category comparison (actual vs target limit)
  const compData = categories.map(cat => {
    // find spent in this category
    const spent = transactions
      .filter(t => t.category.toLowerCase() === cat.name.toLowerCase())
      .reduce((sum, t) => sum + Math.abs(t.amount), 0)
    return {
      cat: cat.name,
      atual: spent,
      anterior: Math.round(spent * 0.85) // Simulated comparison from past month
    }
  })

  // 2. Daily evolution from real transactions or simulated daily grid
  // We can group real transactions by day if they have dates, or map recent trend.
  // Standard simulated daily trend based on real transactions scale
  const dailyData = Array.from({ length: 30 }, (_, i) => {
    const dayNum = i + 1
    const dayTxs = transactions.filter(t => {
      const parts = t.date.split('/')
      const day = parseInt(parts[0], 10)
      return day === dayNum
    })
    const dayTotal = dayTxs.reduce((sum, t) => sum + Math.abs(t.amount), 0)
    return {
      day: dayNum,
      value: dayTotal || Math.floor(Math.random() * 50) // Fallback minor variation for aesthetic
    }
  })

  // 3. Dynamic payment methods breakdown
  const methodTotals: Record<string, number> = {}
  transactions.forEach(t => {
    methodTotals[t.method] = (methodTotals[t.method] || 0) + Math.abs(t.amount)
  })

  const donutColors = ['#2563EB', '#10B981', '#F59E0B', '#8B5CF6', '#EF4444']
  const paymentData = paymentMethods.map((m, idx) => {
    const total = methodTotals[m.name] || 0
    const pct = totalSpent > 0 ? Math.round((total / totalSpent) * 100) : 0
    return {
      name: m.name,
      value: pct || 0,
      color: m.iconColor || donutColors[idx % donutColors.length]
    }
  }).filter(p => p.value > 0)

  // If no transactions, add a default fallback
  const finalPaymentData = paymentData.length ? paymentData : [{ name: 'Sem dados', value: 100, color: '#E2E8F0' }]

  // 4. Breakdown table rows
  const tableRows = categories.map(cat => {
    const catTxs = transactions.filter(t => t.category.toLowerCase() === cat.name.toLowerCase())
    const spent = catTxs.reduce((sum, t) => sum + Math.abs(t.amount), 0)
    const pct = totalSpent > 0 ? Math.round((spent / totalSpent) * 100) : 0
    return {
      cat: cat.name,
      fill: cat.fill,
      color: cat.iconColor,
      count: catTxs.length,
      total: spent,
      pct,
      trend: spent > 300 ? '▲' : '▼'
    }
  }).sort((a, b) => b.total - a.total)

  return (
    <WebShell label="WEB-02 · Analytics">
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
            <span style={{ font: '700 20px/28px Inter,sans-serif', color: '#0F172A' }}>Analytics</span>
            <span style={{ font: '400 14px/20px Inter,sans-serif', color: '#64748B', marginLeft: 12 }}>Análise detalhada dos seus gastos</span>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
            {/* Period pills */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
              {periods.map((p, i) => (
                <button key={i} onClick={() => setActivePeriod(i)}
                  style={{ height: 38, padding: '0 16px', borderRadius: 10, border: activePeriod === i ? 'none' : '1px solid #E2E8F0', background: activePeriod === i ? '#2563EB' : 'white', color: activePeriod === i ? 'white' : '#64748B', font: activePeriod === i ? '600 13px/20px Inter,sans-serif' : '500 13px/20px Inter,sans-serif', cursor: 'pointer' }}>
                  {p}
                </button>
              ))}
            </div>

            {/* 3 charts row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20, marginBottom: 20 }}>
              <div style={{ background: 'white', borderRadius: 16, padding: 20, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                <div style={{ font: '600 14px/20px Inter,sans-serif', color: '#0F172A', marginBottom: 14 }}>Comparativo Mensal</div>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={compData} barSize={16}>
                    <XAxis dataKey="cat" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8' }} />
                    <Tooltip formatter={(v: any) => [`R$ ${v}`, '']} />
                    <Bar dataKey="anterior" fill="#93C5FD" radius={[3, 3, 0, 0]} name="Anterior" />
                    <Bar dataKey="atual" fill="#2563EB" radius={[3, 3, 0, 0]} name="Atual" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div style={{ background: 'white', borderRadius: 16, padding: 20, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                <div style={{ font: '600 14px/20px Inter,sans-serif', color: '#0F172A', marginBottom: 14 }}>Evolução diária</div>
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={dailyData}>
                    <defs>
                      <linearGradient id="blueG" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#2563EB" stopOpacity={0.15} />
                        <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8' }} />
                    <Tooltip formatter={(v: any) => [`R$ ${v}`, 'Gastos']} />
                    <Area type="monotone" dataKey="value" stroke="#2563EB" strokeWidth={2} fill="url(#blueG)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div style={{ background: 'white', borderRadius: 16, padding: 20, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                <div style={{ font: '600 14px/20px Inter,sans-serif', color: '#0F172A', marginBottom: 14 }}>Por forma de pagamento</div>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
                  <div style={{ width: 130, height: 130 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={finalPaymentData} dataKey="value" innerRadius={36} outerRadius={58} strokeWidth={0}>
                          {finalPaymentData.map((e, i) => <Cell key={i} fill={e.color} />)}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                {finalPaymentData.map((d) => (
                  <div key={d.name} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: d.color }} />
                      <span style={{ font: '400 12px/16px Inter,sans-serif', color: '#64748B' }}>{d.name}</span>
                    </div>
                    <span style={{ font: '600 12px/16px Inter,sans-serif', color: '#0F172A' }}>{d.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Breakdown table */}
            <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
              <div style={{ font: '600 16px/24px Inter,sans-serif', color: '#0F172A', marginBottom: 16 }}>Breakdown por categoria</div>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#F8FAFC' }}>
                    {['Categoria', 'Despesas', 'Total', '% do orçamento', 'Tendência'].map(h => (
                      <th key={h} style={{ padding: '10px 12px', textAlign: 'left', font: '600 11px/16px Inter,sans-serif', color: '#94A3B8', textTransform: 'uppercase' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tableRows.map((r) => (
                    <tr key={r.cat} style={{ borderBottom: '1px solid #F8FAFC' }}>
                      <td style={{ padding: '14px 12px' }}>
                        <span style={{ background: r.fill, color: r.color, padding: '3px 10px', borderRadius: 999, font: '600 12px/16px Inter,sans-serif' }}>{r.cat}</span>
                      </td>
                      <td style={{ padding: '14px 12px', font: '400 13px/20px Inter,sans-serif', color: '#64748B' }}>{r.count} transações</td>
                      <td style={{ padding: '14px 12px', font: '700 13px/20px Inter,sans-serif', color: '#0F172A' }}>R$ {r.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                      <td style={{ padding: '14px 12px', width: 200 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ flex: 1, height: 6, background: '#E2E8F0', borderRadius: 3, overflow: 'hidden' }}>
                            <div style={{ width: `${Math.min(100, r.pct)}%`, height: '100%', background: r.color, borderRadius: 3 }} />
                          </div>
                          <span style={{ font: '600 12px/16px Inter,sans-serif', color: '#0F172A', width: 32 }}>{r.pct}%</span>
                        </div>
                      </td>
                      <td style={{ padding: '14px 12px', font: '600 14px/20px Inter,sans-serif', color: r.trend === '▲' ? '#EF4444' : '#10B981' }}>{r.trend}</td>
                    </tr>
                  ))}
                  {tableRows.length === 0 && (
                    <tr>
                      <td colSpan={5} style={{ padding: '24px', textAlign: 'center', font: '400 14px Inter', color: '#94A3B8' }}>Nenhuma categoria disponível</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </WebShell>
  )
}
