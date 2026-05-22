const {
  contextBridge,
  ipcRenderer
} = require('electron');

console.log(
  'PRELOAD LOADED'
);

contextBridge.exposeInMainWorld(
  'electronAPI',
  {

    invoke: (
      channel,
      data
    ) => ipcRenderer.invoke(
      channel,
      data
    ),

    exportPdf: (
      data
    ) => ipcRenderer.invoke(
      'export-pdf',
      data
    )
  }
);