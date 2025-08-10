#!/bin/bash

# 等待package.json被复制到dist目录
while [ ! -f dist/package.json ]; do
  sleep 1
  echo "Waiting for dist/package.json to be created..."
done

# 移除dist/package.json中的"type": "module"设置
if grep -q '"type": "module"' dist/package.json; then
  echo "Removing 'type: module' from dist/package.json..."
  sed -i '' '/"type": "module",/d' dist/package.json
  echo "Successfully removed 'type: module'"
else
  echo "'type: module' not found in dist/package.json"
fi