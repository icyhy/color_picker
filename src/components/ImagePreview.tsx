import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface ImagePreviewProps {
  imageUrl: string;
}

const ImagePreview = ({ imageUrl }: ImagePreviewProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="relative mx-auto max-w-full"
    >
      <div className="flex justify-center">
        <img
          src={imageUrl}
          alt="Preview"
          className={cn(
            "max-h-[400px] object-contain rounded-lg shadow-md",
            "border border-gray-200 dark:border-gray-700"
          )}
        />
      </div>
    </motion.div>
  );
};

export default ImagePreview;