// Bootstrap 5.3.7 Snippets Extension
// Minimal extension.js file for VS Code snippet extension

const vscode = require('vscode');

function activate(context) {
    // Extension aktivována - snippety se načtou automaticky
    console.log('Bootstrap 5.3.7 Snippets extension is now active!');
}

function deactivate() {
    // Cleanup když se extension deaktivuje
}

module.exports = {
    activate,
    deactivate
};