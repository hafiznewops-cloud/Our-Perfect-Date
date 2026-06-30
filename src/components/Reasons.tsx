import { motion } from 'motion/react';
import { REASON_CARDS } from '../data';
import { Heart } from 'lucide-react';

export default function Reasons() {
  return (
    <div id="reasons-why-i-love-you" className="py-8">
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <span className="px-4 py-1.5 bg-artistic-pale border border-artistic-sweet text-artistic-rose rounded-full text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 shadow-sm mb-3">
          <Heart className="w-3 h-3 fill-artistic-rose text-artistic-rose animate-pulse" /> Why You Are My Everything
        </span>
        <h3 className="text-3xl md:text-4xl font-serif text-artistic-cocoa font-bold mb-3">
          Reasons Why I Love You
        </h3>
        <p className="text-sm text-artistic-muted max-w-md mx-auto font-medium">
          Hover or tap on each card to discover the little details that make me fall in love with you all over again.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto px-4">
        {REASON_CARDS.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="h-64 cursor-pointer group [perspective:1000px]"
          >
            {/* Inner Container holding Front and Back */}
            <div className="relative w-full h-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] shadow-xl rounded-3xl border border-artistic-sweet">
              
              {/* Front Side */}
              <div className="absolute inset-0 w-full h-full rounded-3xl bg-white/50 backdrop-blur-md p-6 flex flex-col items-center justify-center text-center [backface-visibility:hidden]">
                <div className="w-16 h-16 rounded-full bg-artistic-pale flex items-center justify-center text-3xl mb-4 shadow-sm group-hover:scale-110 transition-transform duration-300 border border-artistic-sweet/50">
                  {card.emoji}
                </div>
                <h4 className="text-xl font-serif font-bold text-artistic-cocoa mb-2">
                  {card.title}
                </h4>
                <p className="text-xs text-artistic-rose font-semibold tracking-wide flex items-center gap-1 justify-center">
                  Click / Hover to flip <span className="animate-bounce">👉</span>
                </p>
              </div>

              {/* Back Side (Flipped) */}
              <div className="absolute inset-0 w-full h-full rounded-3xl bg-gradient-to-tr from-artistic-rose to-artistic-tender p-6 flex flex-col items-center justify-center text-center [transform:rotateY(180deg)] [backface-visibility:hidden]">
                {/* Decorative heart pattern overlay */}
                <div className="absolute top-2 right-2 text-white/10 text-5xl font-bold select-none pointer-events-none">❤️</div>
                <div className="absolute bottom-2 left-2 text-white/10 text-5xl font-bold select-none pointer-events-none">❤️</div>

                <h4 className="text-lg font-serif font-bold text-white mb-3 tracking-wide">
                  {card.title}
                </h4>
                <p className="text-sm text-pink-50 leading-relaxed font-sans font-medium px-2">
                  "{card.description}"
                </p>
                <div className="mt-4">
                  <Heart className="w-5 h-5 text-white fill-white/20 animate-pulse" />
                </div>
              </div>

            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
