import { useNavigate } from 'react-router-dom'
import { Home, CreditCard, BarChart2, Grid, Settings, Plus } from 'lucide-react'

const items = [
  { icon: Home, label: 'Início', path: '/mobile/dashboard' },
  { icon: CreditCard, label: 'Despesas', path: '/mobile/expenses' },
  { icon: Plus, label: '', path: '/mobile/add-expense', isFab: true },
  { icon: Grid, label: 'Categorias', path: '/mobile/categories' },
  { icon: Settings, label: 'Config', path: '/mobile/settings' },
]

interface BottomNavProps { active?: string }

export default function BottomNav({ active = '/mobile/dashboard' }: BottomNavProps) {
  const navigate = useNavigate()
  return (
    <div className="bottom-nav">
      {items.map((item) =>
        item.isFab ? (
          <div key="fab" className="bottom-nav-fab" onClick={() => navigate(item.path)}>
            <Plus size={24} color="white" />
          </div>
        ) : (
          <div
            key={item.path}
            className={`bottom-nav-item${active === item.path ? ' active' : ''}`}
            onClick={() => navigate(item.path)}
          >
            <item.icon size={22} color={active === item.path ? '#2563EB' : '#94A3B8'} />
            <span>{item.label}</span>
          </div>
        )
      )}
    </div>
  )
}
