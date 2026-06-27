import { useNavigate } from 'react-router-dom'
import { Bell, TrendingUp, TrendingDown, Utensils, Car, Heart, Star, Sparkles, BarChart2 } from 'lucide-react'
import MobileShell from '../../layouts/MobileShell'
import StatusBar from '../../components/StatusBar'
import BottomNav from '../../components/BottomNav'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import { useApp } from '../../context/AppContext'
import '../../components/components.css'

const iconMap: Record<string, React.FC<{size:number,color:string}>> = {
  utensils: Utensils, car: Car, heart: Heart, star: Star,
}

export default function DashboardPage() {
  const navigate = useNavigate()
  const { transactions, categories } = useApp()

  const totalExpenses = transactions.reduce((sum, t) => sum + Math.abs(t.amount), 0)
  const saldoRestante = Math.max(0, 4000 - totalExpenses)

  // Dynamically compute category donut percentages
  const catSums: Record<string, number> = {}
  transactions.forEach(t => {
    catSums[t.category] = (catSums[t.category] || 0) + Math.abs(t.amount)
  })
  
  const donutColors = ['#2563EB', '#10B981', '#F59E0B', '#8B5CF6', '#0D9488', '#EF4444']
  const donutData = Object.keys(catSums).map((catName, idx) => {
    const val = catSums[catName]
    const pct = totalExpenses > 0 ? Math.round((val / totalExpenses) * 100) : 0
    const matchingCat = categories.find(c => c.name.toLowerCase() === catName.toLowerCase())
    const color = matchingCat ? matchingCat.iconColor : donutColors[idx % donutColors.length]
    return { name: catName, value: pct, color }
  })

  // Find category with highest spending
  let maxCatName = 'Nenhuma'
  let maxCatVal = 0
  Object.keys(catSums).forEach(cat => {
    if (catSums[cat] > maxCatVal) {
      maxCatVal = catSums[cat]
      maxCatName = cat
    }
  })

  return (
    <MobileShell label="HF-02 · Dashboard">
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#F8FAFC', overflowY: 'auto', paddingBottom: 83 }}>
        <StatusBar />

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '8px 24px 0' }}>
          <div>
            <div style={{ font: '700 22px/28px Inter, sans-serif', color: '#0F172A' }}>Olá, Rafael 👋</div>
            <div style={{ font: '400 14px/20px Inter, sans-serif', color: '#64748B', marginTop: 2 }}>Junho 2025</div>
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ font: '600 16px/20px Inter, sans-serif', color: 'white' }}>RF</span>
            </div>
            <div style={{ position: 'absolute', top: 0, right: 0, width: 10, height: 10, background: '#EF4444', borderRadius: '50%', border: '2px solid white' }} />
          </div>
        </div>

        {/* Main Balance Card */}
        <div style={{ margin: '16px 24px 0', borderRadius: 20, background: '#2563EB', padding: '20px', boxShadow: '0 8px 24px rgba(37,99,235,0.25)' }}>
          <div style={{ font: '500 13px/20px Inter, sans-serif', color: 'rgba(255,255,255,0.7)' }}>Total de Despesas</div>
          <div style={{ font: '700 32px/40px Inter, sans-serif', color: 'white', margin: '6px 0' }}>
            R$ {totalExpenses.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <TrendingUp size={14} color="#FCA5A5" />
              <span style={{ font: '500 12px/16px Inter, sans-serif', color: '#FCA5A5' }}>12% vs mês anterior</span>
            </div>
            <span style={{ font: '500 12px/16px Inter, sans-serif', color: 'rgba(255,255,255,0.6)' }}>Junho 2025</span>
          </div>
        </div>

        {/* Summary Cards */}
        <div style={{ display: 'flex', gap: 12, margin: '12px 24px 0' }}>
          {[
            { label: 'Saldo restante', value: `R$ ${saldoRestante.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}` },
            { label: 'Média mensal', value: 'R$ 1.160' },
            { label: 'Maior categ.', value: maxCatName },
          ].map((c, i) => (
            <div key={i} style={{ flex: 1, background: 'white', borderRadius: 16, padding: '12px 10px', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
              <div style={{ font: '700 13px/18px Inter, sans-serif', color: '#0F172A', marginTop: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.value}</div>
              <div style={{ font: '500 10px/14px Inter, sans-serif', color: '#64748B', marginTop: 2 }}>{c.label}</div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div style={{ margin: '16px 24px 0' }}>
          <div style={{ font: '600 15px/20px Inter, sans-serif', color: '#0F172A', marginBottom: 12 }}>Ações rápidas</div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button onClick={() => navigate('/mobile/add-expense')} style={{ flex: 1, height: 64, borderRadius: 14, border: 'none', background: '#2563EB', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
              <span style={{ color: 'white', fontSize: 20 }}>+</span>
              <span style={{ font: '600 12px/16px Inter, sans-serif', color: 'white' }}>Adicionar</span>
            </button>
            <button onClick={() => navigate('/mobile/export')} style={{ flex: 1, height: 64, borderRadius: 14, border: 'none', background: '#F0FDF4', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
              <BarChart2 size={20} color="#10B981" />
              <span style={{ font: '600 12px/16px Inter, sans-serif', color: '#065F46' }}>Relatórios</span>
            </button>
            <button onClick={() => navigate('/mobile/ai-insights')} style={{ flex: 1, height: 64, borderRadius: 14, border: 'none', background: '#EFF6FF', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
              <Sparkles size={20} color="#2563EB" />
              <span style={{ font: '600 12px/16px Inter, sans-serif', color: '#1E40AF' }}>IA Insights</span>
            </button>
          </div>
        </div>

        {/* Donut Chart */}
        {donutData.length > 0 && (
          <div style={{ margin: '12px 24px 0', background: 'white', borderRadius: 16, padding: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
            <div style={{ font: '600 14px/20px Inter, sans-serif', color: '#0F172A', marginBottom: 8 }}>Gastos por categoria</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 100, height: 100 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={donutData} dataKey="value" innerRadius={28} outerRadius={44} strokeWidth={0}>
                      {donutData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 12px' }}>
                {donutData.map((d) => (
                  <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: d.color, flexShrink: 0 }} />
                    <span style={{ font: '400 11px/16px Inter, sans-serif', color: '#64748B' }}>{d.name} {d.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Recent Transactions */}
        <div style={{ margin: '16px 24px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ font: '600 15px/20px Inter, sans-serif', color: '#0F172A' }}>Transações recentes</span>
            <span onClick={() => navigate('/mobile/expenses')} style={{ font: '500 13px/20px Inter, sans-serif', color: '#2563EB', cursor: 'pointer' }}>Ver todas →</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {transactions.slice(0, 3).map((t) => {
              const Icon = iconMap[t.icon] || Utensils
              return (
                <div key={t.id} className="transaction-row" onClick={() => navigate(`/mobile/edit-expense?id=${t.id}`)} style={{ cursor: 'pointer' }}>
                  <div className="transaction-icon" style={{ background: t.categoryColor }}>
                    <Icon size={20} color={t.categoryIconColor} />
                  </div>
                  <div className="transaction-info">
                    <div className="transaction-title">{t.description}</div>
                    <div className="transaction-sub">{t.category} · {t.date}</div>
                  </div>
                  <div className="transaction-right">
                    <div className="transaction-amount">- R$ {Math.abs(t.amount).toFixed(2).replace('.',',')}</div>
                    <div className="transaction-method">{t.method}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
      <BottomNav active="/mobile/dashboard" />
    </MobileShell>
  )
}
