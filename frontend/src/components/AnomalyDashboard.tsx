import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { generateMockScores, AnomalyScore } from '../utils/mockInference';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Activity, AlertTriangle, Cpu, ShieldCheck } from 'lucide-react';

interface Props {
  videoFile: File;
  selectedModel: string;
  onReset: () => void;
}

export const AnomalyDashboard: React.FC<Props> = ({ videoFile, selectedModel, onReset }) => {
  const [videoUrl, setVideoUrl] = useState<string>('');
  const [currentTime, setCurrentTime] = useState(0);
  const [scores, setScores] = useState<AnomalyScore[]>([]);
  const [isProcessing, setIsProcessing] = useState(true);
  
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const url = URL.createObjectURL(videoFile);
    setVideoUrl(url);
    setIsProcessing(true);

    // Create a temporary video element purely to read the duration metadata quickly
    const tempVideo = document.createElement('video');
    tempVideo.src = url;
    tempVideo.onloadedmetadata = () => {
      setTimeout(() => {
        setScores(generateMockScores(tempVideo.duration, selectedModel));
        setIsProcessing(false);
      }, 2000);
    };

    return () => URL.revokeObjectURL(url);
  }, [videoFile]);

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const currentScore = scores.find(s => Math.abs(s.time - currentTime) < 0.2);
  const isCurrentlyAnomalous = currentScore?.isAnomaly || false;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-7xl mx-auto px-4 py-8"
    >
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-500 to-purple-600">
            Live Video Review
          </h2>
          <p className="text-gray-400 mt-2">Monitoring for unusual activity</p>
        </div>
        <button 
          onClick={onReset}
          className="text-sm px-4 py-2 rounded-full glassmorphism hover:bg-white/10 transition-colors cursor-pointer"
        >
          New Video
        </button>
      </div>

      {isProcessing ? (
        <div className="flex flex-col items-center justify-center p-24 glassmorphism rounded-3xl">
          <motion.div 
             animate={{ rotate: 360 }} 
             transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
             className="w-16 h-16 border-4 border-brand-500 border-t-transparent rounded-full mb-6"
          />
          <h3 className="text-xl font-semibold mb-2">Analyzing Your Video...</h3>
          <p className="text-gray-400">Looking closely frame by frame for anything unusual</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Video */}
          <div className="lg:col-span-2 space-y-6">
            <div className={`relative rounded-3xl overflow-hidden glassmorphism shadow-2xl transition-all duration-300 ${isCurrentlyAnomalous ? 'ring-4 ring-danger-500 shadow-danger-500/20' : 'ring-1 ring-white/10'}`}>
              <video
                ref={videoRef}
                src={videoUrl}
                className="w-full h-auto max-h-[600px] object-cover"
                controls
                onTimeUpdate={handleTimeUpdate}
              />
              {isCurrentlyAnomalous && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="absolute top-4 right-4 bg-danger-500/90 text-white px-4 py-2 rounded-full font-bold flex items-center space-x-2 backdrop-blur-md"
                >
                  <AlertTriangle className="w-5 h-5" />
                  <span>SUSPICIOUS ACTIVITY</span>
                </motion.div>
              )}
            </div>

            {/* Graph */}
            <div className="glassmorphism p-6 rounded-3xl h-64 relative">
              <h3 className="text-lg font-semibold mb-4 px-2">Suspicious Activity Level</h3>
              <ResponsiveContainer width="100%" height="80%">
                <LineChart data={scores}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="time" hide />
                  <YAxis domain={[0, 1]} hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    labelFormatter={() => ''}
                  />
                  <ReferenceLine x={currentTime} stroke="#ffffff" strokeWidth={2} />
                  <ReferenceLine y={0.65} stroke="#ef4444" strokeDasharray="3 3" />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke={currentScore && currentScore.score > 0.65 ? '#ef4444' : '#6366f1'} 
                    strokeWidth={3} 
                    dot={false}
                    activeDot={{ r: 6 }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right Column - Stats */}
          <div className="space-y-6">
            <div className="glassmorphism p-6 rounded-3xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 blur-3xl -z-10 rounded-full" />
               <div className="flex items-center space-x-4 mb-6">
                 <div className="p-3 bg-brand-500/20 rounded-2xl">
                   <Cpu className="text-brand-500 w-6 h-6" />
                 </div>
                 <div>
                   <h3 className="text-lg font-bold">Smart Assistant</h3>
                   <p className="text-brand-400 text-sm">AI Scanner Active</p>
                 </div>
               </div>
               
               <div className="space-y-4">
                 <div className="flex justify-between items-center p-3 bg-black/20 rounded-xl">
                   <span className="text-gray-400 text-sm">System Status</span>
                   <span className="text-success-500 flex items-center text-sm font-semibold">
                     <ShieldCheck className="w-4 h-4 mr-1" /> Online
                   </span>
                 </div>
                 <div className="flex justify-between items-center p-3 bg-black/20 rounded-xl">
                   <span className="text-gray-400 text-sm">Active Model</span>
                   <span className="text-brand-400 text-sm font-bold uppercase">{selectedModel}</span>
                 </div>
                 <div className="flex justify-between items-center p-3 bg-black/20 rounded-xl">
                   <span className="text-gray-400 text-sm">Processing Speed</span>
                   <span className="text-white text-sm font-semibold">Real-time</span>
                 </div>
                 <div className="flex justify-between items-center p-3 bg-black/20 rounded-xl">
                   <span className="text-gray-400 text-sm">Sensitivity</span>
                   <span className="text-white text-sm font-semibold">Normal</span>
                 </div>
               </div>
            </div>

            <div className="glassmorphism p-6 rounded-3xl">
              <h3 className="text-lg font-bold mb-4 flex items-center">
                <Activity className="w-5 h-5 mr-2 text-brand-500" /> Current Status
              </h3>
              
              <div className="mb-4">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">Risk Level</span>
                  <span className="font-bold">
                    {currentScore ? (currentScore.score * 100).toFixed(1) : 0}%
                  </span>
                </div>
                <div className="w-full bg-black/30 rounded-full h-3">
                  <motion.div 
                    className={`h-3 rounded-full ${isCurrentlyAnomalous ? 'bg-danger-500' : 'bg-brand-500'}`}
                    animate={{ width: `${currentScore ? currentScore.score * 100 : 0}%` }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                </div>
              </div>

              {isCurrentlyAnomalous ? (
                 <div className="mt-6 p-4 bg-danger-500/10 border border-danger-500/20 rounded-xl">
                   <p className="text-danger-500 text-sm font-semibold mb-1">Attention Required</p>
                   <p className="text-danger-400/80 text-xs">Suspicious or unusual behavior found in the video. Please review the footage carefully.</p>
                 </div>
              ) : (
                <div className="mt-6 p-4 bg-success-500/10 border border-success-500/20 rounded-xl">
                   <p className="text-success-500 text-sm font-semibold mb-1">All Clear</p>
                   <p className="text-success-400/80 text-xs">Everything looks normal right now. No unusual events found.</p>
                 </div>
              )}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};
