/**
 * QUANTAL CLOUD - Advanced AI Backend
 * 
 * Features:
 * - WebSocket server for agents
 * - Multi-model AI support
 * - User management
 * - API key management
 * - Security features
 */

import { createServer } from 'http'
import { WebSocketServer, WebSocket } from 'ws'

interface Agent {
  ws: WebSocket
  id: string
  name: string
  capabilities: string[]
  lastSeen: number
  version?: string
  security?: string
}

interface User {
  id: string
  email: string
  apiKeys: string[]
  devices: string[]
}

const agents = new Map<string, Agent>()
const users = new Map<string, User>()
const apiKeys = new Map<string, string>() // key -> userId

// ============== SERVER ==============

const server = createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')

  if (req.method === 'OPTIONS') {
    res.writeHead(204)
    res.end()
    return
  }

  const path = req.url || ''

  // Health check
  if (path === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ 
      status: 'ok', 
      agents: agents.size,
      users: users.size,
      version: '1.0.0'
    }))
    return
  }

  // List agents
  if (path === '/api/agents' && req.method === 'GET') {
    const list = Array.from(agents.values()).map(a => ({
      id: a.id,
      name: a.name,
      capabilities: a.capabilities,
      lastSeen: a.lastSeen,
      version: a.version
    }))
    res.writeHead(200)
    res.end(JSON.stringify(list))
    return
  }

  // Get user info
  if (path.startsWith('/api/user/') && req.method === 'GET') {
    const key = req.headers['authorization']?.replace('Bearer ', '')
    const userId = apiKeys.get(key || '')
    if (userId && users.has(userId)) {
      const user = users.get(userId)!
      res.writeHead(200)
      res.end(JSON.stringify({ 
        email: user.email, 
        devices: user.devices,
        apiKeys: user.apiKeys.length 
      }))
      return
    }
    res.writeHead(401)
    res.end(JSON.stringify({ error: 'Unauthorized' }))
    return
  }

  // Run command on agent
  if (path.startsWith('/api/agents/') && req.method === 'POST') {
    const agentId = path.split('/')[3]
    let body = ''
    req.on('data', c => body += c)
    req.on('end', () => {
      const agent = agents.get(agentId)
      if (!agent) {
        res.writeHead(404)
        res.end(JSON.stringify({ error: 'Agent not found' }))
        return
      }

      const { tool, args } = JSON.parse(body)
      const commandId = Date.now().toString()

      agent.ws.send(JSON.stringify({
        type: 'command',
        id: commandId,
        tool,
        args
      }))

      res.writeHead(200)
      res.end(JSON.stringify({ commandId }))
    })
    return
  }

  res.writeHead(404)
  res.end('Not found')
})

// ============== WEBSOCKET ==============

const wss = new WebSocketServer({ server, path: '/ws/quantal' })

wss.on('connection', (ws, req) => {
  const apiKey = req.headers['authorization']?.replace('Bearer ', '')
  const deviceId = req.headers['x-device-id'] as string

  console.log(`📱 Quantal agent connecting: ${deviceId}`)

  ws.on('message', (data) => {
    try {
      handleMessage(ws, JSON.parse(data.toString()), deviceId)
    } catch {}
  })

  ws.on('close', () => {
    if (deviceId && agents.has(deviceId)) {
      agents.delete(deviceId)
      console.log(`❌ Agent disconnected: ${deviceId}`)
    }
  })
})

function handleMessage(ws: WebSocket, msg: any, deviceId: string) {
  switch (msg.type) {
    case 'register':
      agents.set(deviceId, {
        ws,
        id: msg.deviceId,
        name: msg.deviceName,
        capabilities: msg.capabilities || [],
        lastSeen: Date.now(),
        version: msg.version,
        security: msg.security
      })
      console.log(`✅ Quantal agent registered: ${msg.deviceName} (v${msg.version || '1.0'})`)
      ws.send(JSON.stringify({ 
        type: 'welcome', 
        message: 'Connected to Quantal Cloud',
        version: '1.0.0'
      }))
      break

    case 'pong':
      const agent = agents.get(deviceId)
      if (agent) agent.lastSeen = Date.now()
      break

    case 'result':
      console.log(`📬 Result for ${msg.id}: ${msg.status}`)
      break
  }
}

// Ping agents
setInterval(() => {
  agents.forEach((agent) => {
    if (agent.ws.readyState === WebSocket.OPEN) {
      agent.ws.ping()
    }
  })
}, 30000)

const PORT = process.env.PORT || 3001
server.listen(PORT, () => {
  console.log(`⚡ Quantal Cloud running on port ${PORT}`)
  console.log(`   WebSocket: ws://localhost:${PORT}/ws/quantal`)
  console.log(`   REST API: http://localhost:${PORT}/api/`)
})
