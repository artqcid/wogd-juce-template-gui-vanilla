# WOGD JUCE Template - Vanilla JS GUI

Minimal TypeScript + Vite GUI template for JUCE plugins using WebView2.

## Features

- **Pure Vanilla JS/TypeScript** - No framework overhead
- **WebView2 Integration** - Direct communication with JUCE plugin
- **Hot Module Replacement** - Fast development with Vite
- **Type Safety** - Full TypeScript support
- **Plugin Service** - Clean API for plugin communication

## Project Structure

\\\
wogd-juce-template-gui-vanilla/
├── src/
│   ├── main.ts              # Application entry point
│   ├── style.css            # Global styles
│   └── services/
│       └── plugin.service.ts # WebView2 communication
├── public/                   # Static assets
├── index.html               # HTML template
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies
\\\

## Quick Start

### 1. Install Dependencies

\\\ash
npm install
\\\

### 2. Start Dev Server

\\\ash
npm run dev
\\\

The dev server will start on http://localhost:5173

### 3. Build for Production

\\\ash
npm run build
\\\

The built files will be in the \dist/\ directory.

## Plugin Communication

### Sending Messages to Plugin

\\\	ypescript
import { PluginService } from './services/plugin.service'

const pluginService = new PluginService()

// Send a test message
pluginService.sendMessage({
  type: 'test',
  data: { message: 'Hello from GUI!' }
})

// Set a parameter
pluginService.setParameter('volume', 0.75)

// Request all parameters
pluginService.requestParameters()
\\\

### Receiving Messages from Plugin

\\\	ypescript
pluginService.onMessage((message) => {
  console.log('Received from plugin:', message)
  
  if (message.type === 'parameterUpdate') {
    // Handle parameter update
  }
})
\\\

## Development

### Environment Detection

The plugin service automatically detects if running in WebView2:

\\\	ypescript
if (pluginService.isInWebView2()) {
  console.log('Running in plugin')
} else {
  console.log('Running in dev mode')
}
\\\

### Console Debugging

- **Dev Mode**: Open browser DevTools (F12)
- **Plugin Mode**: Open plugin window and press F12

## Integration with JUCE Plugin

This GUI template is designed to work with the WOGD JUCE Template:

1. Clone this repository as a git submodule in your JUCE project
2. Start the dev server: \
pm run dev\
3. Build your plugin
4. The plugin will load the GUI from http://localhost:5173

See the main template repository for full integration instructions.

## Available Scripts

- \
pm run dev\ - Start development server
- \
pm run build\ - Build for production
- \
pm run preview\ - Preview production build

## License

MIT
