import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ArrowRight, MapPin, ChevronRight, Info } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import { Product, SPRITE_PRODUCTS } from '../data';
import { handleFindStore } from '../utils/location';
import { useSettings } from '../context/SettingsContext';

const Hero = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <motion.div style={{ y }} className="absolute inset-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1556710807-a9261921475e?auto=format&fit=crop&q=80&w=2000" 
            alt="Splash" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.6), var(--bg-color, #000))' }} />
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block bg-sprite-green/20 text-sprite-green border border-sprite-green/30 px-4 py-1 rounded-full text-xs font-bold tracking-[0.2em] mb-6 uppercase">
            Freshness Overload
          </span>
          <h1 className="text-7xl md:text-9xl font-black italic tracking-tighter leading-none mb-8">
            OBEY YOUR <br />
            <span className="text-sprite-green">THIRST.</span>
          </h1>
          <p className="text-xl md:text-2xl opacity-70 max-w-2xl mx-auto mb-12 font-medium">
            Crisp, clean, and refreshing. The ultimate lemon-lime spark that ignites your senses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#products" className="bg-sprite-green text-black px-10 py-5 rounded-2xl font-black text-lg hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all transform hover:scale-105 flex items-center justify-center gap-2 group">
              EXPLORE DRINKS
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <button onClick={() => handleFindStore('Sprite')} className="bg-black/10 dark:bg-white/10 backdrop-blur-md border border-black/20 dark:border-white/20 text-black dark:text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-black/20 dark:hover:bg-white/20 transition-all flex items-center justify-center gap-2">
              <MapPin size={20} />
              FIND NEAR ME
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-10 md:right-20 w-48 md:w-64 z-20 hidden sm:block"
      >
        <img src="https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&q=80&w=400" alt="Sprite Can" className="w-full drop-shadow-[0_0_30px_rgba(0,255,127,0.4)]" referrerPolicy="no-referrer" />
      </motion.div>
    </section>
  );
};

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { settings } = useSettings();
  
  return (
    <Link to={`/product/${product.id}`}>
      <motion.div 
        layout={!settings.reduceMotion}
        initial={settings.reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={settings.reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
        whileHover={settings.reduceMotion ? {} : { y: -10 }}
        className={`glass-card p-6 cursor-pointer group relative overflow-hidden h-full flex flex-col ${
          settings.borderRadius === 'none' ? 'rounded-none' : 
          settings.borderRadius === 'full' ? 'rounded-[40px]' : 'rounded-3xl'
        }`}
      >
        <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="bg-sprite-green text-black p-2 rounded-full">
            <ChevronRight size={20} />
          </div>
        </div>
        
        <div className="relative h-64 mb-6 flex items-center justify-center">
          <div className="absolute inset-0 bg-sprite-green/10 rounded-full blur-3xl group-hover:bg-sprite-green/20 transition-colors" />
          <img 
            src={product.image} 
            alt={product.name} 
            className={`h-full object-contain relative z-10 transition-transform duration-500 ${settings.reduceMotion ? '' : 'group-hover:scale-110 group-hover:rotate-6'}`} 
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 flex-grow flex flex-col">
          <span className="text-xs font-bold text-sprite-green uppercase tracking-widest mb-2 block">{product.variant}</span>
          <h3 className="text-2xl font-black mb-2">{product.name}</h3>
          <p className="opacity-60 text-sm line-clamp-2 mb-4 flex-grow">{product.description}</p>
          
          {settings.showNutrition && (
            <div className="flex items-center gap-4 mb-6 text-xs font-bold opacity-40 bg-black/5 dark:bg-black/20 p-3 rounded-xl border border-black/10 dark:border-white/5">
              <div className="flex items-center gap-1"><Info size={14} className="text-sprite-green" /> 140 Cal</div>
              <div>38g Sugar</div>
              <div>0g Fat</div>
            </div>
          )}
          
          <div className="flex items-center justify-between mt-auto">
            <span className="text-sm font-bold border-b-2 border-sprite-green pb-1 group-hover:text-sprite-green transition-colors">
              VIEW DETAILS
            </span>
            <div className="flex gap-2">
              <div className="w-2 h-2 rounded-full bg-sprite-green" />
              <div className="w-2 h-2 rounded-full bg-sprite-yellow" />
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

const FlavorQuiz = () => {
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<Product | null>(null);

  const questions = [
    { q: "How are you feeling today?", options: ["High Energy", "Chill & Relaxed", "Adventurous"] },
    { q: "Sugar or No Sugar?", options: ["Give me the real deal", "Keep it zero", "Doesn't matter"] },
    { q: "Favorite flavor profile?", options: ["Classic Citrus", "Sweet Berry", "Tropical Vibes"] }
  ];

  const handleOption = () => {
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setResult(SPRITE_PRODUCTS[Math.floor(Math.random() * SPRITE_PRODUCTS.length)]);
    }
  };

  const handleBuyNow = () => {
    toast.success('Added to cart!', {
      description: `${result?.name} is ready for checkout.`,
      style: { background: '#00FF7F', color: '#000', border: 'none' }
    });
  };

  return (
    <section id="experience" className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto glass-card rounded-[40px] p-12 md:p-20 text-center relative z-10">
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div 
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <span className="text-sprite-green font-black tracking-[0.3em] uppercase mb-4 block">Interactive</span>
              <h2 className="text-4xl md:text-6xl font-black italic mb-12">PICK YOUR FLAVOR</h2>
              
              <div className="mb-12">
                <p className="text-2xl font-bold mb-8 opacity-80">{questions[step].q}</p>
                <div className="flex flex-wrap justify-center gap-4">
                  {questions[step].options.map((opt, i) => (
                    <button 
                      key={i}
                      onClick={handleOption}
                      className="px-8 py-4 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl font-bold hover:bg-sprite-green hover:text-black transition-all transform hover:scale-105"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-center gap-2">
                {questions.map((_, i) => (
                  <div key={i} className={`w-12 h-1 rounded-full transition-colors ${i <= step ? 'bg-sprite-green' : 'bg-black/10 dark:bg-white/10'}`} />
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center"
            >
              <h3 className="text-3xl font-bold mb-4">YOUR PERFECT MATCH:</h3>
              <div className="w-48 h-48 mb-6">
                <img src={result.image} alt={result.name} className="w-full h-full object-contain animate-float" referrerPolicy="no-referrer" />
              </div>
              <h4 className="text-5xl font-black italic text-sprite-green mb-8">{result.name}</h4>
              <div className="flex gap-4 flex-wrap justify-center">
                <button onClick={() => { setStep(0); setResult(null); }} className="px-8 py-4 border border-black/20 dark:border-white/20 rounded-2xl font-bold hover:bg-black/10 dark:hover:bg-white/10">RETAKE QUIZ</button>
                <Link to={`/product/${result.id}`} className="px-8 py-4 border border-sprite-green text-sprite-green rounded-2xl font-bold hover:bg-sprite-green/10">VIEW DETAILS</Link>
                <button onClick={handleBuyNow} className="px-8 py-4 bg-sprite-green text-black rounded-2xl font-bold hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-colors">BUY NOW</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export const HomePage = () => {
  const [filter, setFilter] = useState<'all' | 'original' | 'zero' | 'limited'>('all');
  const location = useLocation();
  const { settings } = useSettings();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  const filteredProducts = SPRITE_PRODUCTS.filter(p => filter === 'all' || p.category === filter);

  const handleBuyNow = () => {
    toast.success('Added to cart!', {
      description: 'Your refreshing Sprite is ready for checkout.',
      style: { background: '#00FF7F', color: '#000', border: 'none' }
    });
  };

  const handleJoinMovement = () => {
    toast.success('Welcome to the movement!', {
      description: 'Stay cool. Heat happens.',
    });
  };

  return (
    <>
      <Hero />

      {/* Featured Section */}
      <section id="products" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-5xl md:text-7xl font-black italic mb-6">THE LINEUP</h2>
              <p className="text-xl opacity-60">From the classic spark to bold new infusions, there's a Sprite for every vibe.</p>
            </div>
            <div className="flex bg-black/5 dark:bg-white/5 p-2 rounded-2xl border border-black/10 dark:border-white/10 overflow-x-auto max-w-full">
              {(['all', 'original', 'zero', 'limited'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-widest transition-all whitespace-nowrap ${filter === f ? 'bg-sprite-green text-black' : 'opacity-60 hover:opacity-100'}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <motion.div 
            layout={!settings.reduceMotion}
            className={`grid grid-cols-1 md:grid-cols-2 ${
              settings.gridColumns === 2 ? 'lg:grid-cols-2' : 
              settings.gridColumns === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
            } gap-8`}
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Brand Story */}
      <section id="story" className="py-32 bg-sprite-green text-black overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none select-none overflow-hidden">
          <div className="text-[20vw] font-black italic whitespace-nowrap animate-pulse">SPRITE SPRITE SPRITE</div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-6xl md:text-8xl font-black italic mb-8 leading-none">STAY <br /> AUTHENTIC.</h2>
                <p className="text-2xl font-medium mb-12 leading-relaxed">
                  Sprite isn't just a drink. It's a statement. Born in 1961, we've always been about the crisp, clean, and honest refreshment that cuts through the noise.
                </p>
                <button onClick={() => toast('Our heritage page is coming soon!')} className="bg-black dark:bg-white text-white dark:text-black px-10 py-5 rounded-2xl font-black text-lg hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all flex items-center gap-2">
                  OUR HERITAGE
                  <ArrowRight />
                </button>
              </motion.div>
            </div>
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                className="relative z-10"
              >
                <img 
                  src="https://images.unsplash.com/photo-1556710807-a9261921475e?auto=format&fit=crop&q=80&w=1000" 
                  alt="Refreshing" 
                  className="rounded-[40px] shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-sprite-yellow rounded-full blur-3xl opacity-50" />
            </div>
          </div>
        </div>
      </section>

      <FlavorQuiz />

      {/* Campaign Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto rounded-[60px] overflow-hidden relative h-[600px] flex items-center">
          <img 
            src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=2000" 
            alt="Campaign" 
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
          
          <div className="relative z-10 p-12 md:p-24 max-w-2xl">
            <span className="text-sprite-green font-black tracking-widest uppercase mb-4 block">Current Campaign</span>
            <h2 className="text-5xl md:text-7xl font-black italic mb-8 leading-none">HEAT HAPPENS. <br /> STAY COOL.</h2>
            <p className="text-xl opacity-80 mb-10">When the pressure is on and the heat is rising, there's only one way to keep your cool. Grab a Sprite and reset.</p>
            <button onClick={handleJoinMovement} className="bg-sprite-green text-black px-10 py-5 rounded-2xl font-black text-lg hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all">JOIN THE MOVEMENT</button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-6xl md:text-8xl font-black italic mb-12">THIRSTY YET?</h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button onClick={handleBuyNow} className="bg-sprite-green text-black px-12 py-6 rounded-3xl font-black text-2xl hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all transform hover:scale-105 shadow-[0_0_50px_rgba(0,255,127,0.3)]">
              BUY SPRITE NOW
            </button>
            <button onClick={() => handleFindStore('Sprite')} className="bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-black dark:text-white px-12 py-6 rounded-3xl font-black text-2xl hover:bg-black/10 dark:hover:bg-white/10 transition-all">
              FIND A STORE
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
