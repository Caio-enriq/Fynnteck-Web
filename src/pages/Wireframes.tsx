import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Search, Calendar, Edit3, Grid, CreditCard, ChevronRight, User, Shield, Lock, Bell, AlertTriangle, Moon, Download, Trash2, LogOut } from 'lucide-react'
import StatusBar from '../components/StatusBar'

export default function WireframesPage() {
  const navigate = useNavigate()

  return (
    <div style={{ minHeight: '100vh', background: '#F1F5F9', padding: '32px 24px' }}>
      <button onClick={() => navigate('/')} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, font: '500 13px/20px Inter,sans-serif', color: '#64748B', padding: '8px 16px', borderRadius: 999, background: 'white', border: '1px solid #E2E8F0', cursor: 'pointer', marginBottom: 24 }}>
        <ChevronLeft size={16} /> Voltar ao Navigator
      </button>

      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h1 style={{ font: '700 24px/32px Inter,sans-serif', color: '#0F172A' }}>Mobile Wireframes (Grayscale)</h1>
        <p style={{ font: '400 14px/20px Inter,sans-serif', color: '#64748B', marginTop: 8 }}>Página 03 — 8 frames em escala de cinza (390x844px)</p>
      </div>

      <div style={{ display: 'flex', gap: '48px', overflowX: 'auto', paddingBottom: '32px', paddingLeft: '12px', paddingRight: '12px' }}>
        
        {/* WF-01: Login */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          <span style={{ font: '600 12px/16px Inter,sans-serif', color: '#94A3B8' }}>WF-01: LOGIN</span>
          <div style={{ width: 390, height: 844, background: '#F1F5F9', border: '2px solid #CBD5E1', borderRadius: 40, overflow: 'hidden', position: 'relative' }}>
            <StatusBar />
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '0 24px' }}>
              <div style={{ width: 80, height: 80, background: '#CBD5E1', borderRadius: 12, margin: '120px auto 0' }} />
              <div style={{ width: 120, height: 20, background: '#CBD5E1', margin: '20px auto 0' }} />
              <div style={{ width: 180, height: 12, background: '#E2E8F0', margin: '12px auto 0' }} />
              
              <div style={{ width: '100%', height: 52, background: '#FFFFFF', border: '1.5px solid #E2E8F0', borderRadius: 12, marginTop: 50, display: 'flex', alignItems: 'center', padding: '0 16px' }}>
                <div style={{ width: 100, height: 12, background: '#E2E8F0' }} />
              </div>
              <div style={{ width: '100%', height: 52, background: '#FFFFFF', border: '1.5px solid #E2E8F0', borderRadius: 12, marginTop: 12, display: 'flex', alignItems: 'center', padding: '0 16px' }}>
                <div style={{ width: 80, height: 12, background: '#E2E8F0' }} />
              </div>
              <div style={{ width: 100, height: 12, background: '#E2E8F0', alignSelf: 'flex-end', marginTop: 12 }} />
              
              <div style={{ width: '100%', height: 52, background: '#CBD5E1', borderRadius: 12, marginTop: 24, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: 60, height: 14, background: '#94A3B8' }} />
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '24px 0' }}>
                <div style={{ flex: 1, height: 1, background: '#E2E8F0' }} />
                <div style={{ font: '500 11px Inter', color: '#94A3B8' }}>ou</div>
                <div style={{ flex: 1, height: 1, background: '#E2E8F0' }} />
              </div>
              
              <div style={{ width: '100%', height: 52, background: '#FFFFFF', border: '1.5px solid #E2E8F0', borderRadius: 12, display: 'flex', alignItems: 'center', padding: '0 16px', gap: 12 }}>
                <div style={{ width: 24, height: 24, background: '#E2E8F0', borderRadius: '50%' }} />
                <div style={{ width: 120, height: 12, background: '#E2E8F0' }} />
              </div>

              <div style={{ width: 200, height: 12, background: '#E2E8F0', margin: '48px auto 0' }} />
            </div>
          </div>
        </div>

        {/* WF-02: Dashboard */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          <span style={{ font: '600 12px/16px Inter,sans-serif', color: '#94A3B8' }}>WF-02: DASHBOARD</span>
          <div style={{ width: 390, height: 844, background: '#F1F5F9', border: '2px solid #CBD5E1', borderRadius: 40, overflow: 'hidden', position: 'relative' }}>
            <StatusBar />
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 24px 0' }}>
              <div>
                <div style={{ width: 100, height: 18, background: '#CBD5E1' }} />
                <div style={{ width: 60, height: 12, background: '#E2E8F0', marginTop: 6 }} />
              </div>
              <div style={{ width: 44, height: 44, background: '#CBD5E1', borderRadius: '50%' }} />
            </div>

            <div style={{ margin: '24px 24px 0', height: 108, background: '#FFFFFF', borderRadius: 16, border: '1.5px solid #E2E8F0', padding: 16 }}>
              <div style={{ width: 120, height: 12, background: '#E2E8F0' }} />
              <div style={{ width: 160, height: 28, background: '#CBD5E1', marginTop: 12 }} />
              <div style={{ width: 140, height: 12, background: '#E2E8F0', marginTop: 12 }} />
            </div>

            <div style={{ display: 'flex', gap: 12, margin: '16px 24px 0' }}>
              {[1, 2, 3].map(i => (
                <div key={i} style={{ flex: 1, height: 80, background: '#FFFFFF', borderRadius: 12, border: '1.5px solid #E2E8F0', padding: 10 }}>
                  <div style={{ width: 24, height: 24, background: '#E2E8F0', borderRadius: '50%' }} />
                  <div style={{ width: '80%', height: 12, background: '#CBD5E1', marginTop: 8 }} />
                  <div style={{ width: '50%', height: 8, background: '#E2E8F0', marginTop: 6 }} />
                </div>
              ))}
            </div>

            <div style={{ margin: '16px 24px 0' }}>
              <div style={{ width: 120, height: 14, background: '#CBD5E1' }} />
              <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
                {[1, 2, 3].map(i => (
                  <div key={i} style={{ flex: 1, height: 72, background: '#FFFFFF', borderRadius: 12, border: '1.5px solid #E2E8F0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                    <div style={{ width: 20, height: 20, background: '#CBD5E1', borderRadius: 4 }} />
                    <div style={{ width: 40, height: 10, background: '#E2E8F0' }} />
                  </div>
                ))}
              </div>
            </div>

            <div style={{ margin: '16px 24px 0', height: 160, background: '#FFFFFF', borderRadius: 16, border: '1.5px solid #E2E8F0', padding: 16 }}>
              <div style={{ width: 140, height: 12, background: '#CBD5E1' }} />
              <div style={{ width: '100%', height: 100, background: '#F1F5F9', marginTop: 12 }} />
            </div>

            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 83, background: '#FFFFFF', borderTop: '1.5px solid #E2E8F0' }} />
          </div>
        </div>

        {/* WF-03: Add Expense */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          <span style={{ font: '600 12px/16px Inter,sans-serif', color: '#94A3B8' }}>WF-03: ADD EXPENSE</span>
          <div style={{ width: 390, height: 844, background: '#F1F5F9', border: '2px solid #CBD5E1', borderRadius: 40, overflow: 'hidden', position: 'relative' }}>
            <StatusBar />
            <div style={{ height: 56, background: '#FFFFFF', borderBottom: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', padding: '0 24px' }}>
              <div style={{ width: 24, height: 24, background: '#E2E8F0', borderRadius: '50%' }} />
              <div style={{ width: 120, height: 16, background: '#CBD5E1', marginLeft: 16 }} />
            </div>
            
            <div style={{ margin: '16px 24px 0', height: 100, background: '#FFFFFF', borderRadius: 16, border: '1.5px solid #E2E8F0', padding: 16 }}>
              <div style={{ width: 100, height: 10, background: '#E2E8F0' }} />
              <div style={{ width: 180, height: 32, background: '#CBD5E1', marginTop: 12 }} />
            </div>

            <div style={{ margin: '16px 24px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} style={{ height: 52, background: '#FFFFFF', border: '1.5px solid #E2E8F0', borderRadius: 12, display: 'flex', alignItems: 'center', padding: '0 16px', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 20, height: 20, background: '#E2E8F0', borderRadius: 4 }} />
                    <div style={{ width: 120, height: 12, background: '#E2E8F0' }} />
                  </div>
                  <div style={{ width: 12, height: 12, background: '#E2E8F0', borderRadius: '50%' }} />
                </div>
              ))}
            </div>

            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 24, background: '#F1F5F9' }}>
              <div style={{ width: '100%', height: 56, background: '#CBD5E1', borderRadius: 12 }} />
            </div>
          </div>
        </div>

        {/* WF-04: Expense List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          <span style={{ font: '600 12px/16px Inter,sans-serif', color: '#94A3B8' }}>WF-04: EXPENSE LIST</span>
          <div style={{ width: 390, height: 844, background: '#F1F5F9', border: '2px solid #CBD5E1', borderRadius: 40, overflow: 'hidden', position: 'relative' }}>
            <StatusBar />
            <div style={{ height: 56, background: '#FFFFFF', borderBottom: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px' }}>
              <div style={{ width: 100, height: 18, background: '#CBD5E1' }} />
              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ width: 24, height: 24, background: '#E2E8F0', borderRadius: '50%' }} />
                <div style={{ width: 24, height: 24, background: '#E2E8F0', borderRadius: '50%' }} />
              </div>
            </div>

            <div style={{ margin: '16px 24px 0', height: 44, background: '#FFFFFF', border: '1.5px solid #E2E8F0', borderRadius: 999, display: 'flex', alignItems: 'center', padding: '0 16px' }}>
              <div style={{ width: 140, height: 12, background: '#E2E8F0' }} />
            </div>

            <div style={{ display: 'flex', gap: 8, margin: '16px 24px 0', overflowX: 'hidden' }}>
              {[1, 2, 3, 4].map(i => (
                <div key={i} style={{ width: 80, height: 32, background: i === 1 ? '#CBD5E1' : '#FFFFFF', border: '1.5px solid #E2E8F0', borderRadius: 999, flexShrink: 0 }} />
              ))}
            </div>

            <div style={{ margin: '16px 24px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[1, 2, 3, 4].map(i => (
                <div key={i} style={{ height: 72, background: '#FFFFFF', border: '1.5px solid #E2E8F0', borderRadius: 12, display: 'flex', alignItems: 'center', padding: '0 16px', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 40, height: 40, background: '#E2E8F0', borderRadius: '50%' }} />
                    <div>
                      <div style={{ width: 100, height: 12, background: '#CBD5E1' }} />
                      <div style={{ width: 60, height: 8, background: '#E2E8F0', marginTop: 6 }} />
                    </div>
                  </div>
                  <div style={{ width: 60, height: 14, background: '#CBD5E1' }} />
                </div>
              ))}
            </div>

            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 83, background: '#FFFFFF', borderTop: '1.5px solid #E2E8F0' }} />
          </div>
        </div>

        {/* WF-05: Categories */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          <span style={{ font: '600 12px/16px Inter,sans-serif', color: '#94A3B8' }}>WF-05: CATEGORIES</span>
          <div style={{ width: 390, height: 844, background: '#F1F5F9', border: '2px solid #CBD5E1', borderRadius: 40, overflow: 'hidden', position: 'relative' }}>
            <StatusBar />
            <div style={{ height: 56, background: '#FFFFFF', borderBottom: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px' }}>
              <div style={{ width: 100, height: 18, background: '#CBD5E1' }} />
              <div style={{ width: 24, height: 24, background: '#E2E8F0', borderRadius: '50%' }} />
            </div>

            <div style={{ margin: '16px 24px 0', height: 64, background: '#FFFFFF', border: '1.5px solid #E2E8F0', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: 180, height: 12, background: '#E2E8F0' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, margin: '16px 24px 0' }}>
              {[1, 2, 3, 4].map(i => (
                <div key={i} style={{ height: 96, background: '#FFFFFF', border: '1.5px solid #E2E8F0', borderRadius: 16, padding: 12 }}>
                  <div style={{ width: 32, height: 32, background: '#E2E8F0', borderRadius: '50%' }} />
                  <div style={{ width: '80%', height: 12, background: '#CBD5E1', marginTop: 12 }} />
                  <div style={{ width: '40%', height: 8, background: '#E2E8F0', marginTop: 6 }} />
                </div>
              ))}
            </div>

            <div style={{ position: 'absolute', bottom: 100, right: 24, width: 56, height: 56, background: '#CBD5E1', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: 24, color: '#94A3B8' }}>+</span>
            </div>
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 83, background: '#FFFFFF', borderTop: '1.5px solid #E2E8F0' }} />
          </div>
        </div>

        {/* WF-06: Filters & Search */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          <span style={{ font: '600 12px/16px Inter,sans-serif', color: '#94A3B8' }}>WF-06: FILTERS & SEARCH</span>
          <div style={{ width: 390, height: 844, background: '#CBD5E1', border: '2px solid #CBD5E1', borderRadius: 40, overflow: 'hidden', position: 'relative' }}>
            <StatusBar />
            
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 520, background: '#FFFFFF', borderRadius: '20px 20px 0 0', padding: 24 }}>
              <div style={{ width: 40, height: 4, background: '#E2E8F0', borderRadius: 999, margin: '0 auto 16px' }} />
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div style={{ width: 60, height: 16, background: '#CBD5E1' }} />
                <div style={{ width: 40, height: 12, background: '#E2E8F0' }} />
              </div>

              {[1, 2, 3].map(i => (
                <div key={i} style={{ marginBottom: 20 }}>
                  <div style={{ width: 100, height: 12, background: '#CBD5E1', marginBottom: 12 }} />
                  <div style={{ display: 'flex', gap: 8 }}>
                    {[1, 2, 3].map(j => (
                      <div key={j} style={{ width: 70, height: 28, background: '#F1F5F9', border: '1.5px solid #E2E8F0', borderRadius: 999 }} />
                    ))}
                  </div>
                </div>
              ))}

              <div style={{ width: '100%', height: 52, background: '#CBD5E1', borderRadius: 12, marginTop: 40 }} />
            </div>
          </div>
        </div>

        {/* WF-07: Settings */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          <span style={{ font: '600 12px/16px Inter,sans-serif', color: '#94A3B8' }}>WF-07: SETTINGS</span>
          <div style={{ width: 390, height: 844, background: '#F1F5F9', border: '2px solid #CBD5E1', borderRadius: 40, overflow: 'hidden', position: 'relative' }}>
            <StatusBar />
            <div style={{ height: 56, background: '#FFFFFF', borderBottom: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', padding: '0 24px' }}>
              <div style={{ width: 100, height: 18, background: '#CBD5E1' }} />
            </div>

            <div style={{ margin: '16px 24px 0', height: 88, background: '#FFFFFF', border: '1.5px solid #E2E8F0', borderRadius: 16, display: 'flex', alignItems: 'center', padding: '0 16px', gap: 16 }}>
              <div style={{ width: 52, height: 52, background: '#E2E8F0', borderRadius: '50%' }} />
              <div>
                <div style={{ width: 100, height: 14, background: '#CBD5E1' }} />
                <div style={{ width: 140, height: 10, background: '#E2E8F0', marginTop: 6 }} />
              </div>
            </div>

            <div style={{ margin: '24px 24px 0', display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[1, 2].map(g => (
                <div key={g}>
                  <div style={{ width: 80, height: 10, background: '#CBD5E1', marginBottom: 8 }} />
                  <div style={{ background: '#FFFFFF', border: '1.5px solid #E2E8F0', borderRadius: 12, overflow: 'hidden' }}>
                    {[1, 2, 3].map(row => (
                      <div key={row} style={{ height: 48, borderBottom: row < 3 ? '1px solid #F1F5F9' : 'none', display: 'flex', alignItems: 'center', padding: '0 16px', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <div style={{ width: 20, height: 20, background: '#E2E8F0', borderRadius: 4 }} />
                          <div style={{ width: 100, height: 12, background: '#CBD5E1' }} />
                        </div>
                        <div style={{ width: 16, height: 16, background: '#E2E8F0', borderRadius: '50%' }} />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 83, background: '#FFFFFF', borderTop: '1.5px solid #E2E8F0' }} />
          </div>
        </div>

        {/* WF-08: Export Reports */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          <span style={{ font: '600 12px/16px Inter,sans-serif', color: '#94A3B8' }}>WF-08: EXPORT REPORTS</span>
          <div style={{ width: 390, height: 844, background: '#F1F5F9', border: '2px solid #CBD5E1', borderRadius: 40, overflow: 'hidden', position: 'relative' }}>
            <StatusBar />
            <div style={{ height: 56, background: '#FFFFFF', borderBottom: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', padding: '0 24px' }}>
              <div style={{ width: 120, height: 18, background: '#CBD5E1' }} />
            </div>

            <div style={{ margin: '16px 24px 0', height: 52, background: '#FFFFFF', border: '1.5px solid #E2E8F0', borderRadius: 12, display: 'flex', alignItems: 'center', padding: '0 16px' }}>
              <div style={{ width: 100, height: 12, background: '#E2E8F0' }} />
            </div>

            <div style={{ margin: '16px 24px 0', display: 'flex', gap: 12 }}>
              <div style={{ flex: 1, height: 80, background: '#FFFFFF', border: '1.5px solid #E2E8F0', borderRadius: 16 }} />
              <div style={{ flex: 1, height: 80, background: '#FFFFFF', border: '1.5px solid #E2E8F0', borderRadius: 16 }} />
            </div>

            <div style={{ margin: '16px 24px 0', height: 240, background: '#FFFFFF', border: '1.5px solid #E2E8F0', borderRadius: 16, padding: 16 }}>
              <div style={{ width: 100, height: 12, background: '#CBD5E1' }} />
              <div style={{ width: '100%', height: 160, background: '#F1F5F9', marginTop: 12 }} />
            </div>

            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 24, background: '#F1F5F9' }}>
              <div style={{ width: '100%', height: 52, background: '#CBD5E1', borderRadius: 12 }} />
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
