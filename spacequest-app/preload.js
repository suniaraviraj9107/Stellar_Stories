const { contextBridge, ipcRenderer } = require('electron');
const os = require('os');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld(
  'api', {
    // Send a message to the main process
    send: (channel, data) => {
      // whitelist channels
      let validChannels = ['toMain', 'saveGame', 'loadGame', 'openExternalLink'];
      if (validChannels.includes(channel)) {
        ipcRenderer.send(channel, data);
      }
    },
    // Receive a message from the main process
    receive: (channel, func) => {
      let validChannels = ['fromMain', 'gameDataLoaded', 'gameSaved'];
      if (validChannels.includes(channel)) {
        // Deliberately strip event as it includes `sender`
        ipcRenderer.on(channel, (event, ...args) => func(...args));
      }
    },
    // Get system information
    getSystemInfo: () => {
      return {
        platform: os.platform(),
        arch: os.arch(),
        cpus: os.cpus().length,
        memory: Math.round(os.totalmem() / (1024 * 1024 * 1024)), // GB
        hostname: os.hostname()
      };
    },
    // Set the window title
    setTitle: (title) => {
      ipcRenderer.send('set-title', title);
    },
    // Check if the app is in fullscreen mode
    isFullScreen: () => {
      return ipcRenderer.sendSync('is-fullscreen');
    },
    // Toggle fullscreen mode
    toggleFullScreen: () => {
      ipcRenderer.send('toggle-fullscreen');
    }
  }
);