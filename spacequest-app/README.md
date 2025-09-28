# SpaceQuest Game - Installation Guide

## Overview
SpaceQuest Game is an educational space exploration game for kids. This installer package contains the game and all required components for running on Windows computers.

## System Requirements
- Windows 7/8/10/11
- 2 GB RAM (minimum)
- 1 GB free disk space
- 1024x768 screen resolution (minimum)

## Installation Instructions

### For End Users
1. Download the "SpaceQuest-Game-Setup.exe" installer file.
2. Double-click the installer file to start the installation process.
3. Follow the on-screen instructions to complete the installation.
4. Choose an installation location or accept the default.
5. After installation is complete, you can launch the game using:
   - The desktop shortcut
   - The Start menu shortcut
   - The "launch.bat" file in the installation directory

### Running the Game
1. Double-click the "SpaceQuest Game" shortcut on your desktop.
2. The game will start in a window. You can toggle full-screen mode by pressing F11 or using the View menu.
3. Enjoy learning about space!

### Troubleshooting
If the game doesn't start:
1. Check that your computer meets the minimum system requirements.
2. Try running the "launch.bat" file directly from the installation folder.
3. Ensure your graphics drivers are up-to-date.
4. Try restarting your computer.

## For Developers

### Building the Game Package
1. Clone the repository
2. Navigate to the spacequest-app directory
3. Install dependencies:
   ```
   npm install
   ```
4. Run the game in development mode:
   ```
   npm start
   ```
5. Build the Windows installer:
   ```
   npm run build-win
   ```

### Package Structure
- `app/game/` - Contains the game files
- `main.js` - Main Electron application entry point
- `preload.js` - Secure bridge between renderer process and main process
- `build/` - Contains build resources and configuration files

## License
This software is licensed under the MIT License. See the LICENSE file for details.

## Support
For support, please contact the SpaceQuest Game development team.