// ==========================================
// VISÃO360 · Preload (ponte segura entre o
// processo principal e a página renderizada)
// ==========================================
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  request: (url, opcoes) => ipcRenderer.invoke('http-request', url, opcoes),
  config: {
    get: () => ipcRenderer.invoke('config-get'),
    set: (config) => ipcRenderer.invoke('config-set', config)
  }
});
