interface Color {
  hex: string;
  count: number;
}

// 处理图片：压缩并转换为dataURL
export const processImage = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      
      // 创建canvas并调整图片大小
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      if (!ctx) {
        reject(new Error('无法获取canvas上下文'));
        return;
      }
      
      // 计算调整后的尺寸，保持宽高比，最大宽度/高度为800px
      let width = img.width;
      let height = img.height;
      const maxDimension = 800;
      
      if (width > height && width > maxDimension) {
        height *= maxDimension / width;
        width = maxDimension;
      } else if (height > maxDimension) {
        width *= maxDimension / height;
        height = maxDimension;
      }
      
      canvas.width = width;
      canvas.height = height;
      
      // 绘制图片
      ctx.drawImage(img, 0, 0, width, height);
      
      // 将canvas转换为dataURL
      const dataUrl = canvas.toDataURL(file.type, 0.8);
      resolve(dataUrl);
    };
    
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('图片加载失败'));
    };
    
    img.src = objectUrl;
  });
};

// 从图片中提取颜色
export const extractColors = async (imageUrl: string, colorCount: number = 6): Promise<Color[]> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous'; // 处理跨域图片
    
    img.onload = () => {
      // 创建小尺寸canvas进行颜色采样
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      if (!ctx) {
        reject(new Error('无法获取canvas上下文'));
        return;
      }
      
      // 使用较小的尺寸进行采样，提高性能
      const sampleSize = 100;
      let width = img.width;
      let height = img.height;
      
      if (width > height) {
        height = Math.floor(height * (sampleSize / width));
        width = sampleSize;
      } else {
        width = Math.floor(width * (sampleSize / height));
        height = sampleSize;
      }
      
      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);
      
      // 获取像素数据
      const imageData = ctx.getImageData(0, 0, width, height);
      const pixels = imageData.data;
      
      // 收集非透明像素
      const pixelArray: number[][] = [];
      for (let i = 0; i < pixels.length; i += 4) {
        const alpha = pixels[i + 3];
        // 跳过透明像素
        if (alpha < 255) continue;
        
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        
        pixelArray.push([r, g, b]);
      }
      
      if (pixelArray.length === 0) {
        resolve([]);
        return;
      }
      
      // 使用K-means聚类算法提取主色调
      const clusters = kmeans(pixelArray, colorCount);
      
      // 转换为HEX格式并排序
      const colors = clusters.map(cluster => {
        const [r, g, b] = cluster.centroid;
        return {
          hex: rgbToHex(r, g, b),
          count: cluster.pixels.length
        };
      });
      
      resolve(colors);
    };
    
    img.onerror = () => {
      reject(new Error('图片加载失败'));
    };
    
    img.src = imageUrl;
  });
};

// K-means聚类算法实现
interface Cluster {
  centroid: number[];
  pixels: number[][];
}

const kmeans = (pixels: number[][], k: number, maxIterations: number = 10): Cluster[] => {
  // 随机初始化聚类中心
  let clusters: Cluster[] = [];
  const shuffled = [...pixels].sort(() => 0.5 - Math.random());
  
  // 初始化聚类中心
  for (let i = 0; i < Math.min(k, pixels.length); i++) {
    clusters.push({
      centroid: shuffled[i],
      pixels: []
    });
  }
  
  // 迭代聚类
  for (let iter = 0; iter < maxIterations; iter++) {
    // 清空聚类像素
    clusters.forEach(cluster => cluster.pixels = []);
    
    // 分配像素到最近的聚类中心
    pixels.forEach(pixel => {
      let minDistance = Infinity;
      let closestClusterIndex = 0;
      
      clusters.forEach((cluster, index) => {
        const distance = colorDistance(pixel, cluster.centroid);
        if (distance < minDistance) {
          minDistance = distance;
          closestClusterIndex = index;
        }
      });
      
      clusters[closestClusterIndex].pixels.push(pixel);
    });
    
    // 更新聚类中心
    const newClusters = clusters.map(cluster => {
      if (cluster.pixels.length === 0) {
        // 如果聚类没有像素，保留原中心
        return cluster;
      }
      
      // 计算新的中心（平均值）
      const sum = cluster.pixels.reduce(
        (acc, pixel) => {
          acc[0] += pixel[0];
          acc[1] += pixel[1];
          acc[2] += pixel[2];
          return acc;
        },
        [0, 0, 0]
      );
      
      const centroid = sum.map((val, _i) => Math.round(val / cluster.pixels.length)) as [number, number, number];
      
      return {
        ...cluster,
        centroid
      };
    });
    
    // 检查是否收敛（中心不再变化）
    const converged = clusters.every((cluster, index) => {
      return cluster.centroid.every((val, i) => val === newClusters[index].centroid[i]);
    });
    
    clusters = newClusters;
    
    if (converged) break;
  }
  
  return clusters;
};

// 计算两个颜色之间的欧氏距离
const colorDistance = (color1: number[], color2: number[]): number => {
  const rDiff = color1[0] - color2[0];
  const gDiff = color1[1] - color2[1];
  const bDiff = color1[2] - color2[2];
  
  return Math.sqrt(rDiff * rDiff + gDiff * gDiff + bDiff * bDiff);
};

// RGB转HEX
const rgbToHex = (r: number, g: number, b: number): string => {
  const toHex = (value: number) => {
    const hex = value.toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
};