const { app, BrowserWindow, dialog, Menu, ipcMain, shell } = require('electron');
const path = require('path');
const fs = require('fs');
const url = require('url');

// Global reference to the main window
let mainWindow;

// Create the browser window.
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    icon: path.join(__dirname, 'build/icon.png'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: false, // Allow loading local files
      preload: path.join(__dirname, 'preload.js')
    }
  });

  // Define the path to the index.html file
  const indexPath = path.join(__dirname, 'app', 'game', 'index.html');
  
  // Check if the file exists
  if (fs.existsSync(indexPath)) {
    // Load the index.html
    mainWindow.loadFile(indexPath);
    console.log('Loading from path:', indexPath);
  } else {
    // Fall back to the original location for development
    const fallbackPath = path.join(__dirname, '..', 'ecoquest-game-main', 'index.html');
    if (fs.existsSync(fallbackPath)) {
      mainWindow.loadFile(fallbackPath);
      console.log('Loading from fallback path:', fallbackPath);
    } else {
      // Show an error if no index file is found
      mainWindow.loadURL(`data:text/html,
        <h1>Error: Game files not found</h1>
        <p>Please make sure the game files are properly installed.</p>
      `);
      console.error('Error: Could not find index.html at:', indexPath);
      console.error('Also checked fallback path:', fallbackPath);
    }
  }

  // Create the menu
  const template = [
    {
      label: 'File',
      submenu: [
        { role: 'quit' }
      ]
    },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'forceReload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' }
      ]
    },
    {
      label: 'Help',
      submenu: [
        {
          label: 'About SpaceQuest Game',
          click: async () => {
            dialog.showMessageBox(mainWindow, {
              title: 'About SpaceQuest Game',
              message: 'SpaceQuest Game v1.0.0',
              detail: 'An educational space exploration game for kids.\n\nLearn about space, complete missions, and have fun!',
              icon: path.join(__dirname, 'build/icon.png'),
              buttons: ['OK']
            });
          }
        }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);

  // Open the DevTools in development mode
  if (process.env.NODE_ENV === 'development') {
    mainWindow.webContents.openDevTools();
  }

  // Emitted when the window is closed.
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
app.whenReady().then(() => {
  createWindow();

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// Set up IPC handlers
ipcMain.on('set-title', (event, title) => {
  if (mainWindow) {
    mainWindow.setTitle(`SpaceQuest Game - ${title}`);
  }
});

ipcMain.on('is-fullscreen', (event) => {
  if (mainWindow) {
    event.returnValue = mainWindow.isFullScreen();
  } else {
    event.returnValue = false;
  }
});

ipcMain.on('toggle-fullscreen', (event) => {
  if (mainWindow) {
    mainWindow.setFullScreen(!mainWindow.isFullScreen());
  }
});

ipcMain.on('saveGame', (event, gameData) => {
  try {
    const userDataPath = app.getPath('userData');
    const savePath = path.join(userDataPath, 'savedGame.json');
    fs.writeFileSync(savePath, JSON.stringify(gameData, null, 2));
    event.sender.send('gameSaved', { success: true });
  } catch (error) {
    console.error('Error saving game:', error);
    event.sender.send('gameSaved', { success: false, error: error.message });
  }
});

ipcMain.on('loadGame', (event) => {
  try {
    const userDataPath = app.getPath('userData');
    const savePath = path.join(userDataPath, 'savedGame.json');
    if (fs.existsSync(savePath)) {
      const gameData = JSON.parse(fs.readFileSync(savePath, 'utf8'));
      event.sender.send('gameDataLoaded', { success: true, data: gameData });
    } else {
      event.sender.send('gameDataLoaded', { success: false, error: 'No saved game found' });
    }
  } catch (error) {
    console.error('Error loading game:', error);
    event.sender.send('gameDataLoaded', { success: false, error: error.message });
  }
});

ipcMain.on('openExternalLink', (event, url) => {
  shell.openExternal(url).catch(err => {
    console.error('Failed to open external link:', err);
  });
});