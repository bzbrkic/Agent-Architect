import React, { useEffect, useState } from 'react'
import ThemeToggle from './components/ThemeToggle'

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

const EXAMPLES = {
  '': '',
  'example1': `Customer: A mid-size company wants an AI assistant that summarizes threads from Outlook and Teams, surfaces action items, and can call an external CRM API to create leads.

Constraints:
- Uses M365 data
- Requires external tools/APIs
- Requires governance

Desired output: Recommendation and prompt template for integrating with Copilot Studio or M365 Agents Toolkit.`,
  'example2': `Customer Needs:
The customer wants an AI assistant to help employees quickly answer common HR questions, such as benefits eligibility, leave policies, and onboarding steps. The assistant should summarize information from existing HR policy documents and provide consistent, easy-to-understand responses.

Constraints:
- All data lives in SharePoint and internal document repositories
- No external systems or APIs need to be called
- Responses must respect internal access controls
- The solution should be easy for non-developers to maintain

Scenario Description:
Employees frequently contact HR with repetitive questions that are already documented in internal policies. The customer wants a conversational experience where users can ask natural-language questions and receive concise, accurate answers grounded in official HR documentation.`
}

function Flag({label, checked, onChange}){
  return (
    <label className="flag">
      <input type="checkbox" checked={checked} onChange={e=>onChange(e.target.checked)} />
      <span>{label}</span>
    </label>
  )
}

function Loader(){
  return <div className="loader" aria-hidden="true">Analyzing…</div>
}

function Logo(){
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="logo">
      <rect x="3" y="3" width="8" height="8" stroke="currentColor" strokeWidth="1.5" rx="1"/>
      <rect x="13" y="3" width="8" height="8" stroke="currentColor" strokeWidth="1.5" rx="1"/>
      <rect x="3" y="13" width="8" height="8" stroke="currentColor" strokeWidth="1.5" rx="1"/>
      <rect x="13" y="13" width="8" height="8" stroke="currentColor" strokeWidth="1.5" rx="1"/>
      <line x1="7" y1="7" x2="17" y2="17" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
      <line x1="17" y1="7" x2="7" y2="17" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
    </svg>
  )
}

function HelpIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="help-icon">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
      <text x="12" y="16" textAnchor="middle" fontSize="14" fill="currentColor" fontWeight="600">?</text>
    </svg>
  )
}

function HelpModal({isOpen, onClose}) {
  if (!isOpen) return null
  return (
    <>
      <div className="modal-overlay" onClick={onClose} />
      <div className="modal">
        <div className="modal-header">
          <h2>Customer Scenario & Flags</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close help">×</button>
        </div>
        <div className="modal-content">
          <div className="help-section">
            <h3>Customer Scenario</h3>
            <p>Provide a detailed description of the customer's situation including:</p>
            <ul>
              <li>Business needs and objectives</li>
              <li>Technical constraints and requirements</li>
              <li>Current environment and infrastructure</li>
              <li>Integration points and dependencies</li>
              <li>Scale and performance requirements</li>
            </ul>
          </div>
          <div className="help-section">
            <h3>Analysis Flags</h3>
            <ul>
              <li><strong>Uses M365 data</strong> - Enable if the solution needs to work with Microsoft 365 data sources</li>
              <li><strong>Requires external tools/APIs</strong> - Enable if third-party integrations are needed</li>
              <li><strong>Requires governance</strong> - Enable if compliance, security, or data governance is critical</li>
              <li><strong>Requires custom UI/dashboards</strong> - Enable if custom user interfaces are needed</li>
              <li><strong>Requires multi-step orchestration</strong> - Enable if complex workflows or step-by-step processes are involved</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}

export default function App(){
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [showHelp, setShowHelp] = useState(false)
  const [selectedExample, setSelectedExample] = useState('')
  const [flags, setFlags] = useState({usesM365:true, externalTools:false, governance:false, customUI:false, orchestration:false})

  useEffect(()=>{
    const theme = localStorage.getItem('aa:theme') || 'light'
    document.documentElement.setAttribute('data-theme', theme)
  },[])

  async function analyze(){
    if(!text.trim()) return
    setLoading(true)
    setResult(null)
    try{
      const res = await fetch(`${API_BASE}/api/recommendation`,{
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({
          scenarioText: text,
          usesM365Data: flags.usesM365,
          requiresExternalTools: flags.externalTools,
          requiresGovernance: flags.governance,
          requiresCustomUI: flags.customUI,
          requiresOrchestration: flags.orchestration,
        })
      })
      const json = await res.json()
      setResult(json)
    }catch(err){
      setResult({error: String(err)})
    }finally{setLoading(false)}
  }

  function copyPrompt(){
    const prompt = result?.starterPrompt ?? result?.StarterPrompt ?? ''
    if(!prompt) return
    navigator.clipboard?.writeText(prompt).then(() => {
      // Optional: Show feedback
      console.log('Prompt copied to clipboard')
    })
  }

  function loadExample(exampleKey) {
    setSelectedExample(exampleKey)
    setText(EXAMPLES[exampleKey] || '')
    setResult(null)
  }

  return (
    <div className="app modern">
      <header className="bar">
        <div className="brand-container">
          <Logo />
          <div className="brand">Agent Architect</div>
        </div>
        <div className="actions">
         Mode <ThemeToggle />
        </div>
      </header>

      <main className="grid">
        <section className="card left">
          <div className="section-header">
            <h3>Customer Scenario</h3>
            <div className="header-actions">
              <select 
                className="example-select" 
                value={selectedExample} 
                onChange={(e) => loadExample(e.target.value)}
                aria-label="Load example scenario"
              >
                <option value="">Load example…</option>
                <option value="example1">Example 1: Sales Assistant</option>
                <option value="example2">Example 2: HR Assistant</option>
              </select>
              <button className="help-button" onClick={() => setShowHelp(true)} aria-label="Help information" title="Help">
                <HelpIcon />
              </button>
            </div>
          </div>
          <textarea 
            value={text} 
            onChange={e=>setText(e.target.value)} 
            placeholder="Describe the customer's needs, constraints, and environment"
            aria-label="Customer scenario text"
          />

          <div className="flags" role="group" aria-labelledby="flags-label">
            <div id="flags-label" style={{fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px', fontWeight: '500'}}>Analysis flags</div>
            <Flag label="Uses M365 data" checked={flags.usesM365} onChange={v=>setFlags(f=>({...f,usesM365:v}))} />
            <Flag label="Requires external tools/APIs" checked={flags.externalTools} onChange={v=>setFlags(f=>({...f,externalTools:v}))} />
            <Flag label="Requires governance" checked={flags.governance} onChange={v=>setFlags(f=>({...f,governance:v}))} />
            <Flag label="Requires custom UI/dashboards" checked={flags.customUI} onChange={v=>setFlags(f=>({...f,customUI:v}))} />
            <Flag label="Requires multi-step orchestration" checked={flags.orchestration} onChange={v=>setFlags(f=>({...f,orchestration:v}))} />
          </div>

          <div className="controls">
            <button className="primary" onClick={analyze} disabled={loading} aria-busy={loading}>
              {loading? <Loader/> : 'Analyze'}
            </button>
            <button onClick={()=>{setText(''); setResult(null)}} className="ghost">Clear</button>
          </div>
        </section>

        <section className="card right">
          <h3>Recommendation</h3>
          {loading && <p className="muted">Running heuristics…</p>}
          {!result && !loading && <p className="muted">Fill the scenario and click Analyze to get a recommendation.</p>}

          {result && (
            <div className="result">
              {result.error && <div className="error" role="alert">Error: {result.error}</div>}
              <div className="row"><strong>Build vs Buy:</strong> <span>{result.buildOrBuy ?? result.BuildOrBuy ?? '—'}</span></div>
              <div className="row"><strong>Recommended lane:</strong> <span>{result.recommendedLane ?? result.RecommendedLane ?? '—'}</span></div>
              <div className="row"><strong>MCP recommended:</strong> <span>{(result.mcpRecommended ?? result.MCPRecommended ?? result.mCPRecommended) ? 'Yes' : 'No'}</span></div>

              <div className="section">
                <h4>Rationale</h4>
                <ul>{(result.rationale ?? result.Rationale ?? []).map((r,i)=><li key={i}>{r}</li>)}</ul>
              </div>

              <div className="section">
                <h4>Decision trace</h4>
                <div className="table-container">
                  <table className="gh-table">
                    <thead>
                      <tr>
                        <th>Signal</th>
                        <th>Weight</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(result.decisionTrace ?? result.DecisionTrace ?? []).map((d,i)=>(
                        <tr key={i}>
                          <td>{d.name ?? d.Name ?? d.Item1}</td>
                          <td>{d.weight ?? d.Weight ?? d.Item2}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="section">
                <h4>Architecture (outline)</h4>
                <ul>{(result.architecture ?? result.Architecture ?? []).map((a,i)=><li key={i}>{a}</li>)}</ul>
              </div>

              <div className="section">
                <h4>Starter prompt</h4>
                <pre className="prompt">{result.starterPrompt ?? result.StarterPrompt ?? ''}</pre>
                <div className="prompt-actions">
                  <button onClick={copyPrompt} title="Copy prompt to clipboard">Copy prompt</button>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>

      <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} />
    </div>
  )
}
