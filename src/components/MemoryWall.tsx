import { motion } from 'motion/react';
import { MEMORY_CARDS } from '../data';
import { Camera, Heart } from 'lucide-react';

export default function MemoryWall() {
  const rotations = ['-rotate-2', 'rotate-2', '-rotate-1', 'rotate-1', '-rotate-3', 'rotate-3'];

  return (
    <div id="memory-wall" className="py-8">
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <span className="px-4 py-1.5 bg-artistic-pale border border-artistic-sweet text-artistic-rose rounded-full text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 shadow-sm mb-3">
          <Camera className="w-3 h-3 text-artistic-rose" /> Captured Moments
        </span>
        <h3 className="text-3xl md:text-4xl font-serif text-artistic-cocoa font-bold mb-3">
          Our Memory Wall
        </h3>
        <p className="text-sm text-artistic-muted max-w-md mx-auto font-medium">
          A visual diary of our laughter, adventures, and quiet moments that define our love.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        {MEMORY_CARDS.map((card, index) => {
          // Staggered floating delays to create an organic, waving aesthetic
          const floatDelay = index * 0.4;
          const floatDuration = 4 + (index % 3);
          const rotationClass = rotations[index % rotations.length];

          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
              className="relative"
            >
              <motion.div
                animate={{
                  y: [0, -10, 0]
                }}
                transition={{
                  duration: floatDuration,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut',
                  delay: floatDelay
                }}
                className={`group relative overflow-hidden bg-white p-4 pb-6 rounded-sm shadow-xl hover:shadow-2xl border-4 border-white/90 hover:border-artistic-sweet transition-all duration-300 transform ${rotationClass} hover:rotate-0 hover:scale-[1.03]`}
              >
                {/* Image Container with Zoom */}
                <div className="relative aspect-4/3 overflow-hidden rounded-md bg-slate-100">
                  <img
                    src={card.imageUrl}
                    alt={card.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  {/* Hearts overlay when hovering */}
                  <div className="absolute inset-0 bg-gradient-to-t from-rose-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div className="flex items-center gap-1.5 text-white bg-artistic-rose/95 backdrop-blur-xs px-2.5 py-1 rounded-full text-xs font-semibold">
                      <Heart className="w-3.5 h-3.5 fill-white text-white" /> Precious Memory
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="pt-4 px-1 pb-1">
                  <div className="flex items-center justify-between mb-1.5">
                    <h4 className="text-lg font-serif font-bold text-artistic-cocoa group-hover:text-artistic-rose transition-colors duration-200">
                      {card.title}
                    </h4>
                    <span className="text-xxs font-bold uppercase tracking-wider text-artistic-rose bg-artistic-pale border border-artistic-sweet/40 px-2 py-0.5 rounded-sm">
                      {card.date}
                    </span>
                  </div>
                  <p className="text-xs text-artistic-muted leading-relaxed font-sans font-medium">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
