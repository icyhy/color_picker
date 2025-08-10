import { useState } from 'react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface Color {
  hex: string;
  count: number;
}

interface ColorPaletteProps {
  colors: Color[];
}

const ColorPalette = ({ colors }: ColorPaletteProps) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = async (hex: string, index: number) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedIndex(index);
      toast.success(`已复制: ${hex}`);
      
      // 2秒后重置复制状态
      setTimeout(() => {
        if (copiedIndex === index) {
          setCopiedIndex(null);
        }
      }, 2000);
    } catch (err) {
      console.error('复制失败:', err);
      toast.error('复制失败，请手动复制');
    }
  };

  // 按颜色出现频率排序
  const sortedColors = [...colors].sort((a, b) => b.count - a.count);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
      {sortedColors.map((color, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          className="flex flex-col items-center space-y-3"
        >
          <div 
            className="w-full aspect-square rounded-lg shadow-md cursor-pointer transition-transform hover:scale-105"
            style={{ backgroundColor: color.hex }}
            onClick={() => handleCopy(color.hex, index)}
          />
          
          <div className="w-full flex flex-col items-center space-y-1">
            <span 
              className="text-sm font-medium text-gray-800 dark:text-gray-200 truncate w-full text-center"
            >
              {color.hex}
            </span>
            
            <button
              onClick={() => handleCopy(color.hex, index)}
              className={cn(
                "text-xs px-2 py-1 rounded-full transition-colors",
                copiedIndex === index 
                  ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" 
                  : "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              )}
            >
              {copiedIndex === index ? '已复制' : '复制'}
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default ColorPalette;