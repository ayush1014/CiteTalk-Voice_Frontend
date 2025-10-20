import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExclamationTriangleIcon } from '@heroicons/react/24/solid';
import { videoAPI } from '../services/api';
import './SimliAvatar.css';

const SimliAvatar = () => {
  const [status, setStatus] = useState('initializing'); // initializing, connecting, connected, error
  const [error, setError] = useState('');
  const [sessionInfo, setSessionInfo] = useState(null);
  
  const videoRef = useRef(null);
  const roomRef = useRef(null);
  const isInitializingRef = useRef(false);

  useEffect(() => {
    // Prevent duplicate initialization (React StrictMode calls useEffect twice)
    if (isInitializingRef.current) {
      console.log('⚠️ Already initializing, skipping duplicate call');
      return;
    }
    
    isInitializingRef.current = true;
    initializeSimli();
    
    // Expose speak function globally for Chat integration
    window.speakToSimli = speakText;
    
    return () => {
      cleanup();
      delete window.speakToSimli;
      isInitializingRef.current = false;
    };
  }, []);

  const initializeSimli = async () => {
    try {
      console.log('🚀 Initializing Simli + LiveKit...');
      setStatus('initializing');
      
      // Create Simli session
      const response = await videoAPI.createSimliSession();
      console.log('✅ Got Simli session:', response);
      
      if (!response.success) {
        throw new Error(response.error || 'Failed to create session');
      }
      
      setSessionInfo(response);
      
      // Connect to LiveKit room
      await connectToLiveKit(response);
      
    } catch (err) {
      console.error('❌ Error initializing Simli:', err);
      setError(err.message);
      setStatus('error');
    }
  };

  const connectToLiveKit = async (session) => {
    try {
      console.log('📡 Connecting to LiveKit room...');
      setStatus('connecting');
      
      // Dynamic import of LiveKit SDK
      const { Room, RoomEvent, Track } = await import('livekit-client');
      
      const room = new Room();
      roomRef.current = room;
      
      // Set up event listeners
      room.on(RoomEvent.TrackSubscribed, (track, publication, participant) => {
        console.log('📹 Track subscribed:', track.kind, 'from participant:', participant.identity);
        
        // Only handle tracks from the simli-avatar participant
        if (participant.identity !== 'simli-avatar') {
          console.log('⏭️ Ignoring track from:', participant.identity);
          return;
        }
        
        if (track.kind === Track.Kind.Video) {
          const element = track.attach();
          if (videoRef.current) {
            // Clear any existing video
            videoRef.current.innerHTML = '';
            videoRef.current.appendChild(element);
            setStatus('connected');
            console.log('✅ Simli avatar video connected!');
          }
        }
        
        if (track.kind === Track.Kind.Audio) {
          // Check if we already have an audio element for this track
          const existingAudio = document.querySelector(`audio[data-track-sid="${track.sid}"]`);
          if (existingAudio) {
            console.log('⏭️ Audio track already attached, skipping');
            return;
          }
          
          // Attach audio track to play the avatar's voice
          const audioElement = track.attach();
          audioElement.autoplay = true;
          audioElement.setAttribute('data-track-sid', track.sid);
          document.body.appendChild(audioElement);
          console.log('✅ Avatar audio connected and playing!');
        }
      });
      
      room.on(RoomEvent.TrackUnsubscribed, (track) => {
        console.log('Track unsubscribed:', track.kind);
        track.detach().forEach(el => el.remove());
      });
      
      room.on(RoomEvent.Disconnected, () => {
        console.log('❌ Disconnected from LiveKit room');
        setStatus('error');
        setError('Disconnected from room');
      });
      
      // Connect to the room
      await room.connect(session.room_url, session.access_token);
      console.log('✅ Connected to LiveKit room:', session.room_name);
      
      // Enable microphone to talk to the avatar
      try {
        console.log('🎤 Requesting microphone access...');
        await room.localParticipant.setMicrophoneEnabled(true);
        console.log('✅ Microphone enabled - you can now talk to the avatar!');
      } catch (micErr) {
        console.error('❌ Failed to enable microphone:', micErr);
        console.log('💡 Please grant microphone permissions to talk to the avatar');
      }
      
    } catch (err) {
      console.error('❌ Error connecting to LiveKit:', err);
      setError(err.message);
      setStatus('error');
    }
  };

  const speakText = async (text) => {
    try {
      if (!sessionInfo) {
        console.error('❌ No active session');
        return;
      }
      
      console.log('🗣️ Sending text to Simli avatar:', text);
      
      await videoAPI.simliSpeak(sessionInfo.session_id, text);
      console.log('✅ Text sent to avatar');
      
    } catch (err) {
      console.error('❌ Error speaking text:', err);
    }
  };

  const cleanup = async () => {
    try {
      if (roomRef.current) {
        await roomRef.current.disconnect();
        roomRef.current = null;
      }
      
      if (sessionInfo?.session_id) {
        await videoAPI.stopSimliSession(sessionInfo.session_id);
      }
    } catch (err) {
      console.error('❌ Error cleaning up:', err);
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'connected': return '#10b981';
      case 'connecting': return '#f59e0b';
      case 'initializing': return '#6366f1';
      case 'error': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'connected': return 'Connected';
      case 'connecting': return 'Connecting...';
      case 'initializing': return 'Initializing...';
      case 'error': return 'Error';
      default: return 'Unknown';
    }
  };

  return (
    <div className="simli-avatar">
      <div className="avatar-container">
        <div ref={videoRef} className="avatar-video" />
        
        <AnimatePresence>
          {status !== 'connected' && (
            <motion.div
              className="loading-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {status === 'error' ? (
                <div className="error-state">
                  <div className="error-icon">
                    <ExclamationTriangleIcon className="w-8 h-8 text-yellow-500" />
                  </div>
                  <p className="error-message">{error || 'Connection failed'}</p>
                  <button onClick={initializeSimli} className="retry-button">
                    Retry Connection
                  </button>
                </div>
              ) : (
                <div className="loading-state">
                  <div className="spinner" />
                  <p className="loading-text">{getStatusText()}</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
        
        <div className="status-bar">
          <div className="status-indicator">
            <motion.div
              className="status-dot"
              style={{ backgroundColor: getStatusColor() }}
              animate={{ scale: status === 'connected' ? [1, 1.2, 1] : 1 }}
              transition={{ repeat: status === 'connected' ? Infinity : 0, duration: 2 }}
            />
            <span className="status-text">{getStatusText()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimliAvatar;
