import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import { SPRITE_PRODUCTS } from '../data';
import { handleFindStore } from '../utils/location';
import { useSettings } from '../context/SettingsContext';

export const ProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = SPRITE_PRODUCTS.find(p => p.id === id);
  const { settings } = useSettings();

  useEffect(() => {
    if (!product) {
      navigate('/');
    }
  }, [product, navigate]);

  if (!product) return null;

  const handleBuyNow = () => {
    toast.success('Added to cart!', {
      description: `${product.name} is ready for checkout.`,
      style: { background: '#00FF7F', color: '#000', border: 'none' }
    });
  };

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto w-full">
        <Link to="/#products" className="inline-flex items-center gap-2 opacity-60 hover:text-sprite-green transition-colors mb-12 font-bold uppercase tracking-widest text-sm">
          <ArrowLeft size={16} />
          Back to Lineup
        </Link>
        
        <div className="bg-zinc-100/50 dark:bg-zinc-900/50 backdrop-blur-xl w-full rounded-[40px] overflow-hidden relative border border-black/10 dark:border-white/10">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/2 p-12 lg:p-20 bg-gradient-to-br from-sprite-green/10 to-transparent flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-sprite-green/5 blur-[100px]" />
              <motion.img 
                initial={settings.reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={settings.reduceMotion ? { duration: 0 } : { duration: 0.6, type: "spring" }}
                src={product.image} 
                alt={product.name} 
                className={`w-full max-w-[400px] object-contain drop-shadow-[0_0_80px_rgba(0,255,127,0.2)] relative z-10 ${settings.reduceMotion ? '' : 'animate-float'}`} 
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="md:w-1/2 p-12 lg:p-20 flex flex-col justify-center">
              <motion.div
                initial={settings.reduceMotion ? { opacity: 1 } : { opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={settings.reduceMotion ? { duration: 0 } : { duration: 0.6, delay: 0.2 }}
              >
                <span className="text-sprite-green font-bold tracking-widest mb-4 uppercase inline-block border border-sprite-green/30 bg-sprite-green/10 px-4 py-1 rounded-full text-xs">
                  {product.variant}
                </span>
                <h1 className="text-5xl lg:text-7xl font-black italic mb-6 leading-tight">{product.name}</h1>
                <p className="opacity-70 text-xl mb-10 leading-relaxed">
                  {product.description}
                </p>
                
                {settings.showNutrition && product.nutrition && (
                  <div className="grid grid-cols-3 gap-4 mb-12">
                    <div className="bg-black/5 dark:bg-white/5 p-6 rounded-3xl border border-black/10 dark:border-white/10 text-center hover:bg-black/10 dark:hover:bg-white/10 transition-colors">
                      <span className="text-xs opacity-40 block mb-2 uppercase font-bold tracking-widest">Calories</span>
                      <span className="text-3xl font-black text-sprite-green">{product.nutrition.calories}</span>
                    </div>
                    <div className="bg-black/5 dark:bg-white/5 p-6 rounded-3xl border border-black/10 dark:border-white/10 text-center hover:bg-black/10 dark:hover:bg-white/10 transition-colors">
                      <span className="text-xs opacity-40 block mb-2 uppercase font-bold tracking-widest">Sugar</span>
                      <span className="text-3xl font-black text-sprite-green">{product.nutrition.sugar}</span>
                    </div>
                    <div className="bg-black/5 dark:bg-white/5 p-6 rounded-3xl border border-black/10 dark:border-white/10 text-center hover:bg-black/10 dark:hover:bg-white/10 transition-colors">
                      <span className="text-xs opacity-40 block mb-2 uppercase font-bold tracking-widest">Sodium</span>
                      <span className="text-3xl font-black text-sprite-green">{product.nutrition.sodium}</span>
                    </div>
                  </div>
                )}
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <button onClick={handleBuyNow} className="flex-1 bg-sprite-green text-black py-6 rounded-2xl font-black text-xl hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(0,255,127,0.2)]">
                    BUY NOW
                  </button>
                  <button onClick={() => handleFindStore(product.name)} className="sm:w-20 h-20 flex items-center justify-center bg-black/5 dark:bg-white/5 rounded-2xl border border-black/10 dark:border-white/10 hover:bg-black/10 dark:hover:bg-white/10 transition-all group">
                    <MapPin size={28} className="group-hover:text-sprite-green transition-colors" />
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
