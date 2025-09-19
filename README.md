# BrainForge Localizer

A cross-platform desktop application built with Electron, featuring a modern UI and secure architecture.

## Features

- **Cross-Platform**: Runs on Windows, macOS, and Linux
- **Modern UI**: Beautiful interface built with modern web technologies
- **Secure**: Follows Electron security best practices
- **IPC Communication**: Secure communication between main and renderer processes
- **Menu System**: Native application menus with keyboard shortcuts
- **File Operations**: Built-in file handling capabilities

## Project Structure

```
brainforge-localizer/
├── main.js                 # Main process (Node.js environment)
├── package.json            # Project configuration and dependencies
├── start-app.bat          # Windows batch file to start app safely
├── renderer/              # Renderer process files
│   ├── index.html         # Main application window
│   ├── styles.css         # Application styling
│   ├── renderer.js        # Renderer process logic
│   └── preload.js         # Secure IPC bridge
├── assets/                # Application assets (icons, images)
├── dist/                  # Built application files
└── .github/
    └── copilot-instructions.md  # Development guidelines
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm (comes with Node.js)

### Installation

1. Clone or download the project
2. Open a terminal in the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

#### Development Mode
```bash
npm start
```

#### Safe Mode (without GPU acceleration)
```bash
npm run start-safe
```

Or on Windows, double-click `start-app.bat`

#### Development with Logging
```bash
npm run dev
```

### Building the Application

#### Build for Current Platform
```bash
npm run build
```

#### Build for Specific Platforms
```bash
# Windows
npm run build-win

# macOS
npm run build-mac

# Linux
npm run build-linux
```

#### Create Distribution Package
```bash
npm run dist
```

## Development

### Security Features

This application follows Electron security best practices:

- **Context Isolation**: Enabled to isolate the main world from the isolated world
- **Node Integration**: Disabled in renderer processes
- **Preload Scripts**: Used for secure IPC communication
- **Content Security Policy**: Implemented to prevent XSS attacks
- **Remote Module**: Disabled for enhanced security

### IPC Communication

The application uses secure IPC (Inter-Process Communication):

- **Main Process** (`main.js`): Handles system operations, file I/O, and native APIs
- **Renderer Process** (`renderer/`): Handles UI and user interactions
- **Preload Script** (`renderer/preload.js`): Provides secure bridge between main and renderer

### Available IPC Methods

- `electronAPI.getAppVersion()`: Get application version
- `electronAPI.showMessageBox(options)`: Show native dialog boxes
- `electronAPI.onMenuNewFile(callback)`: Listen for new file menu events
- `electronAPI.onMenuOpenFile(callback)`: Listen for open file menu events

### Keyboard Shortcuts

- **Ctrl/Cmd + N**: New file
- **Ctrl/Cmd + O**: Open file
- **Ctrl/Cmd + Q**: Quit application (Windows/Linux)
- **F12**: Toggle Developer Tools
- **F11**: Toggle fullscreen

### Adding New Features

1. **Main Process Changes**: Edit `main.js` for system-level functionality
2. **UI Changes**: Edit files in the `renderer/` directory
3. **IPC Methods**: Add new methods in `preload.js` and corresponding handlers in `main.js`
4. **Styling**: Update `renderer/styles.css` for visual changes

## Troubleshooting

### GPU Process Errors
If you see GPU-related error messages, they're usually harmless warnings. Use the safe mode script:
```bash
npm run start-safe
```

### Build Issues
1. Clear node_modules and reinstall:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. Update Electron:
   ```bash
   npm update electron
   ```

### Development Tools
- Press F12 to open Chrome DevTools for debugging the renderer process
- Use `console.log()` in renderer.js for debugging UI logic
- Check the terminal output for main process logs

## Dependencies

### Production Dependencies
- **Electron**: Cross-platform desktop app framework

### Development Dependencies
- **electron-builder**: Package and build applications for distribution

## Contributing

1. Follow the existing code style and structure
2. Test your changes thoroughly on your target platforms
3. Update documentation as needed
4. Follow Electron security best practices

## License

MIT License - see the project files for details.

## Support

For issues and questions:
1. Check the troubleshooting section above
2. Review Electron documentation: https://www.electronjs.org/docs
3. Check the project's issue tracker

---

**Note**: This is a basic Electron application template. You can extend it with additional features like database integration, advanced file handling, custom protocols, and more based on your specific requirements.