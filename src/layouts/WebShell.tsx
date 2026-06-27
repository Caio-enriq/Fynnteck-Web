import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

interface WebShellProps {
  children: React.ReactNode
  label?: string
}

export default function WebShell({ children, label }: WebShellProps) {
  const navigate = useNavigate()
  return (
    <div className="web-frame-page">
      <button className="back-to-nav" onClick={() => navigate('/')}>
        <ChevronLeft size={16} /> Voltar ao Navigator
      </button>
      {label && <div className="mobile-frame-label">{label}</div>}
      <div className="web-frame">
        {children}
      </div>
    </div>
  )
}
