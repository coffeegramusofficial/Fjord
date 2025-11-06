import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface IntroProps {
  onComplete: () => void;
}

export function Intro({ onComplete }: IntroProps) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(onComplete, 500);
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!show) {
    return (
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 flex items-center justify-center bg-black z-50"
      />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 flex items-center justify-center bg-black z-50"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ 
          scale: [0.8, 1.05, 1],
          opacity: [0, 1, 1]
        }}
        transition={{ 
          duration: 1.5,
          times: [0, 0.6, 1],
          ease: "easeOut"
        }}
        className="text-center"
      >
        <motion.h1
          className="text-5xl md:text-6xl font-bold"
          style={{ 
            fontFamily: 'var(--font-title)',
            background: 'linear-gradient(135deg, #3d3436 0%, #5a4a4d 50%, #6b5b5e 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 0 30px rgba(60, 50, 53, 0.5))',
            fontWeight: 900,
            letterSpacing: '6px'
          }}
        >
          Студия Марка Минченко
        </motion.h1>
        
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ delay: 0.5, duration: 1, ease: "easeInOut" }}
          className="h-1 bg-gradient-to-r from-transparent via-gray-600 to-transparent mt-8"
        />
      </motion.div>
    </motion.div>
  );
}
