import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Calendar, Edit3, Grid, CreditCard, ChevronRight, Check } from 'lucide-react'
import MobileShell from '../../layouts/MobileShell'
import StatusBar from '../../components/StatusBar'
import { useApp } from '../../context/AppContext'
import '../../components/components.css'

export default function AddExpensePage() {
  const navigate = useNavigate()
  const { addTransaction, categories, paymentMethods } = useApp()

  const [amountStr, setAmountStr] = useState('45.90')
  const [description, setDescription] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(categories[0]?.name || 'Alimentação')
  const [selectedMethod, setSelectedMethod] = useState(paymentMethods[0]?.name || 'Crédito')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [showSuccess, setShowSuccess] = useState(false)

  const handleSave = () => {
    const amountVal = parseFloat(amountStr) || 0
    if (amountVal <= 0 || !description.trim()) {
      alert('Por favor, informe uma descrição e um valor maior que zero.')
      return
    }

    const catObj = categories.find(c => c.name.toLowerCase() === selectedCategory.toLowerCase())
    
    addTransaction({
      description: description.trim(),
      category: selectedCategory,
      categoryColor: catObj?.fill || '#FEF3C7',
      categoryIconColor: catObj?.iconColor || '#D97706',
      date: date === new Date().toISOString().split('T')[0] ? 'Hoje' : date,
      amount: -Math.abs(amountVal),
      method: selectedMethod,
      icon: catObj?.icon || 'utensils'
    })

    setShowSuccess(true)
  }

  return (
    <MobileShell label="HF-03 · Add Expense">
      <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'#F8FAFC', position:'relative', overflowY:'auto', paddingBottom: 90 }}>
        <StatusBar />
        
        {/* Top Header */}
        <div style={{ height:56, background:'white', borderBottom:'1px solid #E2E8F0', display:'flex', alignItems:'center', padding:'0 24px', flexShrink: 0 }}>
          <button onClick={() => navigate('/mobile/dashboard')} style={{ background:'none', border:'none', cursor:'pointer', marginRight:16, display:'flex' }}>
            <ChevronLeft size={24} color="#0F172A" />
          </button>
          <span style={{ font:'600 17px/24px Inter,sans-serif', color:'#0F172A', flex:1, textAlign:'center', marginRight:40 }}>Nova Despesa</span>
        </div>

        {/* Amount Input */}
        <div style={{ margin:'16px 24px 0', background:'white', borderRadius:16, padding:20, boxShadow:'0 1px 3px rgba(0,0,0,0.08)' }}>
          <div style={{ font:'500 13px/20px Inter,sans-serif', color:'#64748B' }}>Valor da despesa (R$)</div>
          <div style={{ display:'flex', alignItems: 'center', gap:6, marginTop:4 }}>
            <span style={{ font:'700 24px/28px Inter,sans-serif', color:'#94A3B8' }}>R$</span>
            <input 
              type="number"
              step="0.01"
              value={amountStr}
              onChange={(e) => setAmountStr(e.target.value)}
              style={{ font:'700 36px/44px Inter,sans-serif', color:'#0F172A', border: 'none', outline: 'none', width: '100%' }}
            />
          </div>
        </div>

        {/* Fields */}
        <div style={{ margin:'12px 24px 0', display:'flex', flexDirection:'column', gap:10 }}>
          {/* Description */}
          <div style={{ position:'relative' }}>
            <div style={{ background:'white', border:'1px solid #E2E8F0', borderRadius:12, padding:'8px 16px 8px 48px', display:'flex', flexDirection:'column' }}>
              <span style={{ font:'500 11px/16px Inter,sans-serif', color:'#64748B' }}>Descrição</span>
              <input 
                type="text"
                placeholder="Ex: Almoço no restaurante..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                style={{ border: 'none', outline: 'none', font:'400 14px/20px Inter,sans-serif', color:'#0F172A', background: 'transparent' }}
              />
            </div>
            <div style={{ position:'absolute', left:16, top:'50%', transform:'translateY(-50%)' }}>
              <Edit3 size={20} color="#94A3B8" />
            </div>
          </div>

          {/* Category Selector */}
          <div style={{ position:'relative' }}>
            <div style={{ background:'white', border:'1px solid #E2E8F0', borderRadius:12, padding:'8px 16px 8px 48px', display:'flex', flexDirection:'column' }}>
              <span style={{ font:'500 11px/16px Inter,sans-serif', color:'#64748B' }}>Categoria</span>
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                style={{ border: 'none', outline: 'none', font:'400 14px/20px Inter,sans-serif', color:'#0F172A', background: 'transparent', width: '100%' }}
              >
                {categories.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>
            <div style={{ position:'absolute', left:16, top:'50%', transform:'translateY(-50%)' }}>
              <Grid size={20} color="#94A3B8" />
            </div>
          </div>

          {/* Payment Method Selector */}
          <div style={{ position:'relative' }}>
            <div style={{ background:'white', border:'1px solid #E2E8F0', borderRadius:12, padding:'8px 16px 8px 48px', display:'flex', flexDirection:'column' }}>
              <span style={{ font:'500 11px/16px Inter,sans-serif', color:'#64748B' }}>Forma de pagamento</span>
              <select 
                value={selectedMethod}
                onChange={(e) => setSelectedMethod(e.target.value)}
                style={{ border: 'none', outline: 'none', font:'400 14px/20px Inter,sans-serif', color:'#0F172A', background: 'transparent', width: '100%' }}
              >
                {paymentMethods.map(m => (
                  <option key={m.id} value={m.name}>{m.name}</option>
                ))}
              </select>
            </div>
            <div style={{ position:'absolute', left:16, top:'50%', transform:'translateY(-50%)' }}>
              <CreditCard size={20} color="#94A3B8" />
            </div>
          </div>

          {/* Date Selector */}
          <div style={{ position:'relative' }}>
            <div style={{ background:'white', border:'1px solid #E2E8F0', borderRadius:12, padding:'8px 16px 8px 48px', display:'flex', flexDirection:'column' }}>
              <span style={{ font:'500 11px/16px Inter,sans-serif', color:'#64748B' }}>Data</span>
              <input 
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                style={{ border: 'none', outline: 'none', font:'400 14px/20px Inter,sans-serif', color:'#0F172A', background: 'transparent' }}
              />
            </div>
            <div style={{ position:'absolute', left:16, top:'50%', transform:'translateY(-50%)' }}>
              <Calendar size={20} color="#94A3B8" />
            </div>
          </div>
        </div>

        {/* Quick category selection */}
        <div style={{ margin:'16px 0 0' }}>
          <div style={{ font:'500 13px/20px Inter,sans-serif', color:'#64748B', padding:'0 24px', marginBottom:10 }}>Categoria rápida</div>
          <div style={{ display:'flex', gap:8, padding:'0 24px', overflowX:'auto' }}>
            {categories.map((c) => (
              <button 
                key={c.id} 
                onClick={() => setSelectedCategory(c.name)} 
                className={`category-chip${selectedCategory.toLowerCase() === c.name.toLowerCase() ? ' active' : ''}`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* Save button */}
        <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:'16px 24px', background:'#F8FAFC', borderTop:'1px solid #E2E8F0', zIndex: 10 }}>
          <button onClick={handleSave}
            style={{ width:'100%', height:56, borderRadius:14, border:'none', background:'#2563EB', color:'white', font:'600 16px/24px Inter,sans-serif', cursor:'pointer' }}>
            Salvar Despesa
          </button>
        </div>

        {/* Success Modal */}
        {showSuccess && (
          <div className="modal-overlay">
            <div className="modal-card" style={{ textAlign:'center' }}>
              <div style={{ width:64, height:64, borderRadius:'50%', background:'#DCFCE7', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto' }}>
                <Check size={32} color="#10B981" />
              </div>
              <div style={{ font:'700 20px/28px Inter,sans-serif', color:'#0F172A', marginTop:16 }}>Despesa salva!</div>
              <div style={{ font:'400 14px/20px Inter,sans-serif', color:'#64748B', marginTop:8 }}>R$ {parseFloat(amountStr).toFixed(2).replace('.', ',')} adicionado com sucesso</div>
              <button onClick={() => { setShowSuccess(false); navigate('/mobile/dashboard') }}
                style={{ marginTop:24, width:200, height:44, borderRadius:10, border:'none', background:'#2563EB', color:'white', font:'600 14px/20px Inter,sans-serif', cursor:'pointer' }}>
                Voltar ao início
              </button>
            </div>
          </div>
        )}
      </div>
    </MobileShell>
  )
}
