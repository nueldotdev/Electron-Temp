import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Minimize } from '../../lib/icons/minimize';
import { Maximize } from '../../lib/icons/maximize';
import { Restore } from '../../lib/icons/restore';


export const TitleBar = () => {
  const [isMaximized, setIsMaximized] = useState(false);

  useEffect(() => {
    if (!window.api) return;
    
    const cleanupMax = window.api.onMaximize(() => setIsMaximized(true));
    const cleanupUnmax = window.api.onUnmaximize(() => setIsMaximized(false));

    return () => {
      cleanupMax();
      cleanupUnmax();
    };
  }, []);

  // Call the secure IPC bridge functions to control the native window
  const handleMinimize = () => window.api.minimize();
  const handleMaximize = () => window.api.maximize();
  const handleClose = () => window.api.close();

  return (
    <div 
      className="h-10 w-full fixed flex top-0 justify-end items-center z-50 select-none flex-shrink-0 transition-colors"
      style={{ WebkitAppRegion: 'drag' } as React.CSSProperties}
    >
      {/* <div className="pl-4 flex items-center gap-2"> */}
        {/* 👉 EDIT THIS: You can change this text or icon to customize your Top Title Bar */}
        {/* <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-primary to-accent" />
        <span className="text-xs font-semibold text-muted tracking-widest uppercase">My Custom App</span>
      </div> */}
      
      <div className="flex h-full" style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}>
        <button 
          onClick={handleMinimize}
          className="h-full px-4 hover:bg-white/10 text-muted hover:text-foreground transition-colors flex items-center justify-center outline-none"
        >
          <Minimize className="w-4 h-4" />
        </button>
        <button
          onClick={handleMaximize}
          className="h-full px-4 hover:bg-white/10 text-muted hover:text-foreground transition-colors flex items-center justify-center outline-none"
        >
          {isMaximized ? <Restore className="w-3.5 h-3.5" /> : <Maximize className="w-3.5 h-3.5" />}
        </button>
        <button 
          onClick={handleClose}
          className="h-full px-4 hover:bg-red-500 hover:text-white text-muted transition-colors flex items-center justify-center outline-none"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
