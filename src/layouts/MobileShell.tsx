import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

interface MobileShellProps {
  children: React.ReactNode
  label?: string
  bg?: string
}

export default function MobileShell({ children, label, bg = '#F8FAFC' }: MobileShellProps) {
  const navigate = useNavigate()
  return (
    <div className="mobile-frame-page">
      <button className="back-to-nav" onClick={() => navigate('/')}>
        <ChevronLeft size={16} /> Voltar ao Navigator
      </button>
      {label && <div className="mobile-frame-label">{label}</div>}
      <div className="mobile-frame" style={{ background: bg }}>
        {children}
      </div>
    </div>
  )
}
