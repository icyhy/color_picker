import { app, BrowserWindow } from 'electron';
import path from 'path';
import url from 'url';

// 保持对主窗口的全局引用，避免被垃圾回收
let mainWindow: BrowserWindow | null = null;

function createWindow() {
  // 创建浏览器窗口
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: true,
      contextIsolation: false,
      webSecurity: false,
      allowRunningInsecureContent: true,
      nodeIntegrationInSubFrames: true,
      // 禁用offscreen模式以避免显示问题
      offscreen: false,
      // 启用实验性的Canvas特性
      // experimentalFeatures: true
    },
  });

  // 无论是开发环境还是生产环境，都加载相同的index.html
  mainWindow.loadURL(
    url.format({
      pathname: path.join(__dirname, '../static/index.html'),
      protocol: 'file:',
      slashes: true,
    })
  );

  // 开发环境下打开开发者工具
  if (process.env.NODE_ENV === 'development') {
    mainWindow.webContents.openDevTools();
  }

  // 窗口关闭时的回调
  mainWindow.on('closed', () => {
    // 取消引用窗口对象，如果应用支持多窗口，通常会将窗口存储在数组中
    mainWindow = null;
  });
}

// Electron完成初始化后创建窗口
app.on('ready', createWindow);

// 所有窗口关闭时退出应用
app.on('window-all-closed', () => {
  // 在macOS上，除非用户使用Cmd+Q显式退出，否则应用和菜单栏通常会保持活动状态
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// 激活应用时重新创建窗口（macOS）
app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});