import React, { useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, Video } from 'lucide-react';

interface Props {
  onVideoSelect: (file: File) => void;
}

export const VideoUpload: React.FC<Props> = ({ onVideoSelect }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onVideoSelect(e.target.files[0]);
    }
  };

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('video/')) {
        onVideoSelect(file);
      }
    }
  }, [onVideoSelect]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto mt-20"
    >
      <div 
        onDragOver={onDragOver}
        onDrop={onDrop}
        onClick={() => fileInputRef.current?.click()}
        className="border-2 border-dashed border-brand-500/50 rounded-2xl p-12 text-center cursor-pointer glassmorphism hover:bg-brand-500/10 transition-colors duration-300 group"
      >
        <input 
          type="file" 
          accept="video/mp4,video/x-m4v,video/*" 
          className="hidden" 
          ref={fileInputRef}
          onChange={handleFileChange}
        />
        <motion.div 
          whileHover={{ scale: 1.1 }}
          className="bg-brand-500/20 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-500/30 transition-colors"
        >
          <UploadCloud className="w-12 h-12 text-brand-500" />
        </motion.div>
        
        <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-500 to-purple-500 mb-2">
          Upload Your Video
        </h3>
        <p className="text-gray-400 mb-6 font-light">
          Drag and drop your video file here or click to browse.
        </p>
        
        <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 bg-black/20 py-2 px-4 rounded-full inline-flex">
          <Video className="w-4 h-4" />
          <span>Supports MP4, WebM, AVI</span>
        </div>
      </div>
    </motion.div>
  );
};
