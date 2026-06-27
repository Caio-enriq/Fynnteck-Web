import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Calendar, ChevronRight, Download, Check } from 'lucide-react'
import MobileShell from '../../layouts/MobileShell'
import StatusBar from '../../components/StatusBar'
import { useApp } from '../../context/AppContext'
import '../../components/components.css'

export default function ExportReportsPage() {
  const [format, setFormat] = useState<'pdf'|'csv'>('pdf')
  const [incCharts, setIncCharts] = useState(true)
  const [incBreak, setIncBreak] = useState(true)
  const [incMethod, setIncMethod] = useState(false)
  const [exported, setExported] = useState(false)
  const navigate = useNavigate()
  const { transactions } = useApp()

  const totalSum = transactions.reduce((sum, t) => sum + Math.abs(t.amount), 0)

  const handleExport = () => {
    // Build CSV content
    const headers = ['Data', 'Descrição', 'Categoria', 'Valor', ...(incMethod ? ['Método'] : [])]
    const rows = transactions.map(t => [
      t.date,
      `"${t.description}"`,
      t.category,
      `R$ ${Math.abs(t.amount).toFixed(2).replace('.', ',')}`,
      ...(incMethod ? [t.method] : [])
    ])

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `fintrack-junho-2025.csv`
    a.click()
    URL.revokeObjectURL(url)

    setExported(true)
    setTimeout(() => setExported(false), 2500)
  }

  return (
    <MobileShell label="HF-09 · Export Reports">
      <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'#F8FAFC', overflowY:'auto', paddingBottom:90 }}>
        <StatusBar />
        <div style={{ height:56, background:'white', borderBottom:'1px solid #E2E8F0', display:'flex', alignItems:'center', padding:'0 24px', gap:16, flexShrink:0 }}>
          <button onClick={() => navigate('/mobile/settings')} style={{ background:'none', border:'none', cursor:'pointer', display:'flex' }}>
            <ChevronLeft size={24} color="#0F172A" />
          </button>
          <span style={{ font:'600 17px/24px Inter,sans-serif', color:'#0F172A' }}>Exportar Relatório</span>
        </div>

        {/* Period */}
        <div style={{ margin:'16px 24px 0', height:56, background:'white', border:'1px solid #E2E8F0', borderRadius:12, display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 16px', cursor:'pointer' }}>
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <Calendar size={20} color="#94A3B8" />
            <span style={{ font:'500 15px/20px Inter,sans-serif', color:'#0F172A' }}>Junho 2025</span>
          </div>
          <ChevronRight size={16} color="#CBD5E1" />
        </div>

        {/* Format */}
        <div style={{ margin:'16px 24px 0' }}>
          <div style={{ font:'600 14px/20px Inter,sans-serif', color:'#0F172A', marginBottom:12 }}>Formato do arquivo</div>
          <div style={{ display:'flex', gap:12 }}>
            {[{id:'pdf',label:'PDF',sub:'Pronto para impressão',color:'#EF4444'},{id:'csv',label:'CSV/Excel',sub:'Planilha editável',color:'#10B981'}].map((f) => (
              <div key={f.id} onClick={() => setFormat(f.id as any)}
                style={{ flex:1, background:'white', borderRadius:16, padding:16, border: format===f.id ? '2px solid #2563EB' : '1px solid #E2E8F0', cursor:'pointer', boxShadow:'0 1px 3px rgba(0,0,0,0.08)', position:'relative' }}>
                <div style={{ width:32, height:32, background: f.color==='#EF4444'?'#FEF2F2':'#DCFCE7', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:8 }}>
                  <span style={{ font:'700 10px/16px Inter,sans-serif', color:f.color }}>{f.id.toUpperCase()}</span>
                </div>
                <div style={{ font:'700 16px/22px Inter,sans-serif', color:'#0F172A' }}>{f.label}</div>
                <div style={{ font:'400 11px/16px Inter,sans-serif', color:'#64748B', marginTop:2 }}>{f.sub}</div>
                {format===f.id && (
                  <div style={{ position:'absolute', bottom:12, right:12, width:18, height:18, borderRadius:'50%', background:'#2563EB', display:'flex', alignItems:'center', justifyContent:'center' }}>
                    <Check size={10} color="white" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Preview */}
        <div style={{ margin:'16px 24px 0', background:'white', borderRadius:16, padding:16, boxShadow:'0 1px 3px rgba(0,0,0,0.08)' }}>
          <div style={{ font:'600 14px/20px Inter,sans-serif', color:'#0F172A', marginBottom:12 }}>Prévia do relatório</div>
          <div style={{ borderRadius:8, overflow:'hidden', border:'1px solid #E2E8F0' }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 2fr 1fr', background:'#F8FAFC', padding:'8px 12px' }}>
              {['Data','Descrição','Valor'].map(h => (
                <span key={h} style={{ font:'600 11px/16px Inter,sans-serif', color:'#64748B' }}>{h}</span>
              ))}
            </div>
            {transactions.slice(0, 4).map((t) => (
              <div key={t.id} style={{ display:'grid', gridTemplateColumns:'1fr 2fr 1fr', padding:'8px 12px', borderTop:'1px solid #F1F5F9' }}>
                <span style={{ font:'400 12px/16px Inter,sans-serif', color:'#0F172A' }}>{t.date}</span>
                <span style={{ font:'400 12px/16px Inter,sans-serif', color:'#0F172A', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{t.description}</span>
                <span style={{ font:'400 12px/16px Inter,sans-serif', color:'#EF4444' }}>R$ {Math.abs(t.amount).toFixed(2).replace('.',',')}</span>
              </div>
            ))}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 2fr 1fr', padding:'8px 12px', borderTop:'1px solid #E2E8F0', background:'#F8FAFC' }}>
              <span></span><span style={{ font:'600 13px/20px Inter,sans-serif', color:'#0F172A' }}>Total ({transactions.length} itens)</span>
              <span style={{ font:'700 13px/20px Inter,sans-serif', color:'#0F172A' }}>R$ {totalSum.toLocaleString('pt-BR',{minimumFractionDigits:2})}</span>
            </div>
          </div>
        </div>

        {/* Checkboxes */}
        <div style={{ margin:'16px 24px 0', display:'flex', flexDirection:'column', gap:12 }}>
          {[{label:'Incluir gráficos',state:incCharts,set:setIncCharts},{label:'Breakdown por categoria',state:incBreak,set:setIncBreak},{label:'Incluir formas de pagamento',state:incMethod,set:setIncMethod}].map((c,i) => (
            <div key={i} style={{ display:'flex', alignItems:'center', gap:12, cursor:'pointer' }} onClick={() => c.set(!c.state)}>
              <div style={{ width:20, height:20, borderRadius:5, border: c.state?'none':'1.5px solid #CBD5E1', background: c.state?'#2563EB':'white', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                {c.state && <Check size={12} color="white" />}
              </div>
              <span style={{ font:'500 14px/20px Inter,sans-serif', color:'#0F172A' }}>{c.label}</span>
            </div>
          ))}
        </div>

        {/* Export button */}
        <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:'16px 24px', background:'#F8FAFC', borderTop:'1px solid #E2E8F0' }}>
          <button onClick={handleExport}
            style={{ width:'100%', height:56, borderRadius:14, border:'none', background: exported ? '#10B981' : '#2563EB', color:'white', font:'600 16px/24px Inter,sans-serif', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:10, transition:'background 0.3s' }}>
            {exported ? <><Check size={20} /> Exportado!</> : <><Download size={20} /> Exportar {format === 'pdf' ? 'PDF' : 'CSV'}</>}
          </button>
        </div>
      </div>
    </MobileShell>
  )
}
