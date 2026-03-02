'use client'

import { useState, useEffect } from 'react'

export default function Dashboard() {
  const [agents, setAgents] = useState<any[]>([])
  const [selectedAgent, setSelectedAgent] = useState('')
  const [messages, setMessages] = useState<any[]>([
    { role: 'assistant', content: '⚡ Welcome to Quantal Bot! Select a device to begin.' }
  ])
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchAgents()
    const interval = setInterval(fetchAgents, 10000)
    return () => clearInterval(interval)
  }, [])

  const fetchAgents = async () => {
    try {
      const res = await fetch('/api/agents')
      const data = await res.json()
      setAgents(data)
    } catch {}
  }

  const sendCommand = async () => {
    if (!prompt || !selectedAgent || loading) return

    setLoading(true)
    setMessages(m => [...m, { role: 'user', content: prompt }])

    try {
      const res = await fetch(`/api/agents/${selectedAgent}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tool: 'terminal.run', args: { command: prompt } })
      })

      const data = await res.json()
      setMessages(m => [...m, { 
        role: 'assistant', 
        content: `Command sent: ${prompt}\n\nCommand ID: ${data.commandId}` 
      }])
    } catch (err: any) {
      setMessages(m => [...m, { role: 'assistant', content: `Error: ${err.message}` }])
    }

    setPrompt('')
    setLoading(false)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a', color: '#fff', fontFamily: 'system-ui' }}>
      {/* Header */}
      <header style={{ padding: '20px 30px', borderBottom: '1px solid #111', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: '700' }}>
          ⚡ Quantal <span style={{ color: '#00d4ff' }}>Bot</span>
        </h1>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <span style={{ color: '#00ff88', fontSize: '0.85rem' }}>● Online</span>
          <a href="/" style={{ color: '#666', textDecoration: 'none' }}>Home</a>
        </div>
      </header>

      <div style={{ display: 'flex', height: 'calc(100vh - 73px)' }}>
        {/* Sidebar */}
        <aside style={{ width: '280px', background: '#0f0f0f', padding: '20px', borderRight: '1px solid #111' }}>
          <h3 style={{ color: '#888', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '20px' }}>
            Connected Devices
          </h3>
          
          {agents.length === 0 && (
            <p style={{ color: '#555', fontSize: '0.9rem' }}>No devices connected</p>
          )}

          {agents.map(agent => (
            <div key={agent.id} onClick={() => setSelectedAgent(agent.id)}
              style={{
                padding: '16px', marginBottom: '10px', background: selectedAgent === agent.id ? '#111' : '#0a0a0a',
                borderRadius: '12px', border: selectedAgent === agent.id ? '1px solid #00d4ff' : '1px solid transparent',
                cursor: 'pointer'
              }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00ff88' }} />
                <span style={{ fontWeight: '500' }}>{agent.name}</span>
              </div>
              <p style={{ fontSize: '0.75rem', color: '#555', marginTop: '5px' }}>v{agent.version || '1.0'} • {agent.capabilities?.length || 0} tools</p>
            </div>
          ))}
        </aside>

        {/* Main */}
        <main style={{ flex: 1, padding: '30px', display: 'flex', flexDirection: 'column' }}>
          {!selectedAgent ? (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555' }}>
              Select a device to control
            </div>
          ) : (
            <>
              <div style={{ flex: 1, overflow: 'auto', marginBottom: '20px' }}>
                {messages.map((msg, i) => (
                  <div key={i} style={{ marginBottom: '15px' }}>
                    <div style={{
                      background: msg.role === 'user' ? '#00d4ff' : '#111',
                      color: msg.role === 'user' ? '#000' : '#fff',
                      padding: '14px 18px', borderRadius: msg.role === 'user' ? '18px 18px 4px 18px' : '18px',
                      maxWidth: '80%', whiteSpace: 'pre-wrap'
                    }}>
                      {msg.content}
                    </div>
                  </div>
                ))}
                {loading && <div style={{ color: '#00d4ff' }}>⚡ Processing...</div>}
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <input value={prompt} onChange={e => setPrompt(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && !loading && sendCommand()}
                  placeholder="Enter command..."
                  disabled={loading}
                  style={{ flex: 1, padding: '16px', background: '#111', border: '1px solid #222', borderRadius: '12px', color: '#fff', fontSize: '1rem', outline: 'none' }}
                />
                <button onClick={sendCommand} disabled={loading || !prompt}
                  style={{ padding: '16px 30px', background: '#00d4ff', border: 'none', borderRadius: '12px', color: '#000', fontWeight: '600', cursor: 'pointer' }}>
                  {loading ? '...' : '→'}
                </button>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  )
}
