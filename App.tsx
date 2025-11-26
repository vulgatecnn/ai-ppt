import React, { useState, useEffect, useCallback } from 'react';
import { generatePresentationContent } from './services/geminiService';
import SlideViewer from './components/SlideViewer';
import Controls from './components/Controls';
import LoadingScreen from './components/LoadingScreen';
import SpeakerNotes from './components/SpeakerNotes';
import { SlideData, AppState } from './types';

const INITIAL_TOPIC = "人工智能发展史";

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [slides, setSlides] = useState<SlideData[]>([]);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const startPresentation = useCallback(async (topic: string) => {
    setAppState(AppState.GENERATING);
    setErrorMsg(null);
    try {
      const generatedSlides = await generatePresentationContent(topic);
      setSlides(generatedSlides);
      setCurrentSlideIndex(0);
      setAppState(AppState.VIEWING);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "生成演示文稿失败。");
      setAppState(AppState.ERROR);
    }
  }, []);

  // Initial load
  useEffect(() => {
    startPresentation(INITIAL_TOPIC);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleNext = () => {
    if (currentSlideIndex < slides.length - 1) {
      setCurrentSlideIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prev => prev - 1);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (appState !== AppState.VIEWING) return;
      
      if (e.key === 'ArrowRight' || e.key === ' ') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [appState, currentSlideIndex, slides.length]); // Dependencies needed for closure state

  if (appState === AppState.GENERATING || appState === AppState.IDLE) {
    return <LoadingScreen />;
  }

  if (appState === AppState.ERROR) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center p-4">
        <div className="bg-dark-card border border-red-900/50 p-8 rounded-xl max-w-md text-center">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold text-white mb-2">生成失败</h2>
          <p className="text-gray-400 mb-6">{errorMsg}</p>
          <button 
            onClick={() => startPresentation(INITIAL_TOPIC)}
            className="bg-brand-600 hover:bg-brand-500 text-white px-6 py-2 rounded-lg transition-colors"
          >
            重试
          </button>
        </div>
      </div>
    );
  }

  const currentSlide = slides[currentSlideIndex];

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text flex flex-col overflow-hidden">
      {/* Header */}
      <header className="h-16 border-b border-gray-800 flex items-center justify-between px-6 bg-dark-bg/80 backdrop-blur-md z-40">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-brand-400 to-purple-600 rounded-lg flex items-center justify-center font-bold text-white">AI</div>
          <span className="font-semibold text-lg tracking-tight">GenSlides</span>
        </div>
        <div className="text-sm text-gray-500 hidden md:block">
          主题：<span className="text-brand-400">{INITIAL_TOPIC}</span>
        </div>
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); startPresentation(INITIAL_TOPIC); }}
          className="text-xs font-medium text-brand-500 hover:text-brand-300 transition-colors uppercase tracking-wider"
        >
          重新生成
        </a>
      </header>

      {/* Main Stage */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 relative">
        <div className="w-full max-w-6xl aspect-video relative">
            {currentSlide && (
              <SlideViewer 
                slide={currentSlide} 
                index={currentSlideIndex} 
                total={slides.length} 
              />
            )}
        </div>
        
        <Controls 
          onNext={handleNext} 
          onPrev={handlePrev} 
          canNext={currentSlideIndex < slides.length - 1} 
          canPrev={currentSlideIndex > 0} 
          current={currentSlideIndex}
          total={slides.length}
        />
      </main>

      {currentSlide && <SpeakerNotes notes={currentSlide.speakerNotes} />}
    </div>
  );
};

export default App;