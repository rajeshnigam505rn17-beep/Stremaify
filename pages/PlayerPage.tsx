
import React, { useState, useEffect } from 'react';
import { ContentItem } from '../types';
import PlayIcon from '../components/icons/PlayIcon';

const PlayerPage: React.FC<{ content: ContentItem, onBack: () => void }> = ({ content, onBack }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showControls, setShowControls] = useState(true);

  useEffect(() => {
    let timer: number;
    if (isPlaying) {
      timer = window.setInterval(() => {
        setProgress(prev => (prev >= 100 ? 0 : prev + 1));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);
  
  useEffect(() => {
    let timeout: number;
    if (showControls) {
      timeout = window.setTimeout(() => setShowControls(false), 3000);
    }
    return () => clearTimeout(timeout);
  }, [showControls]);


  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center" onMouseMove={() => setShowControls(true)}>
      {/* Video Placeholder */}
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${content.bannerUrl})` }}>
          <div className="absolute inset-0 bg-black bg-opacity-30 backdrop-blur-sm"></div>
      </div>
      
      {/* Back button */}
       <button onClick={onBack} className={`absolute top-5 left-5 z-20 transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Controls Overlay */}
      <div className={`absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/70 to-transparent z-10 transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
        <div className="w-full bg-gray-600 rounded-full h-1.5 mb-4">
          <div className="bg-brand-red h-1.5 rounded-full" style={{ width: `${progress}%` }}></div>
        </div>
        
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <button onClick={() => setIsPlaying(!isPlaying)} className="text-white text-2xl">
              {isPlaying ? <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" /></svg> : <PlayIcon className="w-8 h-8" />}
            </button>
            {/* Other controls */}
          </div>
          <h3 className="text-white text-lg font-semibold">{content.title}</h3>
          <div className="flex items-center space-x-4">
            {/* More controls: subtitles, quality, etc */}
            <p className="text-sm text-gray-300">1:23 / 2:15</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerPage;
