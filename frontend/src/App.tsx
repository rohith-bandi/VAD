import { useState } from 'react';
import { VideoUpload } from './components/VideoUpload';
import { AnomalyDashboard } from './components/AnomalyDashboard';
import { ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [selectedVideo, setSelectedVideo] = useState<File | null>(null);
  const [selectedModel, setSelectedModel] = useState<string>('ped2');

  const handleVideoSelect = (file: File) => {
    setSelectedVideo(file);
  };

  const handleReset = () => {
    setSelectedVideo(null);
  };

  return (
    <div className="min-h-screen relative bg-dark-bg text-white">
      {/* Background decoration */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-brand-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Navbar */}
      <nav className="border-b border-white/5 bg-dark-bg/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3 transition-transform hover:scale-105 cursor-pointer" onClick={handleReset}>
            <div className="bg-gradient-to-br from-brand-500 to-purple-600 p-2 rounded-xl shadow-lg shadow-brand-500/20">
              <ShieldAlert className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">VAD<span className="text-brand-500">Sentinel</span></span>
          </div>
          <div className="text-xs font-mono bg-white/5 px-3 py-1.5 rounded-full text-brand-300 border border-white/5">
            v2.1.0-alpha
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 w-full overflow-hidden min-h-[calc(100vh-80px)]">
        <AnimatePresence mode="wait">
          {!selectedVideo ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="mt-8"
            >
              <div className="text-center mb-12 relative">
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4"
                >
                  Smart <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-purple-500">Video Monitoring</span>
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-xl text-gray-400 max-w-2xl mx-auto font-light"
                >
                  Upload your video to quickly spot any unusual or suspicious activity automatically.
                </motion.p>
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex flex-col items-center mb-10"
              >
                <label className="text-gray-400 mb-3 text-sm font-medium uppercase tracking-widest">Select AI Model</label>
                <div className="flex space-x-2 p-1.5 bg-black/40 rounded-2xl glassmorphism border border-white/10 shadow-xl">
                  {['ped1', 'ped2', 'avenue'].map((model) => (
                    <button
                      key={model}
                      onClick={() => setSelectedModel(model)}
                      className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2 ${
                        selectedModel === model 
                          ? 'bg-gradient-to-r from-brand-500 to-purple-600 text-white shadow-lg shadow-brand-500/30' 
                          : 'text-gray-400 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {model.toUpperCase()}
                    </button>
                  ))}
                </div>
              </motion.div>

              <VideoUpload onVideoSelect={handleVideoSelect} />
            </motion.div>
          ) : (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              <AnomalyDashboard videoFile={selectedVideo} selectedModel={selectedModel} onReset={handleReset} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
