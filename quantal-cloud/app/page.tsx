import Link from 'next/link'

export default function Home() {
  return (
    <main style={{ minHeight: '100vh', background: '#0a0a0a', color: '#fff', fontFamily: 'system-ui' }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '40px 20px', background: 'radial-gradient(ellipse at top, #1a1a3e 0%, #0a0a0a 70%)' }}>
        <h1 style={{ fontSize: 'clamp(3rem, 10vw, 6rem)', fontWeight: '800', marginBottom: '20px' }}>
          ⚡ Quantal <span style={{ color: '#00d4ff' }}>Bot</span>
        </h1>
        
        <p style={{ fontSize: '1.4rem', color: '#888', marginBottom: '50px', maxWidth: '500px' }}>
          The most advanced AI agent. Super secure. Incredibly powerful.
        </p>

        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link href="/dashboard" style={{ padding: '18px 40px', background: '#00d4ff', color: '#000', borderRadius: '14px', fontWeight: '600', textDecoration: 'none', fontSize: '1.1rem' }}>
            Try Now →
          </Link>
          <a href="https://github.com/conceptlucid/quantal-bot" style={{ padding: '18px 40px', background: 'transparent', border: '1px solid #333', color: '#fff', borderRadius: '14px', textDecoration: 'none', fontSize: '1.1rem' }}>
            GitHub →
          </a>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '80px 20px', maxWidth: '1000px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '40px', textAlign: 'center' }}>Why Quantal Bot?</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
          {[
            { icon: '🛡️', title: 'Super Secure', desc: 'Military-grade security with injection detection, path blocking, and command validation' },
            { icon: '🤖', title: 'Advanced AI', desc: 'Multi-model support: GPT-4, Claude, Gemini, Llama, and 200+ models via OpenRouter' },
            { icon: '💻', title: 'Full Control', desc: 'Screen, mouse, keyboard, terminal, files, system — complete computer control' },
            { icon: '⚡', title: 'Real-time', desc: 'WebSocket connections for instant responses and live monitoring' },
            { icon: '🔒', title: 'Privacy First', desc: 'Your data stays on your machines. We never store your information.' },
            { icon: '🌐', title: 'Any Channel', desc: 'Use via web, Discord, Telegram, Slack — or all of them' }
          ].map((f, i) => (
            <div key={i} style={{ background: '#111', padding: '30px', borderRadius: '20px', border: '1px solid #222' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '15px' }}>{f.icon}</div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '10px' }}>{f.title}</h3>
              <p style={{ color: '#888', fontSize: '0.95rem' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '60px 40px', textAlign: 'center', color: '#444', borderTop: '1px solid #111' }}>
        <p style={{ marginBottom: '20px' }}>© 2026 Quantal Bot. Built by <a href="https://conceptlucid.com" style={{ color: '#00d4ff' }}>ConceptLucid</a></p>
        <div style={{ display: 'flex', gap: '30px', justifyContent: 'center' }}>
          <a href="https://github.com/conceptlucid/quantal-bot" style={{ color: '#666', textDecoration: 'none' }}>GitHub</a>
          <a href="https://myhyperbot.com" style={{ color: '#666', textDecoration: 'none' }}>HyperBot</a>
        </div>
      </footer>
    </main>
  )
}
