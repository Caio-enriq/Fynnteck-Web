import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MoreHorizontal, CreditCard, Smartphone, Banknote, X } from 'lucide-react'
import MobileShell from '../../layouts/MobileShell'
import StatusBar from '../../components/StatusBar'
import BottomNav from '../../components/BottomNav'
import { useApp } from '../../context/AppContext'
import '../../components/components.css'

const iconMap: Record<string, any> = { 'credit-card': CreditCard, smartphone: Smartphone, banknote: Banknote }

export default function PaymentMethodsPage() {
  const { paymentMethods, addPaymentMethod } = useApp()
  const [showModal, setShowModal] = useState(false)
  const [newName, setNewName] = useState('')
  const [newDetail, setNewDetail] = useState('')
  const [selectedIcon, setSelectedIcon] = useState('credit-card')

  const handleCreate = () => {
    if (!newName.trim() || !newDetail.trim()) return

    const colors = [
      { fill: '#F3E8FF', iconColor: '#9333EA' },
      { fill: '#DBEAFE', iconColor: '#2563EB' },
      { fill: '#DCFCE7', iconColor: '#10B981' },
      { fill: '#FEF3C7', iconColor: '#D97706' }
    ]
    const chosenColor = colors[paymentMethods.length % colors.length]

    addPaymentMethod({
      name: newName.trim(),
      detail: newDetail.trim(),
      fill: chosenColor.fill,
      iconColor: chosenColor.iconColor,
      icon: selectedIcon
    })

    setNewName('')
    setNewDetail('')
    setShowModal(false)
  }

  return (
    <MobileShell label="HF-06 · Payment Methods">
      <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'#F8FAFC', overflowY:'auto', paddingBottom:83 }}>
        <StatusBar />
        <div style={{ height:56, background:'white', borderBottom:'1px solid #E2E8F0', display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 24px', flexShrink:0 }}>
          <span style={{ font:'700 20px/28px Inter,sans-serif', color:'#0F172A' }}>Formas de pagamento</span>
          <button onClick={() => setShowModal(true)} style={{ height:36, padding:'0 14px', borderRadius:999, border:'none', background:'#EFF6FF', cursor:'pointer', font:'600 13px/20px Inter,sans-serif', color:'#2563EB' }}>+ Adicionar</button>
        </div>

        <div style={{ display:'flex', flexDirection:'column', gap:12, padding:'16px 24px' }}>
          {paymentMethods.map((m) => {
            const Icon = iconMap[m.icon] || CreditCard
            return (
              <div key={m.id} style={{ height:84, background:'white', borderRadius:16, boxShadow:'0 1px 3px rgba(0,0,0,0.08)', display:'flex', alignItems:'center', padding:'0 20px', gap:16 }}>
                <div style={{ width:48, height:48, borderRadius:12, background:m.fill, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <Icon size={24} color={m.iconColor} />
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ font:'600 15px/20px Inter,sans-serif', color:'#0F172A' }}>{m.name}</div>
                  <div style={{ font:'400 13px/20px Inter,sans-serif', color:'#64748B', marginTop:2 }}>{m.detail}</div>
                </div>
                <button style={{ background:'none', border:'none', cursor:'pointer' }}>
                  <MoreHorizontal size={20} color="#94A3B8" />
                </button>
              </div>
            )
          })}
        </div>

        {/* Modal creator */}
        {showModal && (
          <div className="modal-overlay" style={{ zIndex: 999 }}>
            <div className="modal-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <span style={{ font: '700 18px Inter, sans-serif', color: '#0F172A' }}>Nova Forma de Pagamento</span>
                <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                  <X size={20} color="#64748B" />
                </button>
              </div>
              <div style={{ marginBottom: 12 }}>
                <label style={{ display: 'block', font: '600 12px Inter', color: '#64748B', marginBottom: 6 }}>Nome (ex: Nubank)</label>
                <input 
                  type="text" 
                  value={newName} 
                  onChange={(e) => setNewName(e.target.value)} 
                  placeholder="Nome do cartão / carteira" 
                  style={{ width: '100%', height: 44, borderRadius: 10, border: '1px solid #E2E8F0', padding: '0 12px', outline: 'none', font: '14px Inter' }} 
                />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', font: '600 12px Inter', color: '#64748B', marginBottom: 6 }}>Detalhe (ex: Crédito · **** 1234)</label>
                <input 
                  type="text" 
                  value={newDetail} 
                  onChange={(e) => setNewDetail(e.target.value)} 
                  placeholder="Detalhes ou chave pix" 
                  style={{ width: '100%', height: 44, borderRadius: 10, border: '1px solid #E2E8F0', padding: '0 12px', outline: 'none', font: '14px Inter' }} 
                />
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', font: '600 12px Inter', color: '#64748B', marginBottom: 6 }}>Tipo de ícone</label>
                <div style={{ display: 'flex', gap: 12 }}>
                  {Object.keys(iconMap).map(ic => {
                    const IcComponent = iconMap[ic];
                    const isSelected = selectedIcon === ic;
                    return (
                      <button 
                        key={ic} 
                        onClick={() => setSelectedIcon(ic)} 
                        style={{ width: 44, height: 44, borderRadius: 8, border: isSelected ? '2px solid #2563EB' : '1px solid #E2E8F0', background: isSelected ? '#EFF6FF' : 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                      >
                        <IcComponent size={20} color={isSelected ? '#2563EB' : '#64748B'} />
                      </button>
                    )
                  })}
                </div>
              </div>
              <button 
                onClick={handleCreate} 
                style={{ width: '100%', height: 44, borderRadius: 10, border: 'none', background: '#2563EB', color: 'white', font: '600 14px Inter', cursor: 'pointer' }}
              >
                Adicionar
              </button>
            </div>
          </div>
        )}
      </div>
      <BottomNav active="/mobile/settings" />
    </MobileShell>
  )
}
