import React, { useEffect, useState } from 'react';

const LoadingScreen: React.FC = () => {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen w-full bg-dark-bg text-brand-50">
      <div className="relative w-24 h-24 mb-8">
        <div className="absolute inset-0 border-4 border-brand-900 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-t-brand-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
      </div>
      <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-400 to-purple-400">
        正在生成演示文稿
      </h2>
      <p className="text-dark-muted mt-2 text-sm">正在查阅数字档案{dots}</p>
    </div>
  );
};

export default LoadingScreen;