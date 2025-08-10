#!/bin/bash

# 一键部署脚本

# 设置为可执行
chmod +x $0

# 清理之前的构建文件
 echo "清理之前的构建文件..."
rm -rf dist
rm -rf dist-electron

# 构建Web应用
if pnpm run build; then
  echo "Web应用构建成功！"
else
  echo "Web应用构建失败，请检查错误信息。"
  exit 1
fi

# 打包Electron应用
if pnpm run electron:build; then
  echo "Electron应用打包成功！"
else
  echo "Electron应用打包失败，请检查错误信息。"
  exit 1
fi

# 检查打包是否成功
if [ -d "dist-electron" ]; then
  echo "应用程序打包成功！输出目录: dist-electron"
  echo "跨平台桌面应用已生成，可以在dist-electron目录中找到。"
  echo "对于macOS，生成的DMG文件位于: dist-electron/"
else
  echo "打包目录不存在，打包可能失败。"
  exit 1
fi

exit 0