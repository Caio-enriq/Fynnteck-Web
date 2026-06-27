import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, SlidersHorizontal, Utensils, Car, Heart, Star } from 'lucide-react'
import MobileShell from '../../layouts/MobileShell'
import StatusBar from '../../components/StatusBar'
import BottomNav from '../../components/BottomNav'
import { useApp } from '../../context/AppContext'
import '../../components/components.css'

const iconMap: Record<string, any> = { utensils: Utensils, car: Car, heart: Heart, star: Star }

export default function ExpenseListPage() {
  const navigate = useNavigate()
  const { transactions } = useApp()
  const [activeFilter, setActiveFilter] = useState('Todas')
  const [searchQuery, setSearchQuery] = useState('')

  // Unique categories list + 'Todas'
  const filterList = ['Todas', ...Array.from(new Set(transactions.map(t => t.category)))]

  // Filter transactions dynamically
  const filteredTransactions = transactions.filter(t => {
    const matchesFilter = activeFilter === 'Todas' || t.category.toLowerCase() === activeFilter.toLowerCase()
    const matchesSearch = t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.category.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const totalSum = filteredTransactions.reduce((sum, t) => sum + Math.abs(t.amount), 0)

  return (
    <MobileShell label="HF-04 · Expense List">
      <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'#F8FAFC', overflowY:'auto', paddingBottom:83 }}>
        <StatusBar />
        <div style={{ height:56, background:'white', borderBottom:'1px solid #E2E8F0', display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 24px', flexShrink:0 }}>
          <span style={{ font:'700 20px/28px Inter,sans-serif', color:'#0F172A' }}>Despesas</span>
          <div style={{ display:'flex', gap:16 }}>
            <Search size={24} color="#64748B" />
            <SlidersHorizontal size={24} color="#64748B" />
          </div>
        </div>

        {/* Search Input */}
        <div style={{ margin:'12px 24px 0', height:44, background:'#FFFFFF', border:'1px solid #E2E8F0', borderRadius:999, display:'flex', alignItems:'center', padding:'0 14px', gap:10 }}>
          <Search size={18} color="#94A3B8" />
          <input 
            type="text" 
            placeholder="Buscar despesas..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ font:'400 14px/20px Inter,sans-serif', color:'#0F172A', border:'none', outline:'none', background:'transparent', width:'100%' }}
          />
        </div>

        {/* Filter chips */}
        <div style={{ display:'flex', gap:8, padding:'12px 24px 0', overflowX:'auto', flexShrink:0 }}>
          {filterList.map((f) => (
            <button 
              key={f} 
              onClick={() => setActiveFilter(f)} 
              className={`filter-chip${activeFilter === f ? ' active' : ''}`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Summary bar */}
        <div style={{ margin:'12px 24px 0', height:52, background:'white', borderRadius:12, boxShadow:'0 1px 3px rgba(0,0,0,0.08)', display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 16px', flexShrink:0 }}>
          <span style={{ font:'500 13px/20px Inter,sans-serif', color:'#64748B' }}>{filteredTransactions.length} despesas</span>
          <span style={{ font:'700 15px/20px Inter,sans-serif', color:'#0F172A' }}>
            Total: R$ {totalSum.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </div>

        {/* Month header */}
        <div style={{ padding:'16px 24px 8px', flexShrink:0 }}>
          <span style={{ font:'600 13px/20px Inter,sans-serif', color:'#64748B' }}>Junho 2025</span>
        </div>

        {/* Transactions */}
        <div style={{ display:'flex', flexDirection:'column', gap:8, padding:'0 24px' }}>
          {filteredTransactions.map((t) => {
            const Icon = iconMap[t.icon] || Utensils
            return (
              <div key={t.id} onClick={() => navigate(`/mobile/edit-expense?id=${t.id}`)}
                style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 16px', background:'white', borderRadius:14, boxShadow:'0 1px 3px rgba(0,0,0,0.08)', cursor:'pointer' }}>
                <div style={{ width:44, height:44, borderRadius:12, background:t.categoryColor, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <Icon size={22} color={t.categoryIconColor} />
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ font:'600 14px/20px Inter,sans-serif', color:'#0F172A', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{t.description}</div>
                  <div style={{ font:'400 12px/16px Inter,sans-serif', color:'#94A3B8', marginTop:2 }}>{t.category} · {t.date}</div>
                </div>
                <div style={{ textAlign:'right', flexShrink:0 }}>
                  <div style={{ font:'700 15px/20px Inter,sans-serif', color:'#EF4444' }}>- R$ {Math.abs(t.amount).toFixed(2).replace('.',',')}</div>
                  <div style={{ font:'400 11px/16px Inter,sans-serif', color:'#94A3B8', marginTop:2 }}>{t.method}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <BottomNav active="/mobile/expenses" />
    </MobileShell>
  )
}
