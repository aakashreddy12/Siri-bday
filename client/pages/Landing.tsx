import { motion } from 'framer-motion';
import { useState } from 'react';

interface LandingProps {
  onBegin: () => void;
}

export default function Landing({ onBegin }: LandingProps) {
  const [isHovered, setIsHovered] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-slate-950 via-rose-900/20 to-slate-950 flex items-center justify-center">
      {/* Animated background elements */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 50%, rgba(190, 24, 93, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(139, 92, 246, 0.2) 0%, transparent 50%)',
          backgroundSize: '200% 200%',
        }}
      />

      {/* Floating particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-rose-300/40 rounded-full"
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 30 - 15, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            left: `${20 + i * 15}%`,
            top: `${30 + i * 10}%`,
          }}
        />
      ))}

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-2xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <h1 className="text-5xl md:text-7xl font-playfair font-bold text-white mb-4">
            Our Journey
          </h1>
        </motion.div>

        <motion.div variants={itemVariants}>
          <p className="text-xl md:text-2xl text-rose-200/80 mb-8 font-light">
            Four beautiful years
          </p>
        </motion.div>

        <motion.div variants={itemVariants}>
          <p className="text-base md:text-lg text-slate-300 mb-12 leading-relaxed max-w-lg mx-auto">
            Celebrating your 21st birthday with memories we've created together
          </p>
        </motion.div>

        <motion.button
          variants={itemVariants}
          onClick={onBegin}
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 md:px-12 md:py-5 bg-gradient-to-r from-rose-500 to-rose-600 text-white rounded-full font-semibold text-lg hover:shadow-lg hover:shadow-rose-500/50 transition-shadow duration-300"
        >
          <motion.span
            animate={{ opacity: isHovered ? 0.8 : 1 }}
            transition={{ duration: 0.2 }}
          >
            Tap to Begin Our Journey
          </motion.span>
        </motion.button>

        <motion.div
          variants={itemVariants}
          className="mt-8 text-sm text-slate-400"
        >
          <p>💕 A gift of love from Aakash 💕</p>
        </motion.div>
      </motion.div>

      {/* Decorative bottom accent */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-rose-400 to-transparent"
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </div>
  );
}
