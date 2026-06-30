/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { 
  Heart, 
  Music, 
  VolumeX, 
  Volume2, 
  Calendar, 
  Clock, 
  Check, 
  ChevronRight, 
  Gift, 
  Sparkles,
  Utensils,
  ThumbsUp,
  MapPin,
  FileText
} from 'lucide-react';

// Custom Components
import FloatingHearts from './components/FloatingHearts';
import LoveCounter from './components/LoveCounter';
import Reasons from './components/Reasons';
import MemoryWall from './components/MemoryWall';
import LoveButtons, { playSound } from './components/LoveButtons';
import FlowerBloom from './components/FlowerBloom';

// Data & Types
import { FOOD_ITEMS } from './data';
import { FoodItem } from './types';
import { romanticBackgroundMusic } from './utils/music';

export default function App() {
  // Navigation & Progress state
  const [currentChapter, setCurrentChapter] = useState<number>(0); 
  // 0: Hero, 1: Letter, 2: Date Picker, 3: Menu Selection, 4: Magic Buttons, 5: Rose Bloom, 6: Proposal, 7: Eternal Love Portal (Accepted!)

  // Plan State
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedFoods, setSelectedFoods] = useState<string[]>([]);
  
  // UI states
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);
  const [isGiftOpen, setIsGiftOpen] = useState<boolean>(false);
  const [hasCelebrated, setHasCelebrated] = useState<boolean>(false);
  const [proposalAnswer, setProposalAnswer] = useState<string | null>(null);

  // Load from local storage on mount
  useEffect(() => {
    const savedDate = localStorage.getItem('romantic_date');
    const savedTime = localStorage.getItem('romantic_time');
    const savedFoods = localStorage.getItem('romantic_foods');
    const savedAnswer = localStorage.getItem('romantic_proposal_answer');
    const savedChapter = localStorage.getItem('romantic_chapter');

    if (savedDate) setSelectedDate(savedDate);
    if (savedTime) setSelectedTime(savedTime);
    if (savedFoods) setSelectedFoods(JSON.parse(savedFoods));
    if (savedAnswer) {
      setProposalAnswer(savedAnswer);
      setIsGiftOpen(true);
      setCurrentChapter(7); // Jump to accepted portal
    } else if (savedChapter) {
      setCurrentChapter(Number(savedChapter));
    }
  }, []);

  // Save states to local storage
  const savePlan = (date: string, time: string) => {
    setSelectedDate(date);
    setSelectedTime(time);
    localStorage.setItem('romantic_date', date);
    localStorage.setItem('romantic_time', time);
  };

  const handleFoodToggle = (foodId: string) => {
    let updated: string[];
    if (selectedFoods.includes(foodId)) {
      updated = selectedFoods.filter(id => id !== foodId);
    } else {
      updated = [...selectedFoods, foodId];
      // Trigger a small sweet heart-burst confetti on the clicked card
      confetti({
        particleCount: 20,
        scalar: 0.8,
        spread: 45,
        origin: { y: 0.75 },
        colors: ['#ff007f', '#ff66b2', '#ffccd5']
      });
    }
    setSelectedFoods(updated);
    localStorage.setItem('romantic_foods', JSON.stringify(updated));
  };

  const handleNextChapter = (next: number) => {
    setCurrentChapter(next);
    localStorage.setItem('romantic_chapter', String(next));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleMusic = () => {
    const playing = romanticBackgroundMusic.toggle();
    setIsMusicPlaying(playing);
  };

  // Grand celebration when proposal is accepted
  const handleProposalAccept = (answer: string) => {
    setProposalAnswer(answer);
    localStorage.setItem('romantic_proposal_answer', answer);
    handleNextChapter(7);

    // Continuous explosive confetti & hearts celebration
    const duration = 8 * 1000;
    const end = Date.now() + duration;

    // Start background music if not playing
    if (!romanticBackgroundMusic.getIsPlaying()) {
      romanticBackgroundMusic.start();
      setIsMusicPlaying(true);
    }

    (function frame() {
      // Fireworks-like bursts
      confetti({
        particleCount: 6,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#f43f5e', '#ec4899', '#f472b6', '#fb7185', '#ffe4e6']
      });
      confetti({
        particleCount: 6,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#f43f5e', '#ec4899', '#f472b6', '#fb7185', '#ffe4e6']
      });

      // Random center bursts
      if (Math.random() > 0.6) {
        confetti({
          particleCount: 45,
          spread: 80,
          origin: { x: Math.random() * 0.6 + 0.2, y: Math.random() * 0.4 + 0.2 }
        });
      }

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  const resetAllData = () => {
    if (window.confirm('Do you want to reset your dates and plan your journey again? ❤️')) {
      localStorage.clear();
      setSelectedDate('');
      setSelectedTime('');
      setSelectedFoods([]);
      setProposalAnswer(null);
      setIsGiftOpen(false);
      romanticBackgroundMusic.stop();
      setIsMusicPlaying(false);
      setCurrentChapter(0);
    }
  };

  return (
    <div className="relative min-h-screen bg-artistic-bg text-artistic-cocoa font-sans selection:bg-artistic-sweet selection:text-artistic-cocoa overflow-x-hidden pb-12">
      
      {/* Animated-Style Background Elements */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-10 left-[10%] opacity-20 transform rotate-12"><svg width="40" height="40" viewBox="0 0 24 24" fill="#FF8FA3"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg></div>
        <div className="absolute bottom-20 left-[5%] opacity-20 transform -rotate-45"><svg width="30" height="30" viewBox="0 0 24 24" fill="#FF8FA3"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg></div>
        <div className="absolute top-40 right-[15%] opacity-30"><svg width="50" height="50" viewBox="0 0 24 24" fill="#F8C8DC"><path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8.17,20C12.21,20 15.65,17.21 16.63,13.43C17.47,13.82 18.41,14 19.41,14C21.41,14 23.21,12.8 24,11L22.27,10.13C21.78,11.25 20.67,12 19.41,12C18.67,12 18,11.73 17.47,11.27C17.82,10.23 18,9.13 18,8L17,8Z"/></svg></div>
        <div className="absolute top-[70%] right-[10%] opacity-20 transform rotate-90"><svg width="24" height="24" viewBox="0 0 24 24" fill="#FFB7C5"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg></div>
        <div className="absolute top-[15%] right-[2%] pointer-events-none opacity-40 transform rotate-12">
          <svg width="40" height="40" viewBox="0 0 100 100"><path d="M50 0 C70 30 80 50 50 100 C20 50 30 30 50 0" fill="#FFB7C5"/></svg>
        </div>
        <div className="absolute bottom-[10%] left-[25%] pointer-events-none opacity-30 transform -rotate-45 scale-75">
          <svg width="40" height="40" viewBox="0 0 100 100"><path d="M50 0 C70 30 80 50 50 100 C20 50 30 30 50 0" fill="#F8C8DC"/></svg>
        </div>
      </div>

      {/* Infinite Ambient Floating Hearts & Petals (Section 10) */}
      <FloatingHearts />

      {/* Floating Music Controller */}
      <div className="fixed top-4 right-4 z-50">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleMusic}
          className="cursor-pointer p-3.5 rounded-full bg-white/40 backdrop-blur-md border border-white/60 text-artistic-rose hover:text-artistic-rose/80 shadow-md flex items-center justify-center gap-1.5 text-xs font-semibold"
          id="audio-toggle-button"
          title="Romantic Music"
        >
          {isMusicPlaying ? (
            <>
              <Volume2 className="w-4 h-4 animate-bounce text-artistic-rose" />
              <span className="hidden md:inline text-artistic-cocoa font-bold">Playing</span>
            </>
          ) : (
            <>
              <VolumeX className="w-4 h-4 text-artistic-muted" />
              <span className="hidden md:inline text-artistic-muted font-bold">Play Music</span>
            </>
          )}
        </motion.button>
      </div>

      {/* Main Container */}
      <AnimatePresence mode="wait">
        
        {/* CHAPTER 0: Fullscreen Hero Section */}
        {currentChapter === 0 && (
          <motion.div
            key="chapter-hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative min-h-screen flex flex-col items-center justify-center text-center p-4 z-20"
          >
            {/* Glowing ambient background circle */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-artistic-sweet/20 blur-3xl pointer-events-none" />

            <div className="max-w-2xl px-4 relative z-10">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="mb-6"
              >
                <div className="w-20 h-20 bg-artistic-pale border border-artistic-sweet/80 rounded-full flex items-center justify-center text-4xl mx-auto shadow-md animate-pulse">
                  ❤️
                </div>
              </motion.div>

              <motion.h1 
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="text-4xl sm:text-5xl md:text-6xl font-serif text-artistic-cocoa font-bold leading-tight tracking-tight mb-4"
              >
                Every Love Story is Beautiful,<br />
                <span className="bg-gradient-to-r from-artistic-rose to-artistic-tender bg-clip-text text-transparent drop-shadow-xs font-serif italic">
                  But Ours is My Favorite ❤️
                </span>
              </motion.h1>

              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.6 }}
                className="text-artistic-muted font-bold text-base sm:text-lg mb-10 max-w-lg mx-auto"
              >
                Welcome to our private romantic universe. Let's embark on an interactive journey designed to celebrate us and plan our perfect date.
              </motion.p>

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <button
                  onClick={() => {
                    // Start synthesized music
                    if (!romanticBackgroundMusic.getIsPlaying()) {
                      romanticBackgroundMusic.start();
                      setIsMusicPlaying(true);
                    }
                    handleNextChapter(1);
                  }}
                  className="cursor-pointer w-full sm:w-auto px-10 py-4 bg-artistic-rose hover:bg-artistic-rose/90 text-white font-bold rounded-full shadow-lg shadow-artistic-rose/30 border-b-4 border-artistic-rose/80 active:border-b-0 active:translate-y-[2px] transition-all flex items-center justify-center gap-2 text-base"
                >
                  Start Our Journey ❤️
                  <ChevronRight className="w-5 h-5 text-white" />
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* CHAPTER 1: Love Message (The folded letter) */}
        {currentChapter === 1 && (
          <motion.div
            key="chapter-letter"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="min-h-screen flex flex-col items-center justify-center p-4 z-20"
          >
            <div className="w-full max-w-xl bg-white/40 backdrop-blur-md rounded-[32px] p-6 md:p-10 border border-white/60 shadow-2xl relative overflow-hidden">
              {/* Backside seal and watermarks */}
              <div className="absolute top-4 right-4 text-artistic-pale/60 text-8xl font-serif font-bold select-none pointer-events-none">Love</div>
              
              <div className="text-center mb-6">
                <span className="text-3xl">💌</span>
                <h2 className="text-2xl font-serif font-bold text-artistic-cocoa mt-2">A Secret Message for You</h2>
              </div>

              {/* Unfolding Animated Letter Block */}
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                className="bg-[#FDF0F3]/60 backdrop-blur-md rounded-3xl p-6 border border-[#F8C8DC]/60 font-serif italic text-base md:text-lg text-artistic-cocoa leading-relaxed shadow-xs"
              >
                <p className="mb-4">My Love,</p>
                <p className="mb-4">
                  Every moment with you is the happiest chapter of my life. Thank you for making ordinary days feel absolutely extraordinary.
                </p>
                <p>
                  Today, I want to ask you something incredibly special... But first, let us plan our dream rendezvous together.
                </p>
                <p className="mt-6 text-right font-bold text-artistic-rose font-handwritten text-2xl">— Yours Forever ❤️</p>
              </motion.div>

              <div className="mt-8 flex justify-center">
                <button
                  onClick={() => handleNextChapter(2)}
                  className="cursor-pointer px-8 py-4 bg-artistic-rose hover:bg-artistic-rose/90 text-white rounded-full font-bold shadow-lg shadow-artistic-rose/30 border-b-4 border-artistic-rose/80 active:border-b-0 active:translate-y-[2px] transition-all flex items-center gap-1.5"
                >
                  Continue to Plan 💖
                  <ChevronRight className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* CHAPTER 2: Choose Our Date & Time */}
        {currentChapter === 2 && (
          <motion.div
            key="chapter-date"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="min-h-screen flex flex-col items-center justify-center p-4 z-20"
          >
            <div className="w-full max-w-md bg-white/40 backdrop-blur-md rounded-[32px] p-6 md:p-8 border border-white/60 shadow-2xl">
              
              <div className="text-center mb-8">
                <span className="px-3 py-1 bg-artistic-pale border border-artistic-sweet text-artistic-rose rounded-full text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1 mb-2 shadow-xs">
                  <Calendar className="w-3.5 h-3.5" /> Stage 2
                </span>
                <h2 className="text-2xl md:text-3xl font-serif text-artistic-cocoa font-bold">
                  Choose the Perfect Date ❤️
                </h2>
                <p className="text-xs text-artistic-muted font-bold mt-1">Select a comfortable day and time for our special get-together.</p>
              </div>

              {/* Form Inputs */}
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-artistic-muted uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-artistic-rose" /> Choose Date
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    min={new Date().toISOString().split('T')[0]} // prevent past dates
                    onChange={(e) => savePlan(e.target.value, selectedTime)}
                    className="w-full px-4 py-3 rounded-2xl border border-artistic-sweet bg-white/60 focus:border-artistic-rose focus:ring-1 focus:ring-artistic-rose focus:outline-none text-artistic-cocoa font-semibold transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-artistic-muted uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-artistic-rose" /> Choose Time
                  </label>
                  <input
                    type="time"
                    value={selectedTime}
                    onChange={(e) => savePlan(selectedDate, e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border border-artistic-sweet bg-white/60 focus:border-artistic-rose focus:ring-1 focus:ring-artistic-rose focus:outline-none text-artistic-cocoa font-semibold transition-colors"
                  />
                </div>
              </div>

              {/* Guidance Message */}
              <AnimatePresence>
                {selectedDate && selectedTime && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-6 p-4 bg-emerald-50/80 border border-emerald-100 text-emerald-800 rounded-2xl text-xs text-center font-bold flex items-center justify-center gap-1.5"
                  >
                    <Check className="w-4 h-4 text-emerald-600" /> Saved! Date locked for: {selectedDate} at {selectedTime}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-8 flex gap-4">
                <button
                  onClick={() => handleNextChapter(1)}
                  className="cursor-pointer flex-1 py-3 bg-artistic-pale hover:bg-artistic-pale/80 text-artistic-rose border border-artistic-sweet/80 font-bold rounded-2xl text-sm transition-colors text-center"
                >
                  Back
                </button>
                <button
                  disabled={!selectedDate || !selectedTime}
                  onClick={() => handleNextChapter(3)}
                  className="cursor-pointer flex-1 py-3 bg-artistic-rose disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-2xl text-sm shadow-md shadow-artistic-rose/10 border-b-4 border-artistic-rose/80 active:border-b-0 active:translate-y-[2px] hover:shadow-lg flex items-center justify-center gap-1 transition-all"
                >
                  Next: Choose Menu
                  <ChevronRight className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* CHAPTER 3: Choose What You Want to Eat */}
        {currentChapter === 3 && (
          <motion.div
            key="chapter-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen py-16 px-4 z-20 relative max-w-5xl mx-auto"
          >
            <div className="text-center mb-12">
              <span className="px-3 py-1 bg-artistic-pale border border-artistic-sweet text-artistic-rose rounded-full text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1 mb-2 shadow-xs">
                <Utensils className="w-3.5 h-3.5" /> Stage 3
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-artistic-cocoa font-bold">
                Choose What You Want to Eat 🍕🍰
              </h2>
              <p className="text-sm text-artistic-muted max-w-md mx-auto mt-2 font-medium">
                Select your favorite foods, desserts, and drinks. Tap on any card to flip it, read details, and add it to our perfect date menu!
              </p>
            </div>

            {/* Food Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12">
              {FOOD_ITEMS.map((food) => {
                const isSelected = selectedFoods.includes(food.id);
                return (
                  <motion.div
                    key={food.id}
                    onClick={() => handleFoodToggle(food.id)}
                    whileHover={{ scale: 1.02 }}
                    className="h-44 cursor-pointer [perspective:1000px] group"
                    id={`food-card-${food.id}`}
                  >
                    <div className={`relative w-full h-full transition-all duration-500 [transform-style:preserve-3d] rounded-2xl border ${
                      isSelected ? 'border-artistic-rose shadow-lg shadow-artistic-rose/15' : 'border-artistic-sweet bg-white/40 backdrop-blur-md'
                    } ${isSelected ? '[transform:rotateY(180deg)]' : ''}`}>
                      
                      {/* Front Side */}
                      <div className="absolute inset-0 w-full h-full rounded-2xl p-4 flex items-center gap-4 [backface-visibility:hidden]">
                        <div className="w-20 h-20 rounded-xl overflow-hidden bg-artistic-pale flex-shrink-0 relative border border-artistic-sweet/30">
                          <img 
                            src={food.image} 
                            alt={food.name} 
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover" 
                          />
                          <div className="absolute inset-0 bg-slate-900/10 flex items-center justify-center text-3xl">
                            {food.emoji}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="text-xxs font-bold uppercase tracking-wider text-artistic-rose bg-artistic-pale border border-artistic-sweet/40 px-1.5 py-0.5 rounded-sm">
                            {food.category}
                          </span>
                          <h4 className="text-base font-bold text-artistic-cocoa mt-1">{food.name}</h4>
                          <p className="text-xxs text-artistic-muted line-clamp-2 mt-1 font-medium">{food.description}</p>
                        </div>
                      </div>

                      {/* Back Side (Selected/Flipped) */}
                      <div className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-artistic-rose to-artistic-tender p-4 flex flex-col items-center justify-center text-center text-white [transform:rotateY(180deg)] [backface-visibility:hidden]">
                        <Heart className="w-8 h-8 fill-white animate-pulse text-white mb-1" />
                        <h4 className="text-base font-serif font-bold">{food.name}</h4>
                        <p className="text-xxs text-rose-50 mt-1">Added to our menu!</p>
                      </div>

                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Menu summary counter */}
            <div className="bg-white/40 backdrop-blur-md rounded-2xl p-4 border border-artistic-sweet text-center max-w-sm mx-auto mb-10 shadow-xs">
              <span className="text-sm text-artistic-cocoa font-bold">
                Menu selection: <span className="text-artistic-rose text-base font-bold">{selectedFoods.length}</span> items chosen
              </span>
            </div>

            {/* Bottom Actions */}
            <div className="flex justify-between gap-6 max-w-sm mx-auto">
              <button
                onClick={() => handleNextChapter(2)}
                className="cursor-pointer flex-1 py-3 bg-artistic-pale hover:bg-artistic-pale/80 text-artistic-rose border border-artistic-sweet/80 font-bold rounded-2xl text-sm transition-colors text-center"
              >
                Back
              </button>
              <button
                disabled={selectedFoods.length === 0}
                onClick={() => handleNextChapter(4)}
                className="cursor-pointer flex-1 py-3 bg-artistic-rose disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-2xl text-sm shadow-md shadow-artistic-rose/10 border-b-4 border-artistic-rose/80 active:border-b-0 active:translate-y-[2px] flex items-center justify-center gap-1 transition-all"
              >
                Next: Magic Spells
                <ChevronRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </motion.div>
        )}

        {/* CHAPTER 4: Magical Love Buttons */}
        {currentChapter === 4 && (
          <motion.div
            key="chapter-magic"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="min-h-screen py-16 px-4 z-20 max-w-5xl mx-auto"
          >
            {/* The main widget */}
            <LoveButtons onTriggerBloom={() => {}} />

            {/* Bottom Actions */}
            <div className="mt-12 flex justify-between gap-6 max-w-sm mx-auto">
              <button
                onClick={() => handleNextChapter(3)}
                className="cursor-pointer flex-1 py-3 bg-artistic-pale hover:bg-artistic-pale/80 text-artistic-rose border border-artistic-sweet/80 font-bold rounded-2xl text-sm transition-colors text-center"
              >
                Back
              </button>
              <button
                onClick={() => handleNextChapter(5)}
                className="cursor-pointer flex-1 py-3 bg-artistic-rose text-white font-bold rounded-2xl text-sm shadow-md shadow-artistic-rose/10 border-b-4 border-artistic-rose/80 active:border-b-0 active:translate-y-[2px] flex items-center justify-center gap-1 transition-all"
              >
                Next: Flower Bloom
                <ChevronRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </motion.div>
        )}

        {/* CHAPTER 5: The Sacred Rose Bloom */}
        {currentChapter === 5 && (
          <motion.div
            key="chapter-bloom"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            id="bloom-experience-section"
            className="min-h-screen py-16 px-4 z-20 max-w-xl mx-auto flex flex-col justify-center"
          >
            {/* Bloom component */}
            <FlowerBloom />

            {/* Bottom Actions */}
            <div className="mt-10 flex justify-between gap-6 w-full max-w-xs mx-auto">
              <button
                onClick={() => handleNextChapter(4)}
                className="cursor-pointer flex-1 py-3 bg-artistic-pale hover:bg-artistic-pale/80 text-artistic-rose border border-artistic-sweet/80 font-bold rounded-xl text-xs transition-colors text-center"
              >
                Back
              </button>
              <button
                onClick={() => handleNextChapter(6)}
                className="cursor-pointer flex-1 py-3 bg-artistic-rose text-white font-bold rounded-xl text-xs shadow-md border-b-4 border-artistic-rose/80 active:border-b-0 active:translate-y-[2px] transition-all flex items-center justify-center gap-1"
              >
                Next: Final Surprise
                <ChevronRight className="w-3.5 h-3.5 text-white" />
              </button>
            </div>
          </motion.div>
        )}

        {/* CHAPTER 6: Proposal Box & Question */}
        {currentChapter === 6 && (
          <motion.div
            key="chapter-proposal"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="min-h-screen flex flex-col items-center justify-center p-4 z-20"
          >
            <div className="w-full max-w-lg bg-white/40 backdrop-blur-md rounded-[32px] p-8 md:p-12 border border-white/60 shadow-2xl text-center relative overflow-hidden">
              
              <AnimatePresence mode="wait">
                {!isGiftOpen ? (
                  <motion.div
                    key="gift-closed"
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="space-y-6"
                  >
                    <span className="px-4 py-1.5 bg-artistic-pale border border-artistic-sweet text-artistic-rose rounded-full text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 shadow-xs mb-2">
                      🎁 Section 6: Special Gift
                    </span>
                    <h2 className="text-3xl font-serif text-artistic-cocoa font-bold">I Have a Final Surprise...</h2>
                    <p className="text-sm text-artistic-muted font-bold max-w-xs mx-auto">
                      Click the glowing romantic gift box below to reveal my absolute most important question.
                    </p>

                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 2 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => {
                        playSound('chime');
                        setIsGiftOpen(true);
                      }}
                      className="cursor-pointer w-48 h-48 mx-auto bg-gradient-to-br from-artistic-pale to-artistic-sweet/40 border border-artistic-sweet shadow-lg rounded-[32px] flex items-center justify-center text-7xl relative group animate-bounce"
                    >
                      {/* Ribbon decoration */}
                      <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-4 bg-artistic-rose opacity-85" />
                      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-4 bg-artistic-rose opacity-85" />
                      <span className="z-10 group-hover:scale-125 transition-transform duration-300 select-none">🎁</span>
                    </motion.div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="gift-opened"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                  >
                    <div className="text-4xl animate-pulse">💝</div>
                    <h3 className="text-lg font-bold text-artistic-rose tracking-wider uppercase font-serif">I Have One Final Question...</h3>
                    
                    {/* Glowing proposal card */}
                    <div className="p-6 bg-gradient-to-tr from-artistic-rose to-artistic-tender rounded-[32px] text-white shadow-xl shadow-artistic-rose/20 relative overflow-hidden">
                      <div className="absolute top-2 right-2 text-white/5 text-8xl font-serif select-none">Love</div>
                      <h4 className="text-3xl md:text-4xl font-serif font-bold tracking-tight">
                        Will You Go On A Date With Me?
                      </h4>
                    </div>

                    {/* Proposal Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-xs mx-auto">
                      <motion.button
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleProposalAccept('YES')}
                        className="cursor-pointer w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl border-b-4 border-emerald-600/80 active:border-b-0 active:translate-y-[2px] transition-all flex items-center justify-center gap-2"
                      >
                        ❤️ YES!
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleProposalAccept('OF COURSE')}
                        className="cursor-pointer w-full py-4 bg-artistic-rose hover:bg-artistic-rose/90 text-white font-bold rounded-2xl border-b-4 border-artistic-rose/80 active:border-b-0 active:translate-y-[2px] transition-all flex items-center justify-center gap-2"
                      >
                        🥺 OF COURSE
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </motion.div>
        )}

        {/* CHAPTER 7: The Grand Unlocking (Eternal Love Portal!) */}
        {currentChapter === 7 && (
          <motion.div
            key="chapter-celebration"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-20"
          >
            {/* 1. Splash Acceptance Card */}
            <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, type: 'spring' }}
                className="max-w-2xl bg-white/95 backdrop-blur-md rounded-[32px] p-8 md:p-12 border border-artistic-sweet shadow-2xl relative overflow-hidden"
              >
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-artistic-rose to-artistic-tender opacity-10 rounded-full blur-xl pointer-events-none" />
                
                <div className="w-24 h-24 bg-artistic-pale border border-artistic-sweet/60 rounded-full flex items-center justify-center text-5xl mx-auto shadow-md mb-6 animate-bounce">
                  💖
                </div>

                <h2 className="text-4xl sm:text-5xl font-serif text-artistic-rose font-bold mb-4 drop-shadow-xxs">
                  I Knew You'd Say Yes ❤️
                </h2>
                
                <p className="text-artistic-muted font-serif italic text-base sm:text-lg leading-relaxed max-w-md mx-auto mb-8 font-medium">
                  "Our journey has just begun, and my heart is completely full. Here is our perfect date roadmap that we created together!"
                </p>

                {/* Date Selection Summary Card Receipt */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="bg-artistic-pale/60 backdrop-blur-md rounded-[24px] p-6 border border-artistic-sweet/80 text-left space-y-4 shadow-xs"
                >
                  <h3 className="text-xs font-bold text-artistic-muted uppercase tracking-wider border-b border-artistic-sweet/40 pb-2 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-artistic-rose" /> Our Perfect Date Plan
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-artistic-cocoa font-medium">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-xl border border-artistic-sweet/40 flex items-center justify-center text-artistic-rose shadow-xxs">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xxs font-bold text-artistic-muted uppercase">Selected Date</p>
                        <p className="text-sm font-bold text-artistic-cocoa">{selectedDate || "Unscheduled"}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-xl border border-artistic-sweet/40 flex items-center justify-center text-artistic-rose shadow-xxs">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xxs font-bold text-artistic-muted uppercase">Selected Time</p>
                        <p className="text-sm font-bold text-artistic-cocoa">{selectedTime || "Unscheduled"}</p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-artistic-sweet/40 pt-3">
                    <p className="text-xxs font-bold text-artistic-muted uppercase mb-1.5 flex items-center gap-1">
                      🍴 Chosen Romantic Menu
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedFoods.map((id) => {
                        const item = FOOD_ITEMS.find((f) => f.id === id);
                        return item ? (
                          <span
                            key={id}
                            className="bg-white border border-artistic-sweet text-artistic-cocoa px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-xxs"
                          >
                            <span>{item.emoji}</span>
                            <span>{item.name}</span>
                          </span>
                        ) : null;
                      })}
                      {selectedFoods.length === 0 && (
                        <span className="text-xs text-artistic-muted italic">No menu selected yet</span>
                      )}
                    </div>
                  </div>
                </motion.div>

                {/* Reset button to retry */}
                <div className="mt-8 flex justify-center gap-4">
                  <button
                    onClick={() => {
                      // Trigger another celebration burst on click
                      confetti({
                        particleCount: 100,
                        spread: 70,
                        origin: { y: 0.6 }
                      });
                    }}
                    className="cursor-pointer px-6 py-3.5 bg-artistic-rose text-white text-xs font-bold rounded-full shadow-lg shadow-artistic-rose/20 border-b-4 border-artistic-rose/80 active:border-b-0 active:translate-y-[2px] transition-all flex items-center gap-1"
                  >
                    <Sparkles className="w-3.5 h-3.5 fill-white" /> Show Confetti!
                  </button>
                  
                  <button
                    onClick={resetAllData}
                    className="cursor-pointer px-5 py-3 bg-artistic-pale hover:bg-artistic-pale/80 text-artistic-rose border border-artistic-sweet/80 text-xs font-bold rounded-full transition-all"
                  >
                    Reset Journey
                  </button>
                </div>

                {/* Scroll Down Hint */}
                <div className="mt-10 animate-bounce text-artistic-muted text-xs font-bold uppercase tracking-wider flex flex-col items-center gap-1">
                  <span>Scroll Down to Discover Our World</span>
                  <span>👇</span>
                </div>
              </motion.div>
            </div>

            {/* 2. Unlocked Full Tribute Portal (Tribute Sections) */}
            <div className="max-w-6xl mx-auto px-4 space-y-24 mt-8 pb-20">
              
              {/* SECTION 8: Live Love Counter */}
              <motion.section 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="bg-white/40 backdrop-blur-md p-8 rounded-[32px] border border-white/60 shadow-md"
              >
                <LoveCounter />
              </motion.section>

              {/* SECTION 7: Memory Wall */}
              <motion.section 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                <MemoryWall />
              </motion.section>

              {/* SECTION 9: Reasons Why I Love You */}
              <motion.section 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                <Reasons />
              </motion.section>

              {/* Magical Buttons (Always accessible inside portal for replay) */}
              <motion.section 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="bg-white/40 backdrop-blur-md p-8 rounded-[32px] border border-white/60 shadow-md"
              >
                <LoveButtons onTriggerBloom={() => {}} />
              </motion.section>

              {/* Bloom Flower Experience (Always accessible inside portal for replay) */}
              <motion.section 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                <FlowerBloom />
              </motion.section>

            </div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* Footer (always present) */}
      <footer className="mt-20 border-t border-artistic-sweet/30 pt-8 text-center relative z-20">
        <p className="text-sm text-artistic-rose font-serif flex items-center justify-center gap-1 font-bold">
          Made with endless love ❤️
        </p>
        <p className="text-xxs text-artistic-muted font-bold tracking-wide mt-1">
          Our Perfect Date Proposal Portal © 2026
        </p>
      </footer>

    </div>
  );
}
