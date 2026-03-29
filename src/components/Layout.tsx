import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu, X, Instagram, Twitter, Facebook, Settings as SettingsIcon } from 'lucide-react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Toaster, toast } from 'sonner';
import { FizzBackground } from './FizzBackground';
import { useSettings } from '../context/SettingsContext';

export const Layout = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { settings } = useSettings();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const handleBuyNow = () => {
    toast.success('Added to cart!', {
      description: 'Your refreshing Sprite is ready for checkout.',
      style: { background: '#00FF7F', color: '#000', border: 'none' }
    });
  };

  return (
    <div className={`min-h-screen relative flex flex-col ${settings.reduceMotion ? 'reduce-motion' : ''}`}>
      {settings.enableFizz && <FizzBackground />}
      <Toaster position="bottom-right" />
      
      {settings.navbarStyle !== 'hidden' && (
        <nav className={`${settings.navbarStyle === 'sticky' ? 'sticky' : 'fixed'} top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 dark:bg-black/80 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
          <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
            <div className="flex items-center gap-8">
              <Link to="/" className="text-3xl font-black tracking-tighter text-sprite-green italic">SPRITE</Link>
              <div className="hidden md:flex gap-6 text-sm font-bold uppercase tracking-widest">
                <Link to="/#products" className="hover:text-sprite-green transition-colors">Products</Link>
                <Link to="/#experience" className="hover:text-sprite-green transition-colors">Experience</Link>
                <Link to="/#story" className="hover:text-sprite-green transition-colors">Story</Link>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Link to="/settings" className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/20 transition-colors border border-black/10 dark:border-white/10">
                <SettingsIcon size={20} />
              </Link>
              <button onClick={handleBuyNow} className="hidden md:flex items-center gap-2 bg-sprite-green text-black px-6 py-2 rounded-full font-bold text-sm hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all transform hover:scale-105">
                <ShoppingBag size={18} />
                BUY NOW
              </button>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute top-full left-0 right-0 bg-white dark:bg-black border-t border-black/10 dark:border-white/10 p-6 flex flex-col gap-6 md:hidden"
              >
                <Link to="/#products" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold">PRODUCTS</Link>
                <Link to="/#experience" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold">EXPERIENCE</Link>
                <Link to="/#story" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold">STORY</Link>
                <Link to="/settings" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold flex items-center gap-2">
                  <SettingsIcon size={24} /> SETTINGS
                </Link>
                <button onClick={() => { handleBuyNow(); setIsMenuOpen(false); }} className="bg-sprite-green text-black w-full py-4 rounded-xl font-bold text-lg hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-colors">BUY NOW</button>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      )}

      <main className={`flex-grow ${settings.contentWidth === 'narrow' ? 'max-w-4xl mx-auto w-full' : settings.contentWidth === 'wide' ? 'max-w-[1600px] mx-auto w-full' : ''}`}>
        <Outlet />
      </main>

      {settings.showFooter && (
        <footer className="bg-zinc-100 dark:bg-zinc-950 pt-32 pb-12 px-6 border-t border-black/5 dark:border-white/5 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
              <div className="col-span-1 md:col-span-2">
                <Link to="/" className="text-5xl font-black italic text-sprite-green tracking-tighter mb-8 block">SPRITE</Link>
                <p className="opacity-40 text-lg max-w-md mb-8">
                  The world's leading lemon-lime flavored soft drink. Crisp, clean, and refreshing since 1961.
                </p>
                {settings.showSocials && (
                  <div className="flex gap-4">
                    <a href="#" className="w-12 h-12 rounded-full bg-black/5 dark:bg-white/5 flex items-center justify-center hover:bg-sprite-green hover:text-black transition-all"><Instagram size={20} /></a>
                    <a href="#" className="w-12 h-12 rounded-full bg-black/5 dark:bg-white/5 flex items-center justify-center hover:bg-sprite-green hover:text-black transition-all"><Twitter size={20} /></a>
                    <a href="#" className="w-12 h-12 rounded-full bg-black/5 dark:bg-white/5 flex items-center justify-center hover:bg-sprite-green hover:text-black transition-all"><Facebook size={20} /></a>
                  </div>
                )}
              </div>
            
            <div>
              <h4 className="font-black text-sm tracking-widest uppercase mb-8">Products</h4>
              <ul className="flex flex-col gap-4 opacity-50 font-bold">
                <li><Link to="/product/original" className="hover:text-sprite-green transition-colors">Sprite Original</Link></li>
                <li><Link to="/product/zero-sugar" className="hover:text-sprite-green transition-colors">Sprite Zero Sugar</Link></li>
                <li><Link to="/#products" className="hover:text-sprite-green transition-colors">Limited Editions</Link></li>
                <li><a href="#" className="hover:text-sprite-green transition-colors">Merchandise</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-black text-sm tracking-widest uppercase mb-8">Company</h4>
              <ul className="flex flex-col gap-4 opacity-50 font-bold">
                <li><a href="#" className="hover:text-sprite-green transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-sprite-green transition-colors">Sustainability</a></li>
                <li><a href="#" className="hover:text-sprite-green transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-sprite-green transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-black/5 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 opacity-20 text-sm font-bold">
            <p>© 2026 THE COCA-COLA COMPANY. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:opacity-100 transition-colors">TERMS OF USE</a>
              <a href="#" className="hover:opacity-100 transition-colors">COOKIE SETTINGS</a>
            </div>
          </div>
        </div>
      </footer>
      )}
    </div>
  );
};
