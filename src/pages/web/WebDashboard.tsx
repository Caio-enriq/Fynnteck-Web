import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Home, BarChart2, CreditCard, Grid, FileText, Sparkles, Settings, Wallet, Bell, Search, TrendingUp, TrendingDown, Tag, ShoppingBag } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell, Area, AreaChart, Tooltip } from 'recharts'
import WebShell from '../../layouts/WebShell'
import { monthlyData, weeklyTrendData } from '../../data/mockData'
import { useApp } from '../../context/AppContext'
import '../../components/components.css'

const navItems = [
  { icon: Home, label: 'Dashboard', path: '/web/dashboard', active: true },
  { icon: BarChart2, label: 'Analytics', path: '/web/analytics' },
  { icon: CreditCard, label: 'Despesas', path: '/mobile/expenses' },
  { icon: Grid, label: 'Categorias', path: '/mobile/categories' },
  { icon: FileText, label: 'Relatórios', path: '/mobile/export' },
  { icon: Sparkles, label: 'IA Insights', path: '/web/ai-insights' },
  { icon: Settings, label: 'Configurações', path: '/web/settings' },
]

export default function WebDashboardPage() {
  const navigate = useNavigate()
  const { transactions, categories } = useApp()
  const [searchQuery, setSearchQuery] = useState('')

  // Dynamic KPIs
  const totalExpenses = transactions.reduce((sum, t) => sum + Math.abs(t.amount), 0)
  const saldoRestante = Math.max(0, 4000 - totalExpenses)

  // Find max category
  const catSums: Record<string, number> = {}
  transactions.forEach(t => { catSums[t.category] = (catSums[t.category] || 0) + Math.abs(t.amount) })
  let maxCat = 'Nenhuma'
  let maxCatVal = 0
  Object.keys(catSums).forEach(cat => {
    if (catSums[cat] > maxCatVal) { maxCatVal = catSums[cat]; maxCat = cat }
  })
  const maxCatPct = totalExpenses > 0 ? Math.round((maxCatVal / totalExpenses) * 100) : 0

  const kpis = [
    { label: 'Total de Despesas', value: `R$ ${totalExpenses.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`, trend: '▲ 12% vs mês anterior', trendColor: '#EF4444', iconBg: '#EFF6FF', iconColor: '#2563EB', Icon: TrendingUp },
    { label: 'Saldo Restante', value: `R$ ${saldoRestante.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`, trend: '▼ 8% vs mês anterior', trendColor: '#10B981', iconBg: '#DCFCE7', iconColor: '#10B981', Icon: TrendingDown },
    { label: 'Transações', value: String(transactions.length), trend: 'Este mês', trendColor: '#64748B', iconBg: '#FEF3C7', iconColor: '#F59E0B', Icon: ShoppingBag },
    { label: 'Maior Categoria', value: maxCat, trend: `R$ ${maxCatVal.toLocaleString('pt-BR')} (${maxCatPct}%)`, trendColor: '#64748B', iconBg: '#F3E8FF', iconColor: '#9333EA', Icon: Tag },
  ]

  // Dynamic donut data
  const donutColors = ['#2563EB', '#10B981', '#F59E0B', '#8B5CF6', '#0D9488', '#EF4444']
  const donutData = Object.keys(catSums).map((catName, idx) => {
    const pct = totalExpenses > 0 ? Math.round((catSums[catName] / totalExpenses) * 100) : 0
    const matchingCat = categories.find(c => c.name.toLowerCase() === catName.toLowerCase())
    return { name: catName, value: pct, color: matchingCat?.iconColor || donutColors[idx % donutColors.length] }
  })

  // Filtered transactions for table
  const filteredTx = transactions.filter(t =>
    t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <WebShell label="WEB-01 · Web Dashboard">
      <div style={{ display:'flex', height:'100%', background:'#F8FAFC' }}>
        {/* Sidebar */}
        <div style={{ width:240, height:'100%', background:'white', borderRight:'1px solid #E2E8F0', display:'flex', flexDirection:'column', flexShrink:0 }}>
          <div style={{ padding:'24px 24px 20px', display:'flex', alignItems:'center', gap:10, borderBottom:'1px solid #F1F5F9' }}>
            <div style={{ width:32, height:32, background:'#2563EB', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Wallet size={18} color="white" />
            </div>
            <span style={{ font:'700 18px/24px Inter,sans-serif', color:'#0F172A' }}>FinTrack</span>
          </div>
          <nav style={{ flex:1, padding:'12px', display:'flex', flexDirection:'column', gap:4 }}>
            {navItems.map((item) => (
              <div key={item.path} onClick={() => navigate(item.path)}
                style={{ height:44, borderRadius:10, display:'flex', alignItems:'center', gap:12, padding:'0 12px', cursor:'pointer',
                  background: item.active ? '#EFF6FF' : 'transparent', position:'relative' }}>
                {item.active && <div style={{ position:'absolute', left:0, top:'50%', transform:'translateY(-50%)', width:3, height:20, background:'#2563EB', borderRadius:2 }} />}
                <item.icon size={20} color={item.active ? '#2563EB' : '#94A3B8'} />
                <span style={{ font: item.active ? '600 14px/20px Inter,sans-serif' : '500 14px/20px Inter,sans-serif', color: item.active ? '#2563EB' : '#64748B' }}>{item.label}</span>
              </div>
            ))}
          </nav>
          <div style={{ padding:'16px 24px', borderTop:'1px solid #E2E8F0', display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ width:36, height:36, borderRadius:'50%', background:'#2563EB', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <span style={{ font:'600 13px/20px Inter,sans-serif', color:'white' }}>RF</span>
            </div>
            <span style={{ font:'600 13px/20px Inter,sans-serif', color:'#0F172A' }}>Rafael M.</span>
          </div>
        </div>

        {/* Main */}
        <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
          {/* Top bar */}
          <div style={{ height:64, background:'white', borderBottom:'1px solid #E2E8F0', display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 24px', flexShrink:0 }}>
            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
              <span style={{ font:'700 20px/28px Inter,sans-serif', color:'#0F172A' }}>Visão Geral</span>
              <span style={{ font:'400 14px/20px Inter,sans-serif', color:'#64748B' }}>Junho 2025</span>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:12 }}>
              <div style={{ width:280, height:38, background:'#F8FAFC', border:'1px solid #E2E8F0', borderRadius:999, display:'flex', alignItems:'center', gap:8, padding:'0 12px' }}>
                <Search size={16} color="#94A3B8" />
                <input
                  type="text"
                  placeholder="Buscar transações..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  style={{ border:'none', outline:'none', background:'transparent', font:'400 14px/20px Inter,sans-serif', color:'#0F172A', width:'100%' }}
                />
              </div>
              <div style={{ position:'relative' }}>
                <div style={{ width:38, height:38, background:'#F8FAFC', border:'1px solid #E2E8F0', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' }}>
                  <Bell size={18} color="#64748B" />
                </div>
                {transactions.length > 0 && <div style={{ position:'absolute', top:6, right:6, width:8, height:8, background:'#EF4444', borderRadius:'50%' }} />}
              </div>
              <div style={{ width:38, height:38, borderRadius:'50%', background:'#2563EB', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <span style={{ font:'600 13px/20px Inter,sans-serif', color:'white' }}>RF</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div style={{ flex:1, overflowY:'auto', padding:'24px' }}>
            {/* KPIs */}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:20, marginBottom:24 }}>
              {kpis.map((k,i) => (
                <div key={i} style={{ background:'white', borderRadius:16, padding:20, boxShadow:'0 1px 3px rgba(0,0,0,0.08)' }}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                    <span style={{ font:'500 13px/20px Inter,sans-serif', color:'#64748B' }}>{k.label}</span>
                    <div style={{ width:36, height:36, borderRadius:8, background:k.iconBg, display:'flex', alignItems:'center', justifyContent:'center' }}>
                      <k.Icon size={18} color={k.iconColor} />
                    </div>
                  </div>
                  <div style={{ font:'700 22px/30px Inter,sans-serif', color:'#0F172A', marginTop:8, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{k.value}</div>
                  <div style={{ font:'500 12px/16px Inter,sans-serif', color:k.trendColor, marginTop:4 }}>{k.trend}</div>
                </div>
              ))}
            </div>

            {/* Charts row */}
            <div style={{ display:'grid', gridTemplateColumns:'7fr 5fr', gap:20, marginBottom:24 }}>
              {/* Bar chart */}
              <div style={{ background:'white', borderRadius:16, padding:24, boxShadow:'0 1px 3px rgba(0,0,0,0.08)' }}>
                <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:20 }}>
                  <span style={{ font:'600 16px/24px Inter,sans-serif', color:'#0F172A' }}>Gastos mensais</span>
                  <span style={{ font:'400 13px/20px Inter,sans-serif', color:'#64748B' }}>Jan – Jun 2025</span>
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={monthlyData} barSize={48}>
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontFamily: 'Inter, sans-serif', fill: '#94A3B8' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fontFamily: 'Inter, sans-serif', fill: '#94A3B8' }} tickFormatter={v => `R$${(v/1000).toFixed(0)}k`} />
                    <Tooltip formatter={(v: any) => [`R$ ${Number(v).toLocaleString('pt-BR')}`, 'Gastos']} />
                    <Bar dataKey="value" fill="#2563EB" radius={[4,4,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Donut */}
              <div style={{ background:'white', borderRadius:16, padding:24, boxShadow:'0 1px 3px rgba(0,0,0,0.08)' }}>
                <div style={{ font:'600 16px/24px Inter,sans-serif', color:'#0F172A', marginBottom:16 }}>Por categoria</div>
                <div style={{ display:'flex', alignItems:'center', gap:16 }}>
                  <div style={{ width:140, height:140, position:'relative', flexShrink:0 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={donutData.length ? donutData : [{name:'Vazio', value:1, color:'#E2E8F0'}]}
                          dataKey="value" innerRadius={44} outerRadius={64} strokeWidth={0}>
                          {(donutData.length ? donutData : [{name:'Vazio', value:1, color:'#E2E8F0'}]).map((e,i) => <Cell key={i} fill={e.color} />)}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center' }}>
                      <span style={{ font:'700 12px/18px Inter,sans-serif', color:'#0F172A', textAlign:'center' }}>
                        R$ {Math.round(totalExpenses/1000)}k
                      </span>
                    </div>
                  </div>
                  <div style={{ flex:1, display:'flex', flexDirection:'column', gap:8 }}>
                    {donutData.slice(0, 5).map((d) => (
                      <div key={d.name} style={{ display:'flex', alignItems:'center', gap:8, justifyContent:'space-between' }}>
                        <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                          <div style={{ width:8, height:8, borderRadius:'50%', background:d.color }} />
                          <span style={{ font:'400 12px/16px Inter,sans-serif', color:'#64748B' }}>{d.name}</span>
                        </div>
                        <span style={{ font:'600 12px/16px Inter,sans-serif', color:'#0F172A' }}>{d.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom row */}
            <div style={{ display:'grid', gridTemplateColumns:'7fr 5fr', gap:20 }}>
              {/* Transactions table */}
              <div style={{ background:'white', borderRadius:16, padding:24, boxShadow:'0 1px 3px rgba(0,0,0,0.08)' }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
                  <span style={{ font:'600 16px/24px Inter,sans-serif', color:'#0F172A' }}>Transações recentes</span>
                  <span onClick={() => navigate('/mobile/expenses')} style={{ font:'500 13px/20px Inter,sans-serif', color:'#2563EB', cursor:'pointer' }}>Ver todas →</span>
                </div>
                <table style={{ width:'100%', borderCollapse:'collapse' }}>
                  <thead>
                    <tr style={{ background:'#F8FAFC' }}>
                      {['Data','Descrição','Categoria','Valor','Método'].map(h => (
                        <th key={h} style={{ padding:'10px 12px', textAlign:'left', font:'600 11px/16px Inter,sans-serif', color:'#94A3B8', textTransform:'uppercase' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {(filteredTx.length ? filteredTx : transactions).slice(0, 8).map((t) => (
                      <tr key={t.id} style={{ borderBottom:'1px solid #F8FAFC', cursor:'pointer' }}
                        onClick={() => navigate(`/mobile/edit-expense?id=${t.id}`)}>
                        <td style={{ padding:'12px', font:'400 13px/20px Inter,sans-serif', color:'#64748B' }}>{t.date}</td>
                        <td style={{ padding:'12px', font:'500 13px/20px Inter,sans-serif', color:'#0F172A' }}>{t.description}</td>
                        <td style={{ padding:'12px' }}>
                          <span style={{ background:t.categoryColor, color:t.categoryIconColor, padding:'2px 10px', borderRadius:999, font:'600 11px/16px Inter,sans-serif' }}>{t.category}</span>
                        </td>
                        <td style={{ padding:'12px', font:'700 13px/20px Inter,sans-serif', color:'#EF4444' }}>- R$ {Math.abs(t.amount).toFixed(2).replace('.',',')}</td>
                        <td style={{ padding:'12px', font:'400 13px/20px Inter,sans-serif', color:'#94A3B8' }}>{t.method}</td>
                      </tr>
                    ))}
                    {filteredTx.length === 0 && searchQuery && (
                      <tr>
                        <td colSpan={5} style={{ padding:'24px', textAlign:'center', font:'400 14px Inter', color:'#94A3B8' }}>Nenhuma transação encontrada</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Line chart */}
              <div style={{ background:'white', borderRadius:16, padding:24, boxShadow:'0 1px 3px rgba(0,0,0,0.08)' }}>
                <div style={{ font:'600 16px/24px Inter,sans-serif', color:'#0F172A', marginBottom:16 }}>Tendência semanal</div>
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={weeklyTrendData}>
                    <defs>
                      <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#2563EB" stopOpacity={0.15} />
                        <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontFamily: 'Inter, sans-serif', fill: '#94A3B8' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fontFamily: 'Inter, sans-serif', fill: '#94A3B8' }} />
                    <Tooltip formatter={(v: any) => [`R$ ${v}`, 'Gastos']} />
                    <Area type="monotone" dataKey="value" stroke="#2563EB" strokeWidth={2} fill="url(#blueGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </WebShell>
  )
}
