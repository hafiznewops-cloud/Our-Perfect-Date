import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export default function LoveCounter() {
  // Relationship start date: Oct 12, 2022
  const startDate = new Date('2022-10-12T18:00:00');
  
  const [timePassed, setTimePassed] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    function updateCounter() {
      const now = new Date();
      const difference = now.getTime() - startDate.getTime();

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimePassed({ days, hours, minutes, seconds });
    }

    updateCounter();
    const interval = setInterval(updateCounter, 1000);

    return () => clearInterval(interval);
  }, []);

  const counterUnits = [
    { value: timePassed.days, label: 'Days', color: 'from-pink-500 to-rose-500' },
    { value: timePassed.hours, label: 'Hours', color: 'from-rose-400 to-pink-500' },
    { value: timePassed.minutes, label: 'Minutes', color: 'from-pink-400 to-lavender-400' },
    { value: timePassed.seconds, label: 'Seconds', color: 'from-lavender-400 to-rose-400' }
  ];

  return (
    <div id="love-counter" className="flex flex-col items-center">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-8"
      >
        <span className="px-4 py-1.5 bg-artistic-pale border border-artistic-sweet text-artistic-rose rounded-full text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 shadow-sm mb-3">
          <Heart className="w-3 h-3 fill-artistic-rose text-artistic-rose animate-pulse" /> Love Ticker
        </span>
        <h3 className="text-3xl md:text-4xl font-serif text-artistic-cocoa font-bold mb-2">
          Time Spent in Love
        </h3>
        <p className="text-sm text-artistic-muted max-w-md mx-auto font-medium">
          Every second with you is a treasure, adding up to a beautiful lifetime of memories.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 w-full max-w-3xl px-4">
        {counterUnits.map((unit, index) => (
          <motion.div
            key={unit.label}
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="relative overflow-hidden group bg-white/40 backdrop-blur-md rounded-3xl p-6 border border-white/60 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col items-center"
          >
            {/* Ambient decorative glowing circle */}
            <div className={`absolute -right-6 -bottom-6 w-16 h-16 rounded-full bg-gradient-to-br ${unit.color} opacity-10 blur-md group-hover:scale-150 transition-all duration-500`} />
            
            <span className="text-4xl md:text-5xl font-bold font-sans tracking-tight bg-gradient-to-r from-artistic-rose to-artistic-tender bg-clip-text text-transparent drop-shadow-xs">
              {String(unit.value).padStart(2, '0')}
            </span>
            <span className="text-xs md:text-sm font-semibold text-artistic-muted mt-2 tracking-wider uppercase font-bold">
              {unit.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
