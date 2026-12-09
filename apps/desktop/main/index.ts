import { app, BrowserWindow } from 'electron';
import { installCsp } from './csp';
import { registerWorkspaceIpc } from './ipc/workspace';
import { createMainWindow } from './windows';

void app.whenReady().then(() => {
  installCsp();
  registerWorkspaceIpc();
  createMainWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Deny popups and any navigation away from the local renderer.
app.on('web-contents-created', (_event, contents) => {
  contents.setWindowOpenHandler(() => ({ action: 'deny' }));

  contents.on('will-navigate', (event, url) => {
    const devUrl = process.env.ELECTRON_RENDERER_URL;

    if (devUrl) {
      const allowed = new URL(devUrl);
      const target = new URL(url);
      if (target.origin === allowed.origin) {
        return;
      }
    }

    event.preventDefault();
  });
});
