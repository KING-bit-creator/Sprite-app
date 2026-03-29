import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Settings {
  theme: 'dark' | 'light' | 'high-contrast';
  accentColor: string;
  fontFamily: 'sans' | 'serif' | 'mono' | 'comic';
  fontSize: 'sm' | 'md' | 'lg';
  cursorStyle: 'default' | 'crosshair' | 'pointer';
  enableFizz: boolean;
  fizzDensity: 'low' | 'medium' | 'high';
  fizzSpeed: 'slow' | 'normal' | 'fast';
  borderRadius: 'none' | 'md' | 'full';
  navbarStyle: 'sticky' | 'floating' | 'hidden';
  contentWidth: 'narrow' | 'standard' | 'wide';
  gridColumns: 2 | 3 | 4;
  showFooter: boolean;
  showSocials: boolean;
  soundEffects: boolean;
  hapticFeedback: boolean;
  reduceMotion: boolean;
  dyslexiaFont: boolean;
  showNutrition: boolean;
  enableAnalytics: boolean;
  saveLocation: boolean;
}

const defaultSettings: Settings = {
  theme: 'dark',
  accentColor: '#00FF7F',
  fontFamily: 'sans',
  fontSize: 'md',
  cursorStyle: 'default',
  enableFizz: true,
  fizzDensity: 'medium',
  fizzSpeed: 'normal',
  borderRadius: 'full',
  navbarStyle: 'floating',
  contentWidth: 'standard',
  gridColumns: 3,
  showFooter: true,
  showSocials: true,
  soundEffects: true,
  hapticFeedback: true,
  reduceMotion: false,
  dyslexiaFont: false,
  showNutrition: true,
  enableAnalytics: false,
  saveLocation: false,
};

interface SettingsContextType {
  settings: Settings;
  updateSetting: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  resetSettings: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem('sprite-settings');
    return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
  });

  useEffect(() => {
    localStorage.setItem('sprite-settings', JSON.stringify(settings));
    
    const root = document.documentElement;
    
    // Theme
    if (settings.theme === 'light') {
      root.style.setProperty('--bg-color', '#ffffff');
      root.style.setProperty('--text-color', '#000000');
      root.classList.remove('dark');
    } else if (settings.theme === 'high-contrast') {
      root.style.setProperty('--bg-color', '#000000');
      root.style.setProperty('--text-color', '#00FF00');
      root.classList.add('dark');
    } else {
      root.style.setProperty('--bg-color', '#000000');
      root.style.setProperty('--text-color', '#ffffff');
      root.classList.add('dark');
    }

    // Accent Color
    root.style.setProperty('--color-sprite-green', settings.accentColor);
    
    // Font Family
    if (settings.dyslexiaFont) {
      root.style.setProperty('--font-sans', '"Comic Sans MS", "OpenDyslexic", sans-serif');
    } else {
      root.style.setProperty('--font-sans', settings.fontFamily === 'sans' ? '"Inter", sans-serif' : 
                                            settings.fontFamily === 'serif' ? '"Georgia", serif' : 
                                            settings.fontFamily === 'mono' ? '"JetBrains Mono", monospace' : 
                                            '"Comic Sans MS", cursive');
    }

    // Font Size
    root.style.fontSize = settings.fontSize === 'sm' ? '14px' : settings.fontSize === 'lg' ? '18px' : '16px';

    // Cursor
    document.body.style.cursor = settings.cursorStyle;

  }, [settings]);

  const updateSetting = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const resetSettings = () => setSettings(defaultSettings);

  return (
    <SettingsContext.Provider value={{ settings, updateSetting, resetSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
};
