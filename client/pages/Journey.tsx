import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useMemo } from 'react';

// --- DATA CONFIGURATION ---
const journeyImages = {
  'year-1': ['1.jpg', '2.jpeg', '3.jpg', '4.jpg'],
  'year-2': ['1.jpeg', '2.jpeg', '3.jpeg', '4.jpeg'], 
  'year-3': ['1.jpeg', '2.jpeg', '3.jpeg', '4.jpeg', '5.jpeg', '6.jpeg', '7.jpeg'], 
  'year-4': ['1.jpeg', '2.jpeg', '3.jpeg', '4.jpeg', '5.jpeg', '6.jpeg', '7.jpeg', '8.jpeg', '9.jpeg', '10.jpeg', '11.jpeg', '12.jpeg'], 
};

const yearTitles = {
  'year-1': 'Year One',
  'year-2': 'Year Two',
  'year-3': 'Year Three',
  'year-4': 'Year Four',
};

const yearSubtitles = {
  'year-1': 'Where it all began',
  'year-2': 'Growing together',
  'year-3': 'Deeper, softer, ours',
  'year-4': 'Still my favorite person',
};

const yearsList = ['year-1', 'year-2', 'year-3', 'year-4'] as const;

// Time spent on each photo/title before scrolling to the next (in milliseconds)
const SCROLL_DELAY_MS = 4000; 
// --------------------------

interface JourneyProps {
  audioRef: React.RefObject<HTMLAudioElement>;
}

interface EnvelopeState {
  isOpen: boolean;
  showLetter: boolean;
}

export default function Journey({ audioRef }: JourneyProps) {
  const [hasStarted, setHasStarted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [autoScrollIndex, setAutoScrollIndex] = useState(-1);
  const [envelopeState, setEnvelopeState] = useState<EnvelopeState>({
    isOpen: false,
    showLetter: false,
  });

  // Calculate the exact sequence of elements to scroll through
  const scrollSequence = useMemo(() => {
    const sequence: string[] = [];
    yearsList.forEach((yearKey) => {
      sequence.push(`${yearKey}-title`);
      journeyImages[yearKey].forEach((_, idx) => {
        sequence.push(`${yearKey}-img-${idx}`);
      });
    });
    sequence.push('envelope-section');
    return sequence;
  }, []);

  // The Auto-Scroll Engine
  useEffect(() => {
    if (!hasStarted) return;

    // Start sequence slightly after clicking begin
    if (autoScrollIndex === -1) {
      const initialTimer = setTimeout(() => {
        setAutoScrollIndex(0);
      }, 1000);
      return () => clearTimeout(initialTimer);
    }

    // If we have elements left to scroll to
    if (autoScrollIndex < scrollSequence.length) {
      const targetId = scrollSequence[autoScrollIndex];
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        // Smoothly scroll the element to the center of the screen
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      // If we are at the envelope (the last item), stop the timer
      if (autoScrollIndex === scrollSequence.length - 1) {
        return; 
      }

      // Otherwise, wait for the delay, then go to the next item
      const timer = setTimeout(() => {
        setAutoScrollIndex((prev) => prev + 1);
      }, SCROLL_DELAY_MS);

      return () => clearTimeout(timer);
    }
  }, [hasStarted, autoScrollIndex, scrollSequence]);

  const handleBeginJourney = () => {
    setHasStarted(true);
    if (audioRef.current) {
      audioRef.current.play().catch((error) => console.log('Audio playback prevented:', error));
    }
  };

  const handleEnvelopeClick = () => {
    if (!envelopeState.isOpen) {
      setEnvelopeState({ isOpen: true, showLetter: false });
      setTimeout(() => {
        setEnvelopeState({ isOpen: true, showLetter: true });
      }, 800); 
    }
  };

  const closeLetter = () => {
    setEnvelopeState({ isOpen: false, showLetter: false });
  };

  const TypingTextScroll = ({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) => {
    const chars = text.split("");
    return (
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.8 }} 
        variants={{
          visible: { transition: { staggerChildren: 0.04, delayChildren: delay } },
          hidden: {},
        }}
        className={className}
      >
        {chars.map((char, i) => (
          <motion.span
            key={i}
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0 }
            }}
            className="inline-block"
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </motion.div>
    );
  };

  function getYearDescription(yearKey: string): string {
    const descriptions: Record<string, string> = {
      'year-1': 'The chapter where two strangers became each other\'s favorite story.',
      'year-2': 'Every laugh, every fight, every small moment — stitched into us.',
      'year-3': 'The year love stopped feeling like a feeling and became a home.',
      'year-4': 'Four years in and I choose you again in every universe.',
    };
    return descriptions[yearKey] || '';
  }

  return (
    <div className="relative w-full bg-slate-950 text-white min-h-screen font-sans selection:bg-rose-500/30">
      
      {/* GLOBAL BACKGROUND PARTICLES */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-purple-950/20 to-slate-950" />
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-rose-400/30 rounded-full"
            animate={{ y: [0, -30, 0], opacity: [0.1, 0.5, 0.1] }}
            transition={{ duration: 4 + Math.random() * 3, repeat: Infinity, ease: 'easeInOut' }}
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {!hasStarted ? (
          /* --- LANDING SCREEN --- */
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 w-full h-screen flex flex-col items-center justify-center px-6 z-50 bg-gradient-to-br from-slate-950 via-rose-950/40 to-slate-950"
          >
            <motion.div className="relative z-10 text-center px-6 max-w-2xl">
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="text-6xl md:text-8xl font-script text-white mb-4">
                Our Journey
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} className="text-xl md:text-2xl text-rose-200/80 mb-8 font-light">
                Four beautiful years
              </motion.p>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7 }} className="text-base md:text-lg text-slate-300 mb-12 leading-relaxed max-w-lg mx-auto">
                Celebrating your 21st birthday with memories we've created together
              </motion.p>
              <motion.button
                onClick={handleBeginJourney}
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 md:px-12 md:py-5 bg-gradient-to-r from-rose-500 to-rose-600 text-white rounded-full font-semibold text-lg shadow-[0_0_30px_rgba(225,29,72,0.3)] transition-all duration-300"
              >
                <motion.span animate={{ opacity: isHovered ? 0.8 : 1 }} transition={{ duration: 0.2 }}>
                  Tap to Begin Our Journey
                </motion.span>
              </motion.button>
            </motion.div>
          </motion.div>

        ) : (

          /* --- VERTICAL TIMELINE --- */
          <motion.div
            key="timeline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="w-full relative z-10 flex flex-col pt-10 pb-32"
          >
            {yearsList.map((yearKey, yearIndex) => {
              const images = journeyImages[yearKey];
              const yearNum = yearIndex + 1;

              return (
                <div key={yearKey} className="w-full flex flex-col items-center">
                  
                  {/* Title Block with ID */}
                  <div id={`${yearKey}-title`} className="w-full min-h-screen flex flex-col items-center justify-center text-center px-6 relative">
                    <motion.p 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, amount: 0.8 }}
                      className="text-rose-400/80 text-sm tracking-widest uppercase font-light mb-4"
                    >
                      CHAPTER {yearNum}
                    </motion.p>
                    
                    <TypingTextScroll 
                      text={yearTitles[yearKey]} 
                      className="text-6xl md:text-8xl font-script text-rose-300 mb-4" 
                    />
                    
                    <motion.p 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.5, duration: 1 }}
                      viewport={{ once: false }}
                      className="text-rose-200/60 italic text-lg md:text-2xl mb-6"
                    >
                      {yearSubtitles[yearKey]}
                    </motion.p>
                    
                    <motion.p 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.8, duration: 1 }}
                      viewport={{ once: false }}
                      className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto"
                    >
                      {getYearDescription(yearKey)}
                    </motion.p>
                  </div>

                  {/* Images Sequence with IDs */}
                  <div className="w-full flex flex-col items-center">
                    {images.length > 0 ? (
                      images.map((img, idx) => (
                        <motion.div
                          key={idx}
                          id={`${yearKey}-img-${idx}`}
                          initial={{ opacity: 0, y: 60 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-100px" }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          className="w-full max-w-4xl px-4 py-16 md:py-32 min-h-[80vh] flex items-center justify-center"
                        >
                          <img 
                            src={`/images/${yearKey}/${img}`} 
                            alt={`Memory ${idx + 1}`}
                            className="w-full h-auto max-h-[85vh] object-contain rounded-xl shadow-[0_10px_50px_rgba(0,0,0,0.5)] md:hover:scale-[1.02] transition-transform duration-500"
                          />
                        </motion.div>
                      ))
                    ) : (
                      <div className="py-32 text-slate-500 italic">Add images to /public/images/{yearKey}/</div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* --- GRAND FINALE (ENVELOPE SECTION) with ID --- */}
            <div id="envelope-section" className="w-full min-h-screen flex flex-col items-center justify-center px-6 relative">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center w-full"
              >
                <p className="text-rose-400/80 text-sm tracking-widest uppercase font-light mb-6">
                  One last thing
                </p>
                <h2 className="text-6xl md:text-7xl font-script text-white mb-8">
                  A letter for you
                </h2>
                <p className="text-slate-400 mb-16">
                  Tap the envelope to open
                </p>

                <div 
                  className="relative w-72 h-48 md:w-[480px] md:h-[320px] mx-auto cursor-pointer group"
                  onClick={handleEnvelopeClick}
                  style={{ perspective: '1000px' }}
                >
                  <div className="absolute inset-0 bg-rose-200 rounded-lg shadow-2xl" />
                  
                  <motion.div
                    className="absolute inset-x-4 top-2 bottom-2 bg-white rounded-md shadow-inner flex flex-col items-center justify-center overflow-hidden z-10"
                    animate={{ 
                      y: envelopeState.isOpen ? (envelopeState.showLetter ? -600 : -120) : 0,
                      opacity: envelopeState.showLetter ? 0 : 1
                    }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                  >
                    <div className="text-4xl mb-2">💌</div>
                    <div className="w-2/3 h-2 bg-rose-100 rounded-full mb-2" />
                    <div className="w-1/2 h-2 bg-rose-100 rounded-full" />
                  </motion.div>

                  <div className="absolute inset-0 bg-rose-100 z-20" style={{ clipPath: 'polygon(0 0, 50% 50%, 0 100%)' }} />
                  <div className="absolute inset-0 bg-rose-100 z-20" style={{ clipPath: 'polygon(100% 0, 50% 50%, 100% 100%)' }} />
                  <div className="absolute inset-0 bg-rose-300 z-20 shadow-[0_-5px_10px_rgba(0,0,0,0.05)]" style={{ clipPath: 'polygon(0 100%, 50% 50%, 100% 100%)' }} />

                  <motion.div
                    className="absolute inset-0 bg-rose-400 origin-top shadow-[0_5px_10px_rgba(0,0,0,0.1)]"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 50% 50%)' }}
                    animate={{ 
                      rotateX: envelopeState.isOpen ? 180 : 0,
                      zIndex: envelopeState.isOpen ? 0 : 30
                    }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- LETTER MODAL (READING VIEW) --- */}
      <AnimatePresence>
        {envelopeState.showLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-4 overflow-y-auto"
            onClick={closeLetter}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 100 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="w-full max-w-2xl bg-gradient-to-br from-[#fffdfa] to-[#fff5f5] rounded-3xl p-8 md:p-14 shadow-2xl my-8 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center mb-8">
                <h3 className="text-3xl md:text-5xl font-script text-rose-900 mb-4">
                  Happy 21st Birthday
                </h3>
                <div className="h-[2px] w-32 bg-gradient-to-r from-transparent via-rose-400 to-transparent mx-auto" />
              </div>

              <div className="text-rose-950 leading-relaxed space-y-6 text-lg md:text-xl font-light">
                <p>
                  It's been 4 beautiful years... through the happy, the sad, the funny, and the angry—we've shared it all. ✨
                </p>
                <p>
                  Do you remember your first birthday after we met? That's a memory etched in my heart for a lifetime. 🥺 You literally would have made my world so boring if you hadn't walked into my journey.
                </p>
                <p>
                  Thank you for being the happiest part of my life. 🌸 There are so many more beautiful years ahead of us, and I know we'll experience even greater things together. 🥂
                </p>
                <p>
                  Wishing you the happiest 21st Birthday! (Officially an adult now 😜🎉)
                </p>
                <p className="font-medium pt-2">
                  I love YOU! ❤️✨
                </p>
                <p className="pt-6 font-script text-3xl md:text-4xl text-right text-rose-800">
                  — With Love, Aakash
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={closeLetter}
                className="mt-12 w-full py-4 bg-rose-50 text-rose-600 border border-rose-200 rounded-xl font-semibold hover:bg-rose-100 hover:text-rose-700 transition-colors"
              >
                Close Letter
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}