# Electron Desktop Application

This is an Electron desktop application project created for cross-platform desktop development.

## Project Structure
- `main.js` - Main process (Node.js environment)
- `renderer/` - Renderer process files (HTML, CSS, JS)
- `package.json` - Project configuration and dependencies

## Development Guidelines
- Follow Electron security best practices
- Use IPC for communication between main and renderer processes
- Keep sensitive operations in the main process
- Sanitize user inputs in renderer processes

## Technologies Used
- Electron
- HTML5/CSS3/JavaScript
- Node.js