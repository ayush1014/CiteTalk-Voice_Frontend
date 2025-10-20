import { useState } from 'react'
import SimliAvatar from './components/SimliAvatar'
import './App.css'

function App() {
  const [showAvatar, setShowAvatar] = useState(false)

  const handleTalkToMe = () => {
    setShowAvatar(true)
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      padding: '20px',
    }}>
      {!showAvatar ? (
        <div style={{
          textAlign: 'center',
          background: 'white',
          borderRadius: '24px',
          padding: '60px 80px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)',
          maxWidth: '600px',
          width: '100%',
        }}>
          <div style={{
            width: '120px',
            height: '120px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '50%',
            margin: '0 auto 30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '60px',
            boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)',
          }}>
            🤖
          </div>
          
          <h1 style={{
            fontSize: '36px',
            fontWeight: '700',
            color: '#1a1a1a',
            marginBottom: '16px',
            letterSpacing: '-0.5px',
          }}>
            AI Avatar Assistant
          </h1>
          
          <p style={{
            fontSize: '18px',
            color: '#666',
            marginBottom: '40px',
            lineHeight: '1.6',
          }}>
            Experience real-time conversations with our intelligent AI avatar.
            <br />
            Powered by Simli, LiveKit, and OpenAI.
          </p>
          
          <button
            onClick={handleTalkToMe}
            style={{
              padding: '18px 48px',
              fontSize: '18px',
              fontWeight: '600',
              color: 'white',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)'
              e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.5)'
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)'
              e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)'
            }}
          >
            � Talk to Me
          </button>
          
          <div style={{
            marginTop: '40px',
            display: 'flex',
            gap: '30px',
            justifyContent: 'center',
            fontSize: '14px',
            color: '#999',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '20px' }}>🎥</span>
              <span>Real-time Video</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '20px' }}>💬</span>
              <span>Natural Speech</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '20px' }}>⚡</span>
              <span>Instant Response</span>
            </div>
          </div>
        </div>
      ) : (
        <div style={{
          width: '100%',
          maxWidth: '1200px',
          height: '85vh',
          background: 'white',
          borderRadius: '24px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '20px 30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            <h2 style={{
              color: 'white',
              fontSize: '24px',
              fontWeight: '600',
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}>
              <span>🤖</span>
              <span>AI Avatar</span>
            </h2>
            
            <button
              onClick={() => setShowAvatar(false)}
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                border: 'none',
                color: 'white',
                padding: '10px 20px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '500',
                transition: 'background 0.2s',
              }}
              onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.3)'}
              onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
            >
              ← Back
            </button>
          </div>
          
          <div style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#fafbfc',
          }}>
            <SimliAvatar />
          </div>
          
          <div style={{
            padding: '20px 30px',
            background: 'white',
            borderTop: '1px solid #e1e8ed',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '20px',
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: '#10b981',
              fontSize: '14px',
            }}>
              <span style={{ 
                width: '8px', 
                height: '8px', 
                background: '#10b981', 
                borderRadius: '50%',
                animation: 'pulse 2s infinite',
              }}></span>
              <span>Listening...</span>
            </div>
            <div style={{
              fontSize: '13px',
              color: '#999',
            }}>
              💡 Speak naturally - I'm here to help!
            </div>
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
    </div>
  )
}

export default App
