import { useState, useEffect } from 'react'
import SimliAvatar from './components/SimliAvatar'
import './App.css'
import { 
  VideoCameraIcon, 
  MicrophoneIcon, 
  PhoneIcon,
  BoltIcon,
  ChatBubbleBottomCenterTextIcon,
  VideoCameraSlashIcon,
  PhoneXMarkIcon,
  CpuChipIcon,
  SpeakerXMarkIcon
} from '@heroicons/react/24/solid'
import { MicrophoneIcon as MicrophoneIconOutline } from '@heroicons/react/24/outline'

function App() {
  const [inCall, setInCall] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOff, setIsVideoOff] = useState(false)
  const [callDuration, setCallDuration] = useState(0)
  const [showControls, setShowControls] = useState(true)

  // Call timer
  useEffect(() => {
    let interval
    if (inCall) {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1)
      }, 1000)
    } else {
      setCallDuration(0)
    }
    return () => clearInterval(interval)
  }, [inCall])

  // Auto-hide controls after 3 seconds of no interaction
  useEffect(() => {
    if (!inCall) return
    
    let timeout
    const resetTimeout = () => {
      setShowControls(true)
      clearTimeout(timeout)
      timeout = setTimeout(() => setShowControls(false), 3000)
    }
    
    resetTimeout()
    window.addEventListener('mousemove', resetTimeout)
    
    return () => {
      clearTimeout(timeout)
      window.removeEventListener('mousemove', resetTimeout)
    }
  }, [inCall])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleJoinCall = () => {
    setInCall(true)
  }

  const handleEndCall = () => {
    setInCall(false)
    setIsMuted(false)
    setIsVideoOff(false)
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
    // TODO: Implement actual microphone mute/unmute
    console.log(isMuted ? 'Unmuting microphone' : 'Muting microphone')
  }

  const toggleVideo = () => {
    setIsVideoOff(!isVideoOff)
    console.log(isVideoOff ? 'Turning video on' : 'Turning video off')
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0b0b0b',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    }}>
      {!inCall ? (
        // Pre-call screen
        <div style={{
          textAlign: 'center',
          maxWidth: '500px',
          padding: '60px 40px',
        }}>
          <div style={{
            width: '160px',
            height: '160px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '50%',
            margin: '0 auto 40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '80px',
            boxShadow: '0 20px 60px rgba(102, 126, 234, 0.4)',
            animation: 'pulse 2s ease-in-out infinite',
          }}>
            <CpuChipIcon className="w-20 h-20 text-white" />
          </div>
          
          <h1 style={{
            fontSize: '48px',
            fontWeight: '700',
            color: 'white',
            marginBottom: '20px',
            letterSpacing: '-1px',
          }}>
            CiteTalk
          </h1>
          
          <p style={{
            fontSize: '18px',
            color: '#b3b3b3',
            marginBottom: '50px',
            lineHeight: '1.6',
          }}>
            Ready to connect with your AI assistant?
            <br />
            Experience real-time conversations.
          </p>
          
          <button
            onClick={handleJoinCall}
            style={{
              padding: '20px 50px',
              fontSize: '18px',
              fontWeight: '600',
              color: 'white',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              borderRadius: '50px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-3px)'
              e.target.style.boxShadow = '0 12px 35px rgba(102, 126, 234, 0.6)'
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)'
              e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)'
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M23 7l-7 5 7 5V7z"/>
              <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
            </svg>
            Join Call
          </button>
          
          <div style={{
            marginTop: '60px',
            display: 'flex',
            gap: '30px',
            justifyContent: 'center',
            fontSize: '14px',
            color: '#666',
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <VideoCameraIcon className="w-6 h-6 text-gray-400" />
              <span>HD Video</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <MicrophoneIcon className="w-6 h-6 text-gray-400" />
              <span>Voice Chat</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <BoltIcon className="w-6 h-6 text-gray-400" />
              <span>Instant AI</span>
            </div>
          </div>
        </div>
      ) : (
        // In-call screen (Google Meet/Zoom style)
        <div style={{
          width: '100vw',
          height: '100vh',
          background: '#202124',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
        }}>
          {/* Top bar with call info */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            padding: '20px 30px',
            background: 'linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 100%)',
            zIndex: 10,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            opacity: showControls ? 1 : 0,
            transition: 'opacity 0.3s ease',
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
            }}>
              <div style={{
                width: '10px',
                height: '10px',
                background: '#34a853',
                borderRadius: '50%',
                boxShadow: '0 0 10px #34a853',
                animation: 'blink 2s ease-in-out infinite',
              }}></div>
              <span style={{
                color: 'white',
                fontSize: '16px',
                fontWeight: '500',
              }}>
                {formatTime(callDuration)}
              </span>
            </div>
            
            <div style={{
              background: 'rgba(0, 0, 0, 0.5)',
              padding: '8px 16px',
              borderRadius: '20px',
              color: 'white',
              fontSize: '14px',
              backdropFilter: 'blur(10px)',
            }}>
              AI Assistant Call
            </div>
            
            <div style={{ width: '80px' }}></div>
          </div>

          {/* Main video area */}
          <div style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            position: 'relative',
          }}>
            <div style={{
              width: '100%',
              maxWidth: '1400px',
              height: '100%',
              maxHeight: '800px',
              background: '#1a1a1a',
              borderRadius: '16px',
              overflow: 'hidden',
              position: 'relative',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
            }}>
              {/* AI Avatar Video */}
              <div style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#000',
              }}>
                <SimliAvatar />
              </div>

              {/* Name tag overlay */}
              <div style={{
                position: 'absolute',
                bottom: '20px',
                left: '20px',
                background: 'rgba(0, 0, 0, 0.75)',
                padding: '8px 16px',
                borderRadius: '8px',
                color: 'white',
                fontSize: '14px',
                fontWeight: '500',
                backdropFilter: 'blur(10px)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}>
                <CpuChipIcon className="w-4 h-4" />
                <span>AI Assistant</span>
                {!isMuted && (
                  <div style={{
                    width: '16px',
                    height: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <div style={{
                      width: '3px',
                      height: '12px',
                      background: '#34a853',
                      borderRadius: '2px',
                      animation: 'audioBar 0.5s ease-in-out infinite alternate',
                    }}></div>
                  </div>
                )}
              </div>

              {/* Connection status */}
              <div style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: 'rgba(52, 168, 83, 0.9)',
                padding: '6px 12px',
                borderRadius: '6px',
                color: 'white',
                fontSize: '12px',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  background: 'white',
                  borderRadius: '50%',
                }}></div>
                Connected
              </div>
            </div>
          </div>

          {/* Bottom control bar (Google Meet/Zoom style) */}
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '30px',
            background: 'linear-gradient(0deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 10,
            opacity: showControls ? 1 : 0,
            transition: 'opacity 0.3s ease',
          }}>
            <div style={{
              display: 'flex',
              gap: '20px',
              background: 'rgba(255, 255, 255, 0.1)',
              padding: '20px 30px',
              borderRadius: '50px',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
            }}>
              {/* Mute button */}
              <button
                onClick={toggleMute}
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  border: 'none',
                  background: isMuted ? '#ea4335' : 'rgba(255, 255, 255, 0.2)',
                  color: 'white',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s ease',
                  fontSize: '24px',
                }}
                onMouseEnter={(e) => {
                  if (!isMuted) {
                    e.target.style.background = 'rgba(255, 255, 255, 0.3)'
                  }
                  e.target.style.transform = 'scale(1.1)'
                }}
                onMouseLeave={(e) => {
                  if (!isMuted) {
                    e.target.style.background = 'rgba(255, 255, 255, 0.2)'
                  }
                  e.target.style.transform = 'scale(1)'
                }}
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? 
                  <SpeakerXMarkIcon className="w-8 h-8" /> : 
                  <MicrophoneIcon className="w-8 h-8" />
                }
              </button>

              {/* Video toggle button */}
              <button
                onClick={toggleVideo}
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  border: 'none',
                  background: isVideoOff ? '#ea4335' : 'rgba(255, 255, 255, 0.2)',
                  color: 'white',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s ease',
                  fontSize: '24px',
                }}
                onMouseEnter={(e) => {
                  if (!isVideoOff) {
                    e.target.style.background = 'rgba(255, 255, 255, 0.3)'
                  }
                  e.target.style.transform = 'scale(1.1)'
                }}
                onMouseLeave={(e) => {
                  if (!isVideoOff) {
                    e.target.style.background = 'rgba(255, 255, 255, 0.2)'
                  }
                  e.target.style.transform = 'scale(1)'
                }}
                title={isVideoOff ? 'Turn on camera' : 'Turn off camera'}
              >
                {isVideoOff ? 
                  <VideoCameraSlashIcon className="w-8 h-8" /> : 
                  <VideoCameraIcon className="w-8 h-8" />
                }
              </button>

              {/* End call button */}
              <button
                onClick={handleEndCall}
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  border: 'none',
                  background: '#ea4335',
                  color: 'white',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s ease',
                  fontSize: '25px',
                  fontWeight: 'bold',
                  boxShadow: '0 4px 12px rgba(234, 67, 53, 0.4)',
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#d33828'
                  e.target.style.transform = 'scale(1.1)'
                  e.target.style.boxShadow = '0 6px 16px rgba(234, 67, 53, 0.6)'
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = '#ea4335'
                  e.target.style.transform = 'scale(1)'
                  e.target.style.boxShadow = '0 4px 12px rgba(234, 67, 53, 0.4)'
                }}
                title="End call"
              >
                <PhoneXMarkIcon className="w-24 h-24" />
              </button>
            </div>
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 20px 60px rgba(102, 126, 234, 0.4);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 25px 70px rgba(102, 126, 234, 0.6);
          }
        }
        
        @keyframes blink {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.4;
          }
        }
        
        @keyframes audioBar {
          0% {
            height: 4px;
          }
          100% {
            height: 12px;
          }
        }
      `}</style>
    </div>
  )
}

export default App
