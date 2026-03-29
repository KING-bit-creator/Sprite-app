import React from 'react';
import { motion } from 'motion/react';
import { useSettings } from '../context/SettingsContext';
import { ArrowLeft, RefreshCw, Settings as SettingsIcon, Palette, Type, Layout, MousePointer2, Sparkles, Volume2, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

export const SettingsPage = () => {
  const { settings, updateSetting, resetSettings } = useSettings();

  const handleReset = () => {
    resetSettings();
    toast.success('Settings reset to default', {
      style: { background: '#00FF7F', color: '#000', border: 'none' }
    });
  };

  const playSound = () => {
    if (settings.soundEffects) {
      // Simple beep sound using Web Audio API
      try {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = 800;
        gain.gain.value = 0.1;
        osc.start();
        setTimeout(() => osc.stop(), 50);
      } catch (e) {
        console.error("Audio playback failed", e);
      }
    }
  };

  const triggerHaptic = () => {
    if (settings.hapticFeedback && navigator.vibrate) {
      navigator.vibrate(50);
    }
  };

  const handleChange = <K extends keyof typeof settings>(key: K, value: typeof settings[K]) => {
    updateSetting(key, value);
    playSound();
    triggerHaptic();
  };

  const Section = ({ title, icon: Icon, children }: { title: string, icon: React.ElementType, children: React.ReactNode }) => (
    <div className="mb-12 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-3xl p-8">
      <div className="flex items-center gap-3 mb-8 pb-4 border-b border-black/10 dark:border-white/10">
        <Icon className="text-sprite-green" size={24} />
        <h2 className="text-2xl font-black italic">{title}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {children}
      </div>
    </div>
  );

  const Toggle = ({ label, description, checked, onChange }: { label: string, description?: string, checked: boolean, onChange: (c: boolean) => void }) => (
    <div className="flex items-center justify-between p-4 bg-black/5 dark:bg-black/20 rounded-2xl border border-black/10 dark:border-white/5">
      <div>
        <div className="font-bold">{label}</div>
        {description && <div className="text-sm opacity-50 mt-1">{description}</div>}
      </div>
      <button 
        onClick={() => onChange(!checked)}
        className={`w-14 h-8 rounded-full transition-colors relative ${checked ? 'bg-sprite-green' : 'bg-black/20 dark:bg-white/20'}`}
      >
        <motion.div 
          layout
          className={`w-6 h-6 bg-white dark:bg-black rounded-full absolute top-1 ${checked ? 'right-1' : 'left-1'}`}
        />
      </button>
    </div>
  );

  const Select = ({ label, value, options, onChange }: { label: string, value: string | number, options: { label: string, value: string | number }[], onChange: (v: any) => void }) => (
    <div className="p-4 bg-black/5 dark:bg-black/20 rounded-2xl border border-black/10 dark:border-white/5">
      <div className="font-bold mb-3">{label}</div>
      <div className="flex flex-wrap gap-2">
        {options.map(opt => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${value === opt.value ? 'bg-sprite-green text-black' : 'bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20'}`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );

  const ColorPicker = ({ label, value, onChange }: { label: string, value: string, onChange: (v: string) => void }) => {
    const colors = ['#00FF7F', '#FAFF00', '#FF0055', '#00E5FF', '#B026FF', '#FFFFFF'];
    return (
      <div className="p-4 bg-black/5 dark:bg-black/20 rounded-2xl border border-black/10 dark:border-white/5">
        <div className="font-bold mb-3">{label}</div>
        <div className="flex flex-wrap gap-3">
          {colors.map(c => (
            <button
              key={c}
              onClick={() => onChange(c)}
              className={`w-10 h-10 rounded-full border-2 transition-transform hover:scale-110 ${value === c ? 'border-black dark:border-white scale-110' : 'border-transparent'}`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-12">
        <div>
          <Link to="/" className="inline-flex items-center gap-2 opacity-60 hover:text-sprite-green transition-colors mb-4 font-bold uppercase tracking-widest text-sm">
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <h1 className="text-5xl md:text-7xl font-black italic flex items-center gap-4">
            <SettingsIcon size={48} className="text-sprite-green" />
            SETTINGS
          </h1>
          <p className="opacity-60 mt-4 text-lg">Customize your Sprite experience. (21 Interactive Settings)</p>
        </div>
        <button 
          onClick={handleReset}
          className="flex items-center gap-2 bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 px-6 py-3 rounded-2xl font-bold transition-colors border border-black/10 dark:border-white/10"
        >
          <RefreshCw size={18} />
          <span className="hidden sm:inline">Reset All</span>
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Section title="Appearance" icon={Palette}>
          <Select 
            label="Theme Mode" 
            value={settings.theme} 
            onChange={(v) => handleChange('theme', v)}
            options={[
              { label: 'Dark (Default)', value: 'dark' },
              { label: 'Light', value: 'light' },
              { label: 'High Contrast', value: 'high-contrast' }
            ]}
          />
          <ColorPicker 
            label="Accent Color" 
            value={settings.accentColor} 
            onChange={(v) => handleChange('accentColor', v)}
          />
          <Select 
            label="Border Radius" 
            value={settings.borderRadius} 
            onChange={(v) => handleChange('borderRadius', v)}
            options={[
              { label: 'Sharp (None)', value: 'none' },
              { label: 'Rounded (MD)', value: 'md' },
              { label: 'Pill (Full)', value: 'full' }
            ]}
          />
        </Section>

        <Section title="Typography" icon={Type}>
          <Select 
            label="Font Family" 
            value={settings.fontFamily} 
            onChange={(v) => handleChange('fontFamily', v)}
            options={[
              { label: 'Modern Sans', value: 'sans' },
              { label: 'Classic Serif', value: 'serif' },
              { label: 'Tech Mono', value: 'mono' },
              { label: 'Playful Comic', value: 'comic' }
            ]}
          />
          <Select 
            label="Base Font Size" 
            value={settings.fontSize} 
            onChange={(v) => handleChange('fontSize', v)}
            options={[
              { label: 'Small', value: 'sm' },
              { label: 'Medium', value: 'md' },
              { label: 'Large', value: 'lg' }
            ]}
          />
          <Toggle 
            label="Dyslexia Friendly Font" 
            description="Overrides font family with OpenDyslexic/Comic Sans"
            checked={settings.dyslexiaFont} 
            onChange={(v) => handleChange('dyslexiaFont', v)}
          />
        </Section>

        <Section title="Layout & UI" icon={Layout}>
          <Select 
            label="Navbar Style" 
            value={settings.navbarStyle} 
            onChange={(v) => handleChange('navbarStyle', v)}
            options={[
              { label: 'Floating (Default)', value: 'floating' },
              { label: 'Sticky Top', value: 'sticky' },
              { label: 'Hidden on Scroll', value: 'hidden' }
            ]}
          />
          <Select 
            label="Content Width" 
            value={settings.contentWidth} 
            onChange={(v) => handleChange('contentWidth', v)}
            options={[
              { label: 'Narrow', value: 'narrow' },
              { label: 'Standard', value: 'standard' },
              { label: 'Wide', value: 'wide' }
            ]}
          />
          <Select 
            label="Product Grid Columns" 
            value={settings.gridColumns} 
            onChange={(v) => handleChange('gridColumns', v)}
            options={[
              { label: '2 Columns', value: 2 },
              { label: '3 Columns', value: 3 },
              { label: '4 Columns', value: 4 }
            ]}
          />
          <Toggle 
            label="Show Footer" 
            checked={settings.showFooter} 
            onChange={(v) => handleChange('showFooter', v)}
          />
          <Toggle 
            label="Show Social Media Links" 
            checked={settings.showSocials} 
            onChange={(v) => handleChange('showSocials', v)}
          />
          <Toggle 
            label="Show Nutrition Info" 
            description="Display calories, sugar, etc. on product cards"
            checked={settings.showNutrition} 
            onChange={(v) => handleChange('showNutrition', v)}
          />
        </Section>

        <Section title="Effects & Animation" icon={Sparkles}>
          <Toggle 
            label="Enable Fizz Background" 
            description="Show floating bubbles in the background"
            checked={settings.enableFizz} 
            onChange={(v) => handleChange('enableFizz', v)}
          />
          <Select 
            label="Fizz Density" 
            value={settings.fizzDensity} 
            onChange={(v) => handleChange('fizzDensity', v)}
            options={[
              { label: 'Low', value: 'low' },
              { label: 'Medium', value: 'medium' },
              { label: 'High', value: 'high' }
            ]}
          />
          <Select 
            label="Fizz Speed" 
            value={settings.fizzSpeed} 
            onChange={(v) => handleChange('fizzSpeed', v)}
            options={[
              { label: 'Slow', value: 'slow' },
              { label: 'Normal', value: 'normal' },
              { label: 'Fast', value: 'fast' }
            ]}
          />
          <Toggle 
            label="Reduce Motion" 
            description="Disable heavy animations and parallax effects"
            checked={settings.reduceMotion} 
            onChange={(v) => handleChange('reduceMotion', v)}
          />
        </Section>

        <Section title="Interaction" icon={MousePointer2}>
          <Select 
            label="Cursor Style" 
            value={settings.cursorStyle} 
            onChange={(v) => handleChange('cursorStyle', v)}
            options={[
              { label: 'Default', value: 'default' },
              { label: 'Pointer', value: 'pointer' },
              { label: 'Crosshair', value: 'crosshair' }
            ]}
          />
          <Toggle 
            label="UI Sound Effects" 
            description="Play sounds on button clicks and toggles"
            checked={settings.soundEffects} 
            onChange={(v) => handleChange('soundEffects', v)}
          />
          <Toggle 
            label="Haptic Feedback" 
            description="Vibrate device on interactions (mobile only)"
            checked={settings.hapticFeedback} 
            onChange={(v) => handleChange('hapticFeedback', v)}
          />
        </Section>

        <Section title="Privacy & Data" icon={Eye}>
          <Toggle 
            label="Enable Analytics" 
            description="Help us improve by sending anonymous usage data"
            checked={settings.enableAnalytics} 
            onChange={(v) => handleChange('enableAnalytics', v)}
          />
          <Toggle 
            label="Save Location" 
            description="Remember your location for faster store finding"
            checked={settings.saveLocation} 
            onChange={(v) => handleChange('saveLocation', v)}
          />
        </Section>
      </motion.div>
    </div>
  );
};
