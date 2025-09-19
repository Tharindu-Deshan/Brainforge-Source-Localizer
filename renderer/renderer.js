// DOM elements
const aboutBtn = document.getElementById('aboutBtn');
const openFileBtn = document.getElementById('openFileBtn');
const newFileBtn = document.getElementById('newFileBtn');
const appVersionEl = document.getElementById('appVersion');
const platformEl = document.getElementById('platform');
const nodeVersionEl = document.getElementById('nodeVersion');
const electronVersionEl = document.getElementById('electronVersion');

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', async () => {
    await initializeApp();
    setupEventListeners();
});

// Initialize application data
async function initializeApp() {
    try {
        // Load app version
        const version = await window.electronAPI.getAppVersion();
        appVersionEl.textContent = version;
        
        // Load system information
        platformEl.textContent = window.electronAPI.platform;
        nodeVersionEl.textContent = window.electronAPI.nodeVersion;
        electronVersionEl.textContent = window.electronAPI.electronVersion;
        
    } catch (error) {
        console.error('Error initializing app:', error);
        appVersionEl.textContent = 'Error loading version';
    }
}

// Set up event listeners
function setupEventListeners() {
    // Button event listeners
    aboutBtn.addEventListener('click', showAboutDialog);
    openFileBtn.addEventListener('click', handleOpenFile);
    newFileBtn.addEventListener('click', handleNewFile);
    
    // Menu event listeners
    window.electronAPI.onMenuNewFile(handleNewFile);
    window.electronAPI.onMenuOpenFile((event, filePath) => {
        handleFileOpened(filePath);
    });
}

// Event handlers
async function showAboutDialog() {
    try {
        await window.electronAPI.showMessageBox({
            type: 'info',
            title: 'About BrainForge Localizer',
            message: 'BrainForge Localizer',
            detail: `Version: ${appVersionEl.textContent}\nPlatform: ${platformEl.textContent}\nElectron: ${electronVersionEl.textContent}\nNode.js: ${nodeVersionEl.textContent}\n\nA cross-platform desktop application built with Electron.`,
            buttons: ['OK']
        });
    } catch (error) {
        console.error('Error showing about dialog:', error);
    }
}

async function handleOpenFile() {
    try {
        await window.electronAPI.showMessageBox({
            type: 'info',
            title: 'Open File',
            message: 'Open File functionality will be implemented here.',
            detail: 'You can implement file opening logic in this function.',
            buttons: ['OK']
        });
    } catch (error) {
        console.error('Error handling open file:', error);
    }
}

async function handleNewFile() {
    try {
        await window.electronAPI.showMessageBox({
            type: 'info',
            title: 'New File',
            message: 'New File functionality will be implemented here.',
            detail: 'You can implement new file creation logic in this function.',
            buttons: ['OK']
        });
    } catch (error) {
        console.error('Error handling new file:', error);
    }
}

function handleFileOpened(filePath) {
    console.log('File opened:', filePath);
    // Implement file opening logic here
    showNotification(`File opened: ${filePath}`);
}

// Utility functions
function showNotification(message) {
    // Create a simple notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 12px 20px;
        border-radius: 4px;
        z-index: 1000;
        box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Add some interactive features
document.addEventListener('keydown', (event) => {
    // Handle keyboard shortcuts
    if (event.ctrlKey || event.metaKey) {
        switch (event.key) {
            case 'n':
                event.preventDefault();
                handleNewFile();
                break;
            case 'o':
                event.preventDefault();
                handleOpenFile();
                break;
        }
    }
});

// Add smooth scrolling for better UX
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Clean up event listeners when the page unloads
window.addEventListener('beforeunload', () => {
    window.electronAPI.removeAllListeners('menu-new-file');
    window.electronAPI.removeAllListeners('menu-open-file');
});