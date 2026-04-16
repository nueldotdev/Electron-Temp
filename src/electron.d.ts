export interface ElectronAPI {
    helloWorld: () => Promise<{ message: string }>;
    minimize: () => Promise<void>;
    maximize: () => Promise<void>;
    close: () => Promise<void>;
    onMaximize: (callback: () => void) => () => void;
    onUnmaximize: (callback: () => void) => () => void;
}

declare global {
  interface Window {
    api: ElectronAPI;
  }
}