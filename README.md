# Live 3D AI Agent - Frontend

React frontend for the Live 3D AI Avatar application with 3D visualization, chat interface, and HeyGen video integration.

## Features

- **React + Vite** for fast development
- **Three.js + React Three Fiber** for 3D avatar rendering
- **Framer Motion** for smooth animations
- **Zustand** for state management
- **Axios** for API communication
- **HeyGen Video Player** integration

## Prerequisites

- Node.js 18+ and npm
- Backend API running on `http://localhost:8000`

## Setup

### 1. Install Dependencies

```bash
cd Frontend
npm install
```

### 2. Configure Environment

Edit the `.env` file:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

### 3. Run Development Server

```bash
npm run dev
```

The app will start at `http://localhost:5173`

## Project Structure

```
Frontend/
├── src/
│   ├── components/          # React components
│   │   ├── Avatar.jsx       # 3D avatar model
│   │   ├── AvatarScene.jsx  # Three.js scene
│   │   ├── ChatInterface.jsx # Chat UI
│   │   └── VideoPlayer.jsx  # HeyGen video player
│   ├── services/            # API services
│   │   └── api.js          # API client
│   ├── store/              # State management
│   │   └── useStore.js     # Zustand store
│   ├── App.jsx             # Main app component
│   ├── App.css             # App styles
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── index.html              # HTML template
├── vite.config.js          # Vite configuration
└── package.json            # Dependencies
```

## Components

### AvatarScene
3D scene with animated avatar using Three.js and React Three Fiber.

### ChatInterface
Full-featured chat interface with:
- Message history
- Real-time responses
- Intent detection display
- Voice input button (coming soon)
- Loading states and animations

### VideoPlayer
HeyGen video player with:
- Default video loading
- Video status display
- Error handling
- Autoplay support

## State Management

Using Zustand for global state:

```javascript
{
  isAvatarReady: boolean,
  showVideo: boolean,
  videoUrl: string,
  messages: array,
  isLoading: boolean,
  isStreaming: boolean,
  streamingSession: object
}
```

## API Integration

API services in `src/services/api.js`:

- `chatAPI` - Chat and conversation history
- `videoAPI` - HeyGen video status
- `streamingAPI` - WebRTC streaming tokens
- `documentAPI` - Document ingestion
- `sessionAPI` - Session management

## Build for Production

```bash
npm run build
```

Build output will be in the `dist/` directory.

## Preview Production Build

```bash
npm run preview
```

## Customization

### Change Avatar Appearance
Edit `src/components/Avatar.jsx` to modify:
- Colors
- Geometry
- Animations
- Materials

### Change Theme
Edit `src/index.css` and component CSS files for:
- Color schemes
- Fonts
- Layouts

### Add New Features
1. Create component in `src/components/`
2. Add to `src/App.jsx`
3. Update state in `src/store/useStore.js` if needed
4. Add API calls in `src/services/api.js` if needed

## Troubleshooting

### Avatar not rendering
- Check browser console for Three.js errors
- Ensure WebGL is supported
- Try refreshing the page

### API errors
- Verify backend is running
- Check `.env` configuration
- Open browser DevTools Network tab

### Build errors
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf .vite`

## License

MIT
