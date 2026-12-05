import { useState, useEffect } from 'react'
import './App.css'

function App() {
const [ip, setIp] = useState<string>('')
const [status, setStatus] = useState<string>('offline')
const [message, setMessage] = useState<string>('')
const [latency, setLatency] = useState<number>(0)
const [cycle, setCycle] = useState<number>(0)
const [logs, setLogs] = useState<string[]>([])

useEffect(() => {
  if (status === 'online') {
    const timer = setInterval(() => {
      setCycle(prev => prev + 1)
    }, 1000)

    return () => clearInterval(timer)
  }
}, [status])

function isValidIP(address: string) {
  const parts = address.split('.')

  return parts.length === 4 &&
    parts.every(part =>
      /^\d{1,3}$/.test(part) &&
      Number(part) >= 0 &&
      Number(part) <= 255
    )
}
function addLog(text: string) {
  const time = new Date().toLocaleTimeString()
  setLogs(prev => [`${time} - ${text}`, ...prev])
}

function connect() {
  const address = ip.trim()

  if (address === '') {
    setStatus('offline')
    setMessage('Lütfen IP adresi giriniz.')
    setLatency(0)
  } else if (!isValidIP(address)) {
    setStatus('offline')
    setMessage('Geçersiz IP adresi.')
    setLatency(0)
  } else if (address === '192.168.1.166') {
    setStatus('online')
    setMessage('Bağlantı başarılı!')
    setLatency(Math.floor(Math.random() * 30) + 10)
    addLog(`${address} - Bağlantı başarılı`)
  } else {
    setStatus('offline')
    setMessage(`Bağlantı başarısız: ${address} yanıt vermiyor.`)
    setLatency(0)
    addLog(`${address} - Bağlantı başarısız`)
  }
}

function disconnect() {
  setStatus('offline')
  setMessage('Bağlantı kesildi.')
  setLatency(0)
  addLog('Bağlantı kesildi')
}

return (
  <div className="container">
    <h1>PLC Connect</h1>
    <p className="subtitle">
      Industrial Monitoring System
    </p>

    <div className="connection-panel">
      <h2>Cihaz Bağlantısı</h2>

      <label htmlFor="ip">PLC IPv4 Adresi</label>
      <input
        id="ip"
        type="text"
        placeholder="192.168.1.166"
        value={ip}
        onChange={(e) => setIp(e.target.value)}
      />

      <div className="buttons">
        <button onClick={connect}>
          Bağlan
        </button>

        <button
          className="disconnect"
          onClick={disconnect}
          disabled={status !== 'online'}
        >
          Bağlantıyı Kes
        </button>
      </div>

      <p className={status}>
        ● {status === 'online' ? 'Çevrimiçi' : 'Çevrimdışı'}
      </p>

      <p>{message}</p>
    </div>

    <div className="metrics">
      <div className="metric-card">
        <span>Simüle Edilen Gecikme</span>
        <h2>{latency} ms</h2>
      </div>

      <div className="metric-card">
        <span>Döngü Sayacı</span>
        <h2>{cycle}</h2>
      </div>
    </div>

    <div className="history">
      <h2>Bağlantı Geçmişi</h2>

      {logs.length === 0 && (
        <p>Henüz bağlantı kaydı bulunmuyor.</p>
      )}

      <ul>
        {logs.map((log, index) => (
          <li key={index}>{log}</li>
        ))}
      </ul>
    </div>

    <footer>
      PLC Connect | Simulation Mode
    </footer>
  </div>
)
}

export default App