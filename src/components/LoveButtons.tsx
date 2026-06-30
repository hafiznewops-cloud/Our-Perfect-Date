import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Sparkles, Heart, Gift, Mail, Star, Smile, Flower, RefreshCw } from 'lucide-react';
import { LOVE_BUTTONS } from '../data';
import { LoveButtonConfig } from '../types';

// Web Audio API Synthesizer for premium sound effects
export function playSound(type: 'sparkle' | 'bubble' | 'chime' | 'soft-pop' | 'star-gaze') {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'sparkle') {
      // High-pitched crystal sparkle sound
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1760, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } else if (type === 'bubble') {
      // Soft bubble pop
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(300, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } else if (type === 'chime') {
      // Dreamy wind chime
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.exponentialRampToValueAtTime(1046.5, ctx.currentTime + 0.5);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } else if (type === 'soft-pop') {
      // Warm virtual hug pop
      osc.type = 'sine';
      osc.frequency.setValueAtTime(261.63, ctx.currentTime); // C4
      osc.frequency.exponentialRampToValueAtTime(130.81, ctx.currentTime + 0.4);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } else {
      // Shooting star sweep
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.8);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
      osc.start();
      osc.stop(ctx.currentTime + 0.8);
    }
  } catch (e) {
    // Audio block by browser fallback
  }
}

export default function LoveButtons({ onTriggerBloom }: { onTriggerBloom: () => void }) {
  const [activeNote, setActiveNote] = useState<string | null>(null);
  
  // Custom screen animation state
  const [butterflies, setButterflies] = useState<{ id: number; x: number; y: number; delay: number; color: string }[]>([]);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number; size: number }[]>([]);
  const [balloons, setBalloons] = useState<{ id: number; x: number; color: string; emoji: string }[]>([]);
  const [stars, setStars] = useState<{ id: number; top: number; left: number }[]>([]);

  const handleButtonClick = (btn: LoveButtonConfig) => {
    switch (btn.effect) {
      case 'bloom':
        playSound('chime');
        onTriggerBloom();
        // Smoothly scroll down to Bloom Flower experience (Section 5)
        const bloomSection = document.getElementById('bloom-experience-section');
        if (bloomSection) {
          bloomSection.scrollIntoView({ behavior: 'smooth' });
        }
        break;

      case 'confetti':
        playSound('sparkle');
        // Canvas Confetti explosive colorful cascade
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#ff007f', '#ff66b2', '#ffccd5', '#ffe4e6', '#ff4d4d']
        });
        break;

      case 'petals':
        playSound('chime');
        // Soft cherry blossom shower confetti
        const end = Date.now() + 1.5 * 1000;
        const petalColors = ['#fda4af', '#fecdd3', '#fff1f2', '#f472b6'];
        (function frame() {
          confetti({
            particleCount: 4,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: petalColors
          });
          confetti({
            particleCount: 4,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: petalColors
          });

          if (Date.now() < end) {
            requestAnimationFrame(frame);
          }
        }());
        break;

      case 'hearts':
        playSound('bubble');
        // Spawn cascading HTML floating hearts on screen
        const newHearts = Array.from({ length: 15 }).map((_, i) => ({
          id: Date.now() + i,
          x: Math.random() * 80 + 10, // viewport percentage
          y: Math.random() * 40 + 50, // bottom viewport percentage
          size: Math.random() * 24 + 16,
        }));
        setHearts(newHearts);
        setTimeout(() => setHearts([]), 4000);
        break;

      case 'butterflies':
        playSound('chime');
        // Release flying butterflies on the screen
        const colors = ['#38bdf8', '#818cf8', '#f472b6', '#fb7185', '#34d399'];
        const newButterflies = Array.from({ length: 12 }).map((_, i) => ({
          id: Date.now() + i,
          x: Math.random() * 80 + 10,
          y: Math.random() * 30 + 70,
          delay: Math.random() * 0.8,
          color: colors[i % colors.length]
        }));
        setButterflies(newButterflies);
        setTimeout(() => setButterflies([]), 5000);
        break;

      case 'balloons':
        playSound('bubble');
        // Release balloons from the bottom of the screen
        const balloonEmojis = ['🎈', '🎁', '💖', '💝', '✨'];
        const balloonColors = [
          'bg-red-400', 'bg-pink-400', 'bg-rose-400', 'bg-purple-400', 'bg-amber-400'
        ];
        const newBalloons = Array.from({ length: 10 }).map((_, i) => ({
          id: Date.now() + i,
          x: Math.random() * 90 + 5, // Left position percentage
          color: balloonColors[i % balloonColors.length],
          emoji: balloonEmojis[i % balloonEmojis.length]
        }));
        setBalloons(newBalloons);
        setTimeout(() => setBalloons([]), 6000);
        break;

      case 'stars':
        playSound('star-gaze');
        // Surprise: Shower stars and spark dynamic custom confetti
        confetti({
          particleCount: 120,
          spread: 120,
          origin: { y: 0.3 },
          colors: ['#fbbf24', '#f59e0b', '#38bdf8', '#fb7185']
        });
        const newStars = Array.from({ length: 15 }).map((_, i) => ({
          id: Date.now() + i,
          top: Math.random() * 60 + 10,
          left: Math.random() * 80 + 10
        }));
        setStars(newStars);
        setTimeout(() => setStars([]), 3500);
        break;

      case 'sparkles':
        playSound('sparkle');
        // Sparkle burst confetti
        confetti({
          particleCount: 80,
          scalar: 1.2,
          angle: 90,
          spread: 360,
          origin: { y: 0.5 },
          colors: ['#fbbf24', '#fffbeb', '#fef08a', '#eab308']
        });
        break;

      case 'notes':
        playSound('chime');
        const romanticNotes = [
          "You are the perfect ingredient to my happy life ❤️",
          "My love for you grows with every tick of the clock.",
          "Meeting you was like listening to my favorite song for the first time.",
          "I wish I could turn back time so I could love you even longer.",
          "You are my favorite notification in a busy day 💌",
          "No matter where I go, the path always leads back to your arms."
        ];
        setActiveNote(romanticNotes[Math.floor(Math.random() * romanticNotes.length)]);
        break;

      case 'ripple':
        playSound('soft-pop');
        // Virtual hug: triggers heart burst confetti centered on screen
        confetti({
          particleCount: 75,
          angle: 60,
          spread: 55,
          origin: { x: 0.2, y: 0.5 }
        });
        confetti({
          particleCount: 75,
          angle: 120,
          spread: 55,
          origin: { x: 0.8, y: 0.5 }
        });
        // Sparkle message
        setActiveNote("Sending you a warm, cozy, super-tight virtual hug! Feel the heartbeat ❤️");
        break;
    }
  };

  const renderIcon = (name: string) => {
    switch (name) {
      case 'flower': return <Flower className="w-4 h-4" />;
      case 'sparkles': return <Sparkles className="w-4 h-4 animate-pulse" />;
      case 'heart': return <Heart className="w-4 h-4 fill-white" />;
      case 'gift': return <Gift className="w-4 h-4" />;
      case 'package': return <Gift className="w-4 h-4" />;
      case 'mail': return <Mail className="w-4 h-4" />;
      case 'star': return <Star className="w-4 h-4" />;
      case 'smile': return <Smile className="w-4 h-4" />;
      default: return <Heart className="w-4 h-4" />;
    }
  };

  return (
    <div id="love-buttons-section" className="relative py-8">
      
      {/* Title */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-10"
      >
        <span className="px-4 py-1.5 bg-artistic-pale border border-artistic-sweet text-artistic-rose rounded-full text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 shadow-sm mb-3">
          <Sparkles className="w-3 h-3 text-artistic-rose fill-artistic-pale" /> Interactive Love
        </span>
        <h3 className="text-3xl md:text-4xl font-serif text-artistic-cocoa font-bold mb-3">
          Magical Love Buttons
        </h3>
        <p className="text-sm text-artistic-muted max-w-md mx-auto font-medium">
          Tap each magical button to release premium romantic spells and witness lovely surprises across your screen!
        </p>
      </motion.div>

      {/* Grid of Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto px-4 relative z-20">
        {LOVE_BUTTONS.map((btn, index) => (
          <motion.button
            key={btn.id}
            onClick={() => handleButtonClick(btn)}
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className={`cursor-pointer overflow-hidden p-4 rounded-2xl bg-gradient-to-br ${btn.color} text-white font-medium flex flex-col items-center justify-center text-center shadow-md hover:shadow-lg transition-all duration-300 relative group h-28`}
          >
            {/* Soft backdrop glow on hover */}
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            
            <span className="text-3xl mb-2 group-hover:scale-125 transition-transform duration-300 block select-none">
              {btn.emoji}
            </span>
            <span className="text-xs font-bold font-sans tracking-wide leading-tight">
              {btn.label}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Screen Effects Portals */}
      
      {/* 1. Floating Hearts */}
      <AnimatePresence>
        {hearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{ opacity: 0, scale: 0, y: 0, x: 0 }}
            animate={{ 
              opacity: [0, 1, 1, 0], 
              scale: [0.5, 1.3, 1, 0],
              y: -500,
              x: Math.sin(h.id) * 60
            }}
            transition={{ duration: 3.5, ease: 'easeOut' }}
            className="fixed pointer-events-none z-50 text-rose-500 select-none"
            style={{ 
              left: `${h.x}vw`, 
              bottom: `${h.y}vh`, 
              fontSize: `${h.size}px` 
            }}
          >
            ❤️
          </motion.div>
        ))}
      </AnimatePresence>

      {/* 2. Flying Butterflies */}
      <AnimatePresence>
        {butterflies.map((bf) => (
          <motion.div
            key={bf.id}
            initial={{ opacity: 0, x: -50, y: 100, scale: 0.3 }}
            animate={{ 
              opacity: [0, 1, 1, 0],
              scale: [0.5, 1, 1.2, 0.5],
              x: [0, 200, 400, 600],
              y: [-100, -250, -400, -550]
            }}
            transition={{ duration: 4.8, delay: bf.delay, ease: 'easeInOut' }}
            className="fixed pointer-events-none z-50 select-none"
            style={{ 
              left: `${bf.x}vw`, 
              top: `${bf.y}vh`,
              color: bf.color
            }}
          >
            <svg viewBox="0 0 512 512" className="w-8 h-8 fill-current animate-pulse">
              <path d="M432 192c-6.1-23.4-19.4-44.5-37.5-59.5 5.5-23.7 3.5-49.1-5.7-71.3-4.1-9.9-14-15.6-24.3-13.8L320 56c-13.3-18.7-32.9-32.5-55.5-38.6-10.4-2.8-21 .9-25.1 11L216 80c-25-3.3-50.6 2.6-71.3 16.7L100 64c-8.9-5.9-20.8-4-27.5 4.3l-24 32c-15.5 20.7-22.1 46.8-18.5 72.3C12.3 189.9 0 209.6 0 232c0 23 12.9 43.1 31.9 53.6-2.5 19.5-.7 39.5 5.2 58.1l24.3 13.8c11 6.2 24.8 1.4 30.1-10.7l16-36.6c20.3 14 45.1 19.4 69.4 15.5l14 42.1c4.1 12.3 17.5 18.8 29.8 14.6l32-10.7c22 17.1 49.3 25.8 76.6 24l22.4 44.8c5.4 10.7 18.2 15.4 29.3 10.7l48-20c18.5-7.7 33.7-21.7 42.9-39.4 18.7-10.2 31.2-30 31.2-52.8 0-18.3-8.1-34.8-20.9-45.9z" />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* 3. Floating Balloons */}
      <AnimatePresence>
        {balloons.map((b) => (
          <motion.div
            key={b.id}
            initial={{ y: '100vh', opacity: 0, rotate: 0 }}
            animate={{ 
              y: '-120vh', 
              opacity: [0, 1, 1, 0],
              x: Math.sin(b.id) * 80,
              rotate: [0, 15, -15, 0]
            }}
            transition={{ duration: 5.8, ease: 'easeOut' }}
            className={`fixed pointer-events-none z-50 p-4 rounded-full flex items-center justify-center shadow-lg ${b.color} text-2xl select-none`}
            style={{ left: `${b.x}vw` }}
          >
            {b.emoji}
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-0.5 h-12 bg-gray-300 opacity-60" />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* 4. Sparkles / Stars surprise */}
      <AnimatePresence>
        {stars.map((s) => (
          <motion.div
            key={s.id}
            initial={{ scale: 0, opacity: 0, rotate: 0 }}
            animate={{ 
              scale: [0, 1.5, 1, 0], 
              opacity: [0, 1, 1, 0], 
              rotate: 360 
            }}
            transition={{ duration: 2 }}
            className="fixed pointer-events-none z-50 text-amber-300 text-3xl select-none"
            style={{ top: `${s.top}vh`, left: `${s.left}vw` }}
          >
            ⭐
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Note modal when note is opened */}
      <AnimatePresence>
        {activeNote && (
          <div className="fixed inset-0 bg-[#5D4037]/20 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              className="bg-white/95 backdrop-blur-md rounded-[32px] p-8 max-w-md w-full border border-artistic-sweet shadow-2xl relative overflow-hidden text-center"
            >
              {/* Decorative background hearts */}
              <div className="absolute top-2 right-4 text-artistic-pale/90 text-7xl font-bold font-serif select-none pointer-events-none">❤️</div>
              
              <div className="w-16 h-16 bg-artistic-pale border border-artistic-sweet/40 rounded-full flex items-center justify-center text-3xl mx-auto mb-4 animate-bounce">
                💌
              </div>
              
              <h4 className="text-xl font-serif font-bold text-artistic-cocoa mb-2">Message for You</h4>
              <p className="text-artistic-muted font-serif italic text-base leading-relaxed my-4 px-2 font-medium">
                "{activeNote}"
              </p>
              
              <button
                onClick={() => setActiveNote(null)}
                className="mt-4 px-8 py-3 bg-artistic-rose text-white font-bold rounded-full shadow-lg shadow-artistic-rose/30 border-b-4 border-artistic-rose/80 active:border-b-0 active:translate-y-[2px] transition-all cursor-pointer"
              >
                Close with Love ❤️
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
