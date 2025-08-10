const { app, BrowserWindow } = require('electron');
const path = require('path');
const url = require('url');

// 保持对主窗口的全局引用
let mainWindow = null;

// 判断是否为开发环境
const isDev = process.env.NODE_ENV !== 'production';

function createWindow() {
  // 创建浏览器窗口
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 800,
    webPreferences: {
      nodeIntegration: isDev, // 开发环境启用node集成
      contextIsolation: !isDev, // 生产环境启用上下文隔离
      webSecurity: !isDev, // 生产环境启用web安全
      allowRunningInsecureContent: isDev, // 开发环境允许不安全内容
      nodeIntegrationInSubFrames: isDev,
      offscreen: false,
      experimentalFeatures: isDev
    },
  });

  // 加载应用的index.html文件
  const indexPath = path.resolve(__dirname, '..', 'dist', 'static', 'index.html');
  console.log('尝试加载index.html路径:', indexPath);

  // 检查文件是否存在
  const fs = require('fs');
  if (fs.existsSync(indexPath)) {
    console.log('index.html文件存在，开始加载...');
    mainWindow.loadFile(indexPath).then(() => {
      console.log('index.html加载成功');
    }).catch((error) => {
      console.error('加载index.html失败:', error);
      // 如果失败，尝试加载开发服务器
      mainWindow.loadURL('http://localhost:3000');
    });
  } else {
    console.error('index.html文件不存在，尝试加载开发服务器...');
    mainWindow.loadURL('http://localhost:3000');
  }

  // 窗口关闭时的回调
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// Electron完成初始化后创建窗口
app.on('ready', createWindow);

// 所有窗口关闭时退出应用
app.on('window-all-closed', () => {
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