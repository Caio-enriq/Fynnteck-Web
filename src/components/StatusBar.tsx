import '../components/components.css'
import { Signal, Wifi, Battery } from 'lucide-react'

interface StatusBarProps { dark?: boolean }

export default function StatusBar({ dark }: StatusBarProps) {
  return (
    <div className={`status-bar${dark ? ' dark' : ''}`} style={dark ? { color: 'white' } : {}}>
      <span className="status-bar-time" style={dark ? { color: 'white' } : {}}>9:41</span>
      <div className="status-bar-icons">
        <Signal size={14} color={dark ? 'white' : '#0F172A'} />
        <Wifi size={14} color={dark ? 'white' : '#0F172A'} />
        <Battery size={14} color={dark ? 'white' : '#0F172A'} />
      </div>
    </div>
  )
}
