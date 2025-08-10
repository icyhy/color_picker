import { useRef, useState, useCallback } from 'react';
import { cn } from '@/lib/utils';

interface ImageUploaderProps {
  onImageUpload: (file: File) => Promise<void>;
  isProcessing: boolean;
  fileInputRef: React.RefObject<HTMLInputElement>;
}

const ImageUploader = ({ onImageUpload, isProcessing, fileInputRef }: ImageUploaderProps) => {
  const [dragActive, setDragActive] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  const handleFileSelect = useCallback(async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    
    const file = files[0];
    // 检查文件类型
    if (!file.type.startsWith('image/')) {
      alert('请上传图片文件');
      return;
    }
    
    // 检查文件大小 (限制10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('图片文件过大，请上传小于10MB的图片');
      return;
    }
    
    await onImageUpload(file);
  }, [onImageUpload]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileSelect(e.target.files);
    // 重置input值，以便可以重复上传同一文件
    if (e.target.files && e.target.files.length > 0) {
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">上传图片</h2>
      <p className="text-gray-600 dark:text-gray-400">
        支持JPG, PNG, GIF, WebP等格式，最大10MB
      </p>
      
      <div
        ref={dropRef}
        className={cn(
          "border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300",
          "hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer",
          dragActive 
            ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20" 
            : "border-gray-300 dark:border-gray-600"
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
            <i className="fa-solid fa-cloud-upload text-2xl text-blue-600 dark:text-blue-400"></i>
          </div>
          
          {isProcessing ? (
            <div className="space-y-2">
              <div className="w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 animate-pulse" style={{ width: '60%' }}></div>
              </div>
              <p className="text-gray-600 dark:text-gray-400">处理中...</p>
            </div>
          ) : (
            <>
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200">
                拖拽图片到此处或点击上传
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                或者 <span className="text-blue-600 dark:text-blue-400 font-medium">浏览文件</span>
              </p>
            </>
          )}
        </div>
      </div>
      
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleInputChange}
        disabled={isProcessing}
      />
    </div>
  );
};

export default ImageUploader;