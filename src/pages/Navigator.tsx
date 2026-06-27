import { useNavigate } from 'react-router-dom'
import { Wallet, Smartphone, Monitor, GitBranch, Layout, Layers, Sparkles } from 'lucide-react'

const sections = [
  {
    title: '📱 Mobile High Fidelity',
    badge: 'badge-mobile',
    badgeLabel: 'Mobile',
    screens: [
      { path: '/mobile/login', title: 'HF-01 · Login', desc: '3 states: default, error, loading' },
      { path: '/mobile/dashboard', title: 'HF-02 · Dashboard', desc: 'Balance, charts, transactions' },
      { path: '/mobile/add-expense', title: 'HF-03 · Add Expense', desc: 'Form + success overlay' },
      { path: '/mobile/expenses', title: 'HF-04 · Expense List', desc: 'Search, filter, swipe actions' },
      { path: '/mobile/categories', title: 'HF-05 · Categories', desc: 'Grid layout + FAB' },
      { path: '/mobile/payment-methods', title: 'HF-06 · Payment Methods', desc: 'Cards list' },
      { path: '/mobile/alerts', title: 'HF-07 · Alert Config', desc: 'Limits + progress bars' },
      { path: '/mobile/settings', title: 'HF-08 · Settings', desc: 'Grouped settings rows' },
      { path: '/mobile/export', title: 'HF-09 · Export Reports', desc: 'PDF/Excel + preview' },
      { path: '/mobile/edit-expense', title: 'HF-10 · Edit Expense', desc: 'Prefilled + delete modal' },
    ],
  },
  {
    title: '✨ AI Insights (Dark Mode)',
    badge: 'badge-ai',
    badgeLabel: 'AI',
    screens: [
      { path: '/mobile/ai-insights', title: 'AI Mobile · Dark', desc: 'Premium dark screen' },
    ],
  },
  {
    title: '🖥️ Web High Fidelity',
    badge: 'badge-web',
    badgeLabel: 'Web',
    screens: [
      { path: '/web/dashboard', title: 'WEB-01 · Dashboard', desc: 'KPIs, bar chart, pie, table' },
      { path: '/web/analytics', title: 'WEB-02 · Analytics', desc: 'Grouped bars, line, breakdown' },
      { path: '/web/ai-insights', title: 'WEB-03 · AI Insights', desc: 'Insights, forecast, recs' },
      { path: '/web/settings', title: 'WEB-04 · Settings', desc: 'Sidebar nav + notifications panel' },
    ],
  },
  {
    title: '📐 System Pages',
    badge: 'badge-system',
    badgeLabel: 'System',
    screens: [
      { path: '/user-flow', title: 'User Flow Diagram', desc: 'Full navigation flowchart' },
      { path: '/wireframes', title: 'Mobile Wireframes', desc: '8 grayscale wireframe screens' },
      { path: '/components', title: 'Components Library', desc: 'All UI components + variants' },
    ],
  },
]

export default function Navigator() {
  const navigate = useNavigate()
  return (
    <div className="navigator-page">
      <div className="navigator-header">
        <div className="navigator-logo">
          <div className="navigator-logo-icon">
            <Wallet size={24} />
          </div>
          <span className="navigator-title">FinTrack</span>
        </div>
        <p className="navigator-subtitle">Design System · {sections.reduce((a, s) => a + s.screens.length, 0)} screens across {sections.length} categories</p>
      </div>

      {sections.map((section) => (
        <div key={section.title} className="navigator-section">
          <div className="navigator-section-title">{section.title}</div>
          <div className="navigator-grid">
            {section.screens.map((screen) => (
              <div
                key={screen.path}
                className="nav-card"
                onClick={() => navigate(screen.path)}
              >
                <span className={`nav-card-badge ${section.badge}`}>{section.badgeLabel}</span>
                <span className="nav-card-title">{screen.title}</span>
                <span className="nav-card-desc">{screen.desc}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
