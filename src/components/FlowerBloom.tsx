import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, RefreshCw } from 'lucide-react';

type BloomState = 'idle' | 'stem' | 'leaves' | 'bud' | 'bloom' | 'finished';

export default function FlowerBloom() {
  const [bloomState, setBloomState] = useState<BloomState>('idle');
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number; delay: number }[]>([]);

  // Generate random sparkles around the flower
  useEffect(() => {
    if (bloomState === 'finished' || bloomState === 'bloom') {
      const newSparkles = Array.from({ length: 25 }).map((_, i) => ({
        id: i,
        x: Math.random() * 320 - 160, // Relative to center
        y: Math.random() * 320 - 240, // Relative to center, higher up
        delay: Math.random() * 2,
      }));
      setSparkles(newSparkles);
    } else {
      setSparkles([]);
    }
  }, [bloomState]);

  // Handle the automatic growing timeline
  const handleBloom = () => {
    if (bloomState !== 'idle') return;
    
    setBloomState('stem');
    
    // Step 1: Stem grows (1.2s)
    setTimeout(() => {
      setBloomState('leaves');
      // Step 2: Leaves pop out (1.0s)
      setTimeout(() => {
        setBloomState('bud');
        // Step 3: Rosebud appears (0.8s)
        setTimeout(() => {
          setBloomState('bloom');
          // Step 4: Flower blooms beautifully (1.5s)
          setTimeout(() => {
            setBloomState('finished');
          }, 1800);
        }, 1000);
      }, 1200);
    }, 1200);
  };

  const resetBloom = () => {
    setBloomState('idle');
  };

  const isGrowing = bloomState !== 'idle' && bloomState !== 'finished';

  return (
    <div className="flex flex-col items-center justify-center p-6 md:p-10 rounded-[32px] bg-white/40 backdrop-blur-md border border-white/60 shadow-2xl max-w-xl mx-auto overflow-hidden relative">
      
      {/* Background magical glow */}
      <AnimatePresence>
        {(bloomState === 'bloom' || bloomState === 'finished') && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.25 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
            className="absolute inset-0 bg-radial from-artistic-sweet via-artistic-pale to-transparent pointer-events-none z-0"
          />
        )}
      </AnimatePresence>

      <div className="z-10 text-center w-full">
        {bloomState === 'idle' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6">
            <h3 className="text-2xl font-serif text-artistic-cocoa font-bold mb-2">🌹 Bloom a Flower Experience</h3>
            <p className="text-xs text-artistic-muted max-w-sm mx-auto font-medium">
              Click the magical button below to witness a custom-grown rose bloom just for you.
            </p>
          </motion.div>
        )}

        {/* The SVG Flower Container */}
        <div className="relative w-72 h-80 mx-auto flex items-center justify-center my-4">
          <svg viewBox="0 0 200 250" className="w-full h-full drop-shadow-lg">
            
            {/* 1. Stem (drawn upwards from y:220 to y:80) */}
            <AnimatePresence>
              {bloomState !== 'idle' && (
                <motion.path
                  d="M100,220 Q95,150 100,80"
                  fill="none"
                  stroke="#10b981" // emerald-500
                  strokeWidth="6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                />
              )}
            </AnimatePresence>

            {/* 2. Leaves (left and right) */}
            <AnimatePresence>
              {(bloomState === 'leaves' || bloomState === 'bud' || bloomState === 'bloom' || bloomState === 'finished') && (
                <>
                  {/* Left Leaf */}
                  <motion.path
                    d="M98,160 C70,165 60,140 98,140"
                    fill="#059669"
                    stroke="#047857"
                    strokeWidth="1.5"
                    initial={{ scale: 0, opacity: 0, transformOrigin: '98px 160px' }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "backOut" }}
                  />
                  {/* Right Leaf */}
                  <motion.path
                    d="M101,125 C130,130 140,105 101,105"
                    fill="#059669"
                    stroke="#047857"
                    strokeWidth="1.5"
                    initial={{ scale: 0, opacity: 0, transformOrigin: '101px 125px' }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "backOut" }}
                  />
                </>
              )}
            </AnimatePresence>

            {/* 3. The Rose Flower Bloom (positioned around x:100, y:80) */}
            <AnimatePresence>
              {(bloomState === 'bud' || bloomState === 'bloom' || bloomState === 'finished') && (
                <g transform="translate(100, 75)">
                  
                  {/* Outer Sepals (Green base) */}
                  <motion.path
                    d="M-15,0 C-10,15 10,15 15,0 Q0,20 -15,0"
                    fill="#047857"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  />

                  {/* Back outer Petals */}
                  <motion.path
                    d="M-30,-15 C-45,-45 -15,-60 0,-40 C15,-60 45,-45 30,-15 C20,10 -20,10 -30,-15 Z"
                    fill="#e11d48" // rose-600
                    initial={{ scale: 0.2, opacity: 0 }}
                    animate={{ 
                      scale: (bloomState === 'bloom' || bloomState === 'finished') ? 1.15 : 0.65,
                      opacity: 1 
                    }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                  />

                  {/* Middle Petals Left & Right */}
                  <motion.path
                    d="M-25,-5 C-35,-35 -5,-45 -5,-20 C-5,-45 25,-35 15,-5 C10,15 -20,15 -25,-5 Z"
                    fill="#f43f5e" // rose-500
                    initial={{ scale: 0.2, opacity: 0 }}
                    animate={{ 
                      scale: (bloomState === 'bloom' || bloomState === 'finished') ? 1.1 : 0.65,
                      opacity: 1,
                      rotate: (bloomState === 'bloom' || bloomState === 'finished') ? -8 : 0
                    }}
                    transition={{ duration: 1.2, delay: 0.1, ease: "easeOut" }}
                  />

                  {/* Inner Rose Petals */}
                  <motion.path
                    d="M-18,-10 C-22,-25 0,-35 0,-15 C0,-35 22,-25 18,-10 C15,5 -15,5 -18,-10 Z"
                    fill="#fda4af" // pink-300
                    initial={{ scale: 0.1, opacity: 0 }}
                    animate={{ 
                      scale: (bloomState === 'bloom' || bloomState === 'finished') ? 1.05 : 0.6,
                      opacity: 1,
                      rotate: (bloomState === 'bloom' || bloomState === 'finished') ? 12 : 0
                    }}
                    transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
                  />

                  {/* Center Core Swirl */}
                  <motion.path
                    d="M-8,-15 C-5,-25 5,-25 8,-15 C5,-5 -5,-5 -8,-15 Z"
                    fill="#ffe4e6" // rose-100
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ 
                      scale: (bloomState === 'bloom' || bloomState === 'finished') ? 1 : 0.6,
                      opacity: 1 
                    }}
                    transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
                  />
                </g>
              )}
            </AnimatePresence>

          </svg>

          {/* Floating Sparkles during and after bloom */}
          <AnimatePresence>
            {sparkles.map((sp) => (
              <motion.div
                key={sp.id}
                initial={{ opacity: 0, scale: 0, x: 0, y: 10 }}
                animate={{ 
                  opacity: [0, 1, 1, 0], 
                  scale: [0.5, 1.2, 1, 0],
                  x: sp.x,
                  y: sp.y
                }}
                transition={{ 
                  duration: 2.2, 
                  delay: sp.delay, 
                  repeat: Infinity, 
                  repeatDelay: Math.random() * 2 
                }}
                className="absolute text-yellow-400 pointer-events-none"
                style={{ top: '35%', left: '48%' }}
              >
                <Sparkles className="w-4 h-4 fill-amber-300" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Action Button */}
        <div className="mt-4 mb-6">
          <AnimatePresence mode="wait">
            {bloomState === 'idle' && (
              <motion.button
                key="bloom-btn"
                onClick={handleBloom}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="cursor-pointer px-8 py-4 bg-artistic-rose hover:bg-artistic-rose/90 text-white rounded-full font-bold shadow-lg shadow-artistic-rose/30 border-b-4 border-artistic-rose/80 active:border-b-0 active:translate-y-[2px] transition-all flex items-center gap-2 mx-auto"
              >
                <Heart className="w-4 h-4 fill-white text-white animate-pulse" />
                Bloom My Rose 🌹
              </motion.button>
            )}

            {isGrowing && (
              <motion.div
                key="growing-label"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-artistic-rose text-sm font-bold tracking-wider uppercase animate-pulse"
              >
                💖 Growing Love...
              </motion.div>
            )}

            {bloomState === 'finished' && (
              <motion.button
                key="reset-btn"
                onClick={resetBloom}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="cursor-pointer px-5 py-2.5 bg-artistic-pale hover:bg-artistic-pale/80 text-artistic-rose border border-artistic-sweet/80 rounded-full text-xs font-bold flex items-center gap-1.5 mx-auto transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Re-Bloom Rose
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Fading Love Quotes after bloom finishes */}
        <AnimatePresence>
          {bloomState === 'finished' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              transition={{ duration: 1 }}
              className="mt-6 border-t border-artistic-sweet/40 pt-6 px-4"
            >
              <motion.h4
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-lg md:text-xl font-serif text-artistic-rose font-bold mb-4"
              >
                "I Love You More Than Words Can Ever Say ❤️"
              </motion.h4>
              
              <div className="space-y-2 text-artistic-muted text-sm md:text-base font-serif italic max-w-sm mx-auto font-medium">
                {[
                  "You are my favorite person,",
                  "my safest place,",
                  "my biggest happiness,",
                  "and my forever."
                ].map((sentence, sIdx) => (
                  <motion.p
                    key={sentence}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.8 + sIdx * 0.5 }}
                    className="leading-relaxed hover:text-artistic-rose transition-colors"
                  >
                    {sentence}
                  </motion.p>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
