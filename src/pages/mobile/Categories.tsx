import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MoreHorizontal, Plus, Utensils, Car, Heart, Star, Home, User, X } from 'lucide-react'
import MobileShell from '../../layouts/MobileShell'
import StatusBar from '../../components/StatusBar'
import BottomNav from '../../components/BottomNav'
import { useApp } from '../../context/AppContext'
import '../../components/components.css'

const iconMap: Record<string, any> = { utensils:Utensils, car:Car, heart:Heart, star:Star, home:Home, user:User }

export default function CategoriesPage() {
  const navigate = useNavigate()
  const { categories, transactions, addCategory } = useApp()
  const [showModal, setShowModal] = useState(false)
  const [newName, setNewName] = useState('')
  const [selectedIcon, setSelectedIcon] = useState('star')

  const totalSpent = transactions.reduce((sum, t) => sum + Math.abs(t.amount), 0)

  const handleCreate = () => {
    if (!newName.trim()) return
    const colors = [
      { fill: '#FEF3C7', iconColor: '#D97706' },
      { fill: '#DBEAFE', iconColor: '#2563EB' },
      { fill: '#DCFCE7', iconColor: '#10B981' },
      { fill: '#F3E8FF', iconColor: '#9333EA' },
      { fill: '#FFE4E6', iconColor: '#EF4444' },
      { fill: '#F0FDFA', iconColor: '#0D9488' }
    ]
    const chosenColor = colors[categories.length % colors.length]

    addCategory({
      name: newName.trim(),
      icon: selectedIcon,
      fill: chosenColor.fill,
      iconColor: chosenColor.iconColor
    })

    setNewName('')
    setShowModal(false)
  }

  return (
    <MobileShell label="HF-05 · Categories">
      <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'#F8FAFC', overflowY:'auto', paddingBottom:83 }}>
        <StatusBar />
        <div style={{ height:56, background:'white', borderBottom:'1px solid #E2E8F0', display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 24px', flexShrink:0 }}>
          <span style={{ font:'700 20px/28px Inter,sans-serif', color:'#0F172A' }}>Categorias</span>
          <button onClick={() => setShowModal(true)} style={{ height:36, padding:'0 14px', borderRadius:999, border:'none', background:'#EFF6FF', cursor:'pointer', font:'600 13px/20px Inter,sans-serif', color:'#2563EB' }}>
            + Nova
          </button>
        </div>

        {/* Summary */}
        <div style={{ margin:'12px 24px 0', height:64, background:'white', borderRadius:12, boxShadow:'0 1px 3px rgba(0,0,0,0.08)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
          <span style={{ font:'500 14px/20px Inter,sans-serif', color:'#64748B' }}>
            {categories.length} categorias · R$ {totalSpent.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} total
          </span>
        </div>

        {/* Grid */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, padding:'16px 24px' }}>
          {categories.map((cat) => {
            const Icon = iconMap[cat.icon] || Utensils
            return (
              <div key={cat.id} style={{ background:'white', borderRadius:16, padding:16, boxShadow:'0 1px 3px rgba(0,0,0,0.08)', position:'relative' }}>
                <button style={{ position:'absolute', top:12, right:12, background:'none', border:'none', cursor:'pointer' }}>
                  <MoreHorizontal size={20} color="#CBD5E1" />
                </button>
                <div style={{ width:44, height:44, borderRadius:12, background:cat.fill, display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <Icon size={22} color={cat.iconColor} />
                </div>
                <div style={{ font:'600 15px/20px Inter,sans-serif', color:'#0F172A', marginTop:10 }}>{cat.name}</div>
                <div style={{ font:'700 16px/22px Inter,sans-serif', color:'#0F172A', marginTop:2 }}>
                  R$ {cat.amount.toLocaleString('pt-BR',{minimumFractionDigits:2})}
                </div>
                <div style={{ font:'400 11px/16px Inter,sans-serif', color:'#94A3B8', marginTop:2 }}>{cat.count} despesas</div>
              </div>
            )
          })}
        </div>

        {/* Modal for creating a category */}
        {showModal && (
          <div className="modal-overlay" style={{ zIndex: 999 }}>
            <div className="modal-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <span style={{ font: '700 18px Inter, sans-serif', color: '#0F172A' }}>Nova Categoria</span>
                <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                  <X size={20} color="#64748B" />
                </button>
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', font: '600 12px Inter', color: '#64748B', marginBottom: 6 }}>Nome da categoria</label>
                <input 
                  type="text" 
                  value={newName} 
                  onChange={(e) => setNewName(e.target.value)} 
                  placeholder="Ex: Assinaturas, Mercado..." 
                  style={{ width: '100%', height: 44, borderRadius: 10, border: '1px solid #E2E8F0', padding: '0 12px', outline: 'none', font: '14px Inter' }} 
                />
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', font: '600 12px Inter', color: '#64748B', marginBottom: 6 }}>Ícone</label>
                <div style={{ display: 'flex', gap: 10 }}>
                  {['star', 'utensils', 'car', 'heart', 'home', 'user'].map(ic => {
                    const IcComponent = iconMap[ic] || Utensils;
                    const isSelected = selectedIcon === ic;
                    return (
                      <button 
                        key={ic} 
                        onClick={() => setSelectedIcon(ic)} 
                        style={{ width: 40, height: 40, borderRadius: 8, border: isSelected ? '2px solid #2563EB' : '1px solid #E2E8F0', background: isSelected ? '#EFF6FF' : 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                      >
                        <IcComponent size={18} color={isSelected ? '#2563EB' : '#64748B'} />
                      </button>
                    )
                  })}
                </div>
              </div>
              <button 
                onClick={handleCreate} 
                style={{ width: '100%', height: 44, borderRadius: 10, border: 'none', background: '#2563EB', color: 'white', font: '600 14px Inter', cursor: 'pointer' }}
              >
                Criar Categoria
              </button>
            </div>
          </div>
        )}

        {/* FAB */}
        <button onClick={() => navigate('/mobile/add-expense')}
          style={{ position:'absolute', bottom:99, right:24, width:56, height:56, borderRadius:'50%', background:'#2563EB', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 4px 16px rgba(37,99,235,0.4)' }}>
          <Plus size={24} color="white" />
        </button>
      </div>
      <BottomNav active="/mobile/categories" />
    </MobileShell>
  )
}
