import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ChevronLeft, Calendar, Edit3, Grid, CreditCard, ChevronRight, Trash2 } from 'lucide-react'
import MobileShell from '../../layouts/MobileShell'
import StatusBar from '../../components/StatusBar'
import { useApp } from '../../context/AppContext'
import '../../components/components.css'

export default function EditExpensePage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { transactions, editTransaction, deleteTransaction, categories, paymentMethods } = useApp()

  // Get ID from URL query param
  const queryParams = new URLSearchParams(location.search)
  const transactionId = queryParams.get('id') || ''

  const transaction = transactions.find(t => t.id === transactionId)

  // Local form states
  const [amountStr, setAmountStr] = useState('0.00')
  const [description, setDescription] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedMethod, setSelectedMethod] = useState('')
  const [date, setDate] = useState('')
  const [showDelete, setShowDelete] = useState(false)

  useEffect(() => {
    if (transaction) {
      setAmountStr(Math.abs(transaction.amount).toString())
      setDescription(transaction.description)
      setSelectedCategory(transaction.category)
      setSelectedMethod(transaction.method)
      // If date is "Hoje", resolve to current ISO date
      setDate(transaction.date === 'Hoje' || transaction.date === 'Ontem' 
        ? new Date().toISOString().split('T')[0] 
        : transaction.date
      )
    }
  }, [transaction])

  if (!transaction) {
    return (
      <MobileShell label="HF-10 · Edit Expense">
        <div style={{ padding: 24, textAlign: 'center' }}>
          <div style={{ font: '600 16px Inter', color: '#64748B' }}>Despesa não encontrada</div>
          <button onClick={() => navigate('/mobile/expenses')} style={{ marginTop: 16, padding: '8px 16px', background: '#2563EB', color: 'white', borderRadius: 8, border: 'none', cursor: 'pointer' }}>
            Voltar para lista
          </button>
        </div>
      </MobileShell>
    )
  }

  const handleSave = () => {
    const amountVal = parseFloat(amountStr) || 0
    if (amountVal <= 0 || !description.trim()) {
      alert('Por favor, informe uma descrição e um valor maior que zero.')
      return
    }

    const catObj = categories.find(c => c.name.toLowerCase() === selectedCategory.toLowerCase())

    editTransaction(transactionId, {
      description: description.trim(),
      category: selectedCategory,
      categoryColor: catObj?.fill || '#FEF3C7',
      categoryIconColor: catObj?.iconColor || '#D97706',
      date: date === new Date().toISOString().split('T')[0] ? 'Hoje' : date,
      amount: -Math.abs(amountVal),
      method: selectedMethod,
      icon: catObj?.icon || 'utensils'
    })

    navigate('/mobile/expenses')
  }

  const handleDelete = () => {
    deleteTransaction(transactionId)
    setShowDelete(false)
    navigate('/mobile/expenses')
  }

  return (
    <MobileShell label="HF-10 · Edit Expense">
      <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'#F8FAFC', position:'relative', overflowY:'auto', paddingBottom: 90 }}>
        <StatusBar />
        <div style={{ height:56, background:'white', borderBottom:'1px solid #E2E8F0', display:'flex', alignItems:'center', padding:'0 24px', flexShrink:0 }}>
          <button onClick={() => navigate('/mobile/expenses')} style={{ background:'none', border:'none', cursor:'pointer', marginRight:16, display:'flex' }}>
            <ChevronLeft size={24} color="#0F172A" />
          </button>
          <span style={{ font:'600 17px/24px Inter,sans-serif', color:'#0F172A', flex:1, textAlign:'center', marginRight: 40 }}>Editar Despesa</span>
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

        {/* Delete button link */}
        <div style={{ textAlign:'center', marginTop:24 }}>
          <button onClick={() => setShowDelete(true)} style={{ background:'none', border:'none', cursor:'pointer', font:'500 14px/20px Inter,sans-serif', color:'#EF4444' }}>
            <Trash2 size={14} style={{ marginRight:6, verticalAlign:'middle' }} />Excluir despesa
          </button>
        </div>

        {/* Action buttons */}
        <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:'16px 24px', background:'#F8FAFC', borderTop:'1px solid #E2E8F0', display:'flex', gap:12, zIndex: 10 }}>
          <button onClick={() => navigate('/mobile/expenses')} style={{ flex:1, height:52, borderRadius:12, border:'none', background:'#F1F5F9', color:'#64748B', font:'600 15px/24px Inter,sans-serif', cursor:'pointer' }}>Cancelar</button>
          <button onClick={handleSave} style={{ flex:1, height:52, borderRadius:12, border:'none', background:'#2563EB', color:'white', font:'600 15px/24px Inter,sans-serif', cursor:'pointer' }}>Salvar alterações</button>
        </div>

        {/* Delete modal */}
        {showDelete && (
          <div className="modal-overlay" style={{ zIndex: 999 }}>
            <div className="modal-card" style={{ textAlign:'center' }}>
              <div style={{ width:56, height:56, borderRadius:'50%', background:'#FEF2F2', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px' }}>
                <Trash2 size={24} color="#EF4444" />
              </div>
              <div style={{ font:'700 18px/28px Inter,sans-serif', color:'#0F172A' }}>Excluir despesa?</div>
              <div style={{ font:'400 14px/20px Inter,sans-serif', color:'#64748B', marginTop:8 }}>Esta ação não pode ser desfeita.</div>
              <div style={{ display:'flex', gap:12, marginTop:24 }}>
                <button onClick={() => setShowDelete(false)} style={{ flex:1, height:44, borderRadius:10, border:'none', background:'#F1F5F9', color:'#64748B', font:'600 14px/20px Inter,sans-serif', cursor:'pointer' }}>Cancelar</button>
                <button onClick={handleDelete} style={{ flex:1, height:44, borderRadius:10, border:'none', background:'#EF4444', color:'white', font:'600 14px/20px Inter,sans-serif', cursor:'pointer' }}>Excluir</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </MobileShell>
  )
}
