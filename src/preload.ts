import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('api', {
  helloWorld: () => ipcRenderer.invoke('hello-world'),
  minimize: () => ipcRenderer.invoke('minimize'),
  maximize: () => ipcRenderer.invoke('maximize'),
  close: () => ipcRenderer.invoke('close'),
  onMaximize: (callback: () => void) => {
    ipcRenderer.on('window-maximized', callback);
    return () => ipcRenderer.removeAllListeners('window-maximized');
  },
  onUnmaximize: (callback: () => void) => {
    ipcRenderer.on('window-unmaximized', callback);
    return () => ipcRenderer.removeAllListeners('window-unmaximized');
  }
});
