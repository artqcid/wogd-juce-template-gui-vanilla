import './style.css'
import { PluginService } from './services/plugin.service'

const pluginService = new PluginService()

// Update connection status
const statusElement = document.getElementById('connection-status')
if (statusElement) {
  const isConnected = pluginService.isInWebView2()
  statusElement.textContent = isConnected ? 'Connected to Plugin' : 'Development Mode'
  console.log('Is connected:', isConnected)
}

// Listen for plugin messages
pluginService.onMessage((message: any) => {
  console.log('Received from plugin:', message)
})

// Request parameters on startup
if (pluginService.isInWebView2()) {
  pluginService.requestParameters()
}

// Test connection button
const testButton = document.getElementById('test-button')
if (testButton) {
  testButton.addEventListener('click', () => {
    console.log('testConnection called!')
    pluginService.sendMessage({
      type: 'test',
      data: { message: 'Hello from Vanilla JS!' }
    })
    console.log('Test message sent to plugin')
  })
}
