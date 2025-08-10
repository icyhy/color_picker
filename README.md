# 颜色提取工具

## 项目简介
颜色提取工具是一款用于从图片中提取颜色的应用程序。它可以帮助设计师、开发者和任何需要从图像中获取精确颜色信息的用户快速获取颜色值。

<img src="src/assets/screen.jpg" alt="应用截图" width="500" style="object-fit: contain;">

## 功能特点
- 上传图片并提取主要颜色
- 查看颜色的RGB、HEX和HSV值
- 保存提取的颜色 palette
- 复制颜色值到剪贴板
- 支持拖拽上传图片
- 现代化UI设计，支持深色/浅色模式
- 跨平台支持（Web和Electron桌面应用）

## 技术栈
- 前端框架：React
- 构建工具：Vite
- 样式处理：Tailwind CSS
- 状态管理：React Context
- 路由：React Router
- 桌面应用：Electron
- 图像颜色处理：自定义算法

## 本地开发

### 环境准备
- 安装 [Node.js](https://nodejs.org/en) (v16+)
- 安装 [pnpm](https://pnpm.io/installation)

### 操作步骤
1. 克隆项目到本地
```sh
git clone <项目仓库地址>
cd color_picker
```

2. 安装依赖
```sh
pnpm install
```

3. 启动Web开发服务器
```sh
pnpm run dev:client
```

4. 在浏览器访问 [http://localhost:3000](http://localhost:3000)

5. (可选) 启动Electron桌面应用
```sh
pnpm run color-picker-electron
```

## 打包部署

### Web版本打包
```sh
pnpm run build
```
构建完成后，静态文件将生成在 `dist/static` 目录下，可以部署到任何静态文件服务器。

### Electron桌面应用打包
```sh
pnpm run electron:build
```
打包完成后，安装包将生成在 `dist-electron` 目录下，支持Windows、macOS和Linux系统。

## 使用方法
1. 上传图片：点击上传按钮或拖拽图片到应用中
2. 查看提取的颜色：应用会自动提取图片中的主要颜色
3. 复制颜色值：点击颜色块旁边的复制按钮
4. 保存颜色palette：点击保存按钮保存当前颜色集

## 注意事项
- 对于大型图片，提取颜色可能需要几秒钟时间
- 为获得最佳效果，请使用清晰、色彩丰富的图片
- Electron应用打包需要相应平台的开发环境

## 许可证
本项目采用 [MIT 许可证](LICENSE) 开源，详情请查看 LICENSE 文件。

## AI开发过程聊天记录（节选）
以下是项目从创建到完善过程中的重要聊天记录节选，展示了AI辅助开发的关键过程：

### 项目创建阶段
#### 用户输入
这个项目的功能代码来自扣子空间的网站开发专家“写个配色方案生成器“生成的代码，其中的代码是基于ts和taiwind实现的，比之前直接用trae通过提示词得到的感觉要优化简洁，可参见color_analyzer项目。此项目在此基础上增加了electron打包封装的实现，补充了相关的readme、ignore和license等文件，使得该项目看起来更像是一个完整的可用的工具。这些对于一个新手来说，都是比较琐碎的知识，好在现在ai的帮助下，这些技能变得更方便了。

#### 过程反馈
- electron打包后，弹出窗口内容空白，为了解决这个问题，先后尝试了各种办法，感觉trae在这方面的能力还需要改进。这个过程持续了接近2个小时，先后优化了下面几个地方，以后提示词里可用针对这几个地方着重说明一下，否则自动生成一个可用的electron打包还是挺麻烦的
  - ts代码不能直接执行，需要转成js代码
  - 引用路径问题，引用路径中对资源文件名中增加了随机字符串（解决缓存刷新问题）导致每次重新构建后，引用路径失败的问题
  - electron窗口显示空白，websecurity的问题

### 问题诊断与修复阶段
- **用户反馈**：打包成功后，安装应用后，应用启动后，报错。提示"exports is not defined in ES module scope"错误。需要在package.json中移除"type": "module"设置。
- **用户反馈**：
- **用户反馈**：
- **用户反馈**：

### 样式设计与优化阶段
- **用户需求**：
- **用户反馈**：

### 项目结构完善阶段
- **用户需求**：增加ignore文件，将node_mudules和其他临时目录添加到ignore文件中
- **用户需求**：增加license文件，采用mit许可证

这些聊天记录展示了从项目初始需求到最终完善的全过程，体现了AI辅助开发中快速响应需求、解决问题和持续迭代的特点。
