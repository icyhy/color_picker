import { useState, useRef } from 'react';
import ImageUploader from '@/components/ImageUploader';
import ImagePreview from '@/components/ImagePreview';
import ColorPalette from '@/components/ColorPalette';
import { processImage, extractColors } from '@/lib/imageUtils';
import { toast } from 'sonner';

interface Color {
  hex: string;
  count: number;
}

export default function Home() {
  const [image, setImage] = useState<string | null>(null);
  const [colors, setColors] = useState<Color[]>([]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = async (file: File) => {
    try {
      setIsProcessing(true);
      // 处理图片并提取颜色
      const imageDataUrl = await processImage(file);
      setImage(imageDataUrl);
      
      // 提取颜色
      const extractedColors = await extractColors(imageDataUrl, 6);
      setColors(extractedColors);
      
      toast.success('图片上传并分析成功');
    } catch (error) {
      console.error('图片处理失败:', error);
      toast.error('图片处理失败，请尝试其他图片');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* 页面标题 */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 mb-3">
            图片颜色提取工具
          </h1>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            上传图片，自动提取主要颜色，生成调色盘并获取HEX色号
          </p>
        </header>

        {/* 主要内容区域 */}
        <main className="space-y-10">
          {/* 图片上传区域 */}
          <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl">
            <ImageUploader 
              onImageUpload={handleImageUpload} 
              isProcessing={isProcessing}
              fileInputRef={fileInputRef}
            />
          </section>

          {/* 图片预览和颜色提取结果 */}
          {image && (
            <section className="space-y-8">
              {/* 图片预览 */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">图片预览</h2>
                <ImagePreview imageUrl={image} />
              </div>

              {/* 颜色调色盘 */}
              {colors.length > 0 && (
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
                  <h2 className="text-xl font-semibold mb-6 text-gray-800 dark:text-gray-200">提取的颜色</h2>
                  <ColorPalette colors={colors} />
                </div>
              )}
            </section>
          )}
        </main>

        {/* 页脚 */}
        <footer className="mt-16 text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>在线图片颜色提取工具 &copy; {new Date().getFullYear()}</p>
        </footer>
      </div>
    </div>
  );
}