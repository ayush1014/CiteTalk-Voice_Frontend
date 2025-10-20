import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ChatBubbleBottomCenterTextIcon, 
  UserIcon, 
  CpuChipIcon, 
  MicrophoneIcon,
  BookOpenIcon 
} from '@heroicons/react/24/solid'
import { useStore } from '../store/useStore'
import { chatAPI } from '../services/api'
import './ChatInterface.css'

function ChatInterface({ sessionId }) {
  const [input, setInput] = useState('')
  const { messages, isLoading, addMessage, setLoading } = useStore()
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    // Load conversation history
    const loadHistory = async () => {
      try {
        const history = await chatAPI.getHistory(sessionId)
        history.conversations.forEach(conv => {
          addMessage({ role: 'user', content: conv.user_message, timestamp: conv.created_at })
          addMessage({ role: 'assistant', content: conv.assistant_message, timestamp: conv.created_at })
        })
      } catch (error) {
        console.error('Error loading history:', error)
      }
    }
    
    if (sessionId) {
      loadHistory()
    }
  }, [sessionId])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage = {
      role: 'user',
      content: input.trim(),
      timestamp: new Date().toISOString()
    }

    addMessage(userMessage)
    setInput('')
    setLoading(true)

    try {
      const response = await chatAPI.sendMessage(userMessage.content, sessionId)
      
      const assistantMessage = {
        role: 'assistant',
        content: response.response,
        timestamp: new Date().toISOString(),
        intent: response.intent,
        contextUsed: response.context_used
      }
      
      addMessage(assistantMessage)
      
      // Send response to Simli avatar for lip-sync
      if (window.speakToSimli) {
        await window.speakToSimli(response.response)
        console.log('✅ Sent response to Simli avatar for lip-sync')
      }
    } catch (error) {
      console.error('Error sending message:', error)
      
      const errorMessage = {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date().toISOString(),
        error: true
      }
      
      addMessage(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const handleVoiceInput = () => {
    // TODO: Implement voice input
    alert('Voice input coming soon!')
  }

  return (
    <div className="chat-interface">
      <div className="chat-header">
        <h2>
          <ChatBubbleBottomCenterTextIcon className="w-6 h-6 inline mr-2" />
          Chat
        </h2>
        <div className="chat-status">
          {isLoading && <span className="status-indicator pulsing">●</span>}
          <span>{isLoading ? 'Thinking...' : 'Online'}</span>
        </div>
      </div>

      <div className="chat-messages">
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={index}
              className={`message ${message.role}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="message-avatar">
                {message.role === 'user' ? 
                  <UserIcon className="w-6 h-6" /> : 
                  <CpuChipIcon className="w-6 h-6" />
                }
              </div>
              <div className="message-content">
                <p>{message.content}</p>
                {message.intent && (
                  <span className="message-meta">Intent: {message.intent}</span>
                )}
                {message.contextUsed && (
                  <span className="message-meta">
                    <BookOpenIcon className="w-6 h-6 inline mr-1" />
                    Used context
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isLoading && (
          <motion.div
            className="message assistant"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="message-avatar">
              <CpuChipIcon className="w-6 h-6" />
            </div>
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </motion.div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      <form className="chat-input-form" onSubmit={handleSubmit}>
        <div className="input-wrapper">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me anything..."
            disabled={isLoading}
            autoFocus
          />
          <button
            type="button"
            className="voice-button"
            onClick={handleVoiceInput}
            disabled={isLoading}
          >
            <MicrophoneIcon className="w-6 h-6" />
          </button>
        </div>
        <button type="submit" disabled={isLoading || !input.trim()}>
          Send
        </button>
      </form>
    </div>
  )
}

export default ChatInterface
