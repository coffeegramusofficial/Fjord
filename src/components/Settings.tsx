import { useCardGame } from '@/lib/stores/useCardGame';
import { useAudio } from '@/lib/stores/useAudio';
import { useIsMobile } from '@/hooks/use-is-mobile';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, ArrowLeft } from 'lucide-react';

export function Settings() {
  const { backToMenu } = useCardGame();
  const { isMuted, toggleMute } = useAudio();
  const isMobile = useIsMobile();

  return (
    <div className="fixed inset-0 flex items-center justify-center" style={{ background: 'radial-gradient(ellipse at center, #0f0a0d 0%, #000000 100%)' }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full mx-4"
      >
        <div className="bg-gradient-to-b from-gray-900/90 to-black/90 backdrop-blur-sm border-2 border-gray-700/50 rounded-lg p-8 shadow-2xl">
          <h1 className={`${isMobile ? 'text-3xl' : 'text-4xl'} font-bold text-gray-400 mb-8 text-center`} style={{ fontFamily: 'var(--font-title)', letterSpacing: '3px' }}>
            НАСТРОЙКИ
          </h1>

          <div className="space-y-6">
            <div className="bg-gray-900/50 border border-gray-700/50 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-300 mb-1" style={{ fontFamily: 'var(--font-menu)' }}>
                    Звук
                  </h3>
                  <p className="text-sm text-gray-600" style={{ fontFamily: 'var(--font-body)' }}>
                    {isMuted ? 'Выключен' : 'Включен'}
                  </p>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={toggleMute}
                  className={`p-4 rounded-full border-2 transition-all ${
                    isMuted 
                      ? 'bg-gray-800 border-gray-700 text-gray-500' 
                      : 'bg-gradient-to-br from-gray-700 to-gray-800 border-gray-600 text-gray-300'
                  }`}
                  aria-label={isMuted ? 'Включить звук' : 'Выключить звук'}
                >
                  {isMuted ? (
                    <VolumeX className="w-6 h-6" />
                  ) : (
                    <Volume2 className="w-6 h-6" />
                  )}
                </motion.button>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={backToMenu}
              className={`w-full ${isMobile ? 'px-8 py-4 text-lg' : 'px-12 py-5 text-xl'} font-bold text-gray-200 rounded shadow-2xl border-2 border-gray-700/60 flex items-center justify-center gap-3 min-h-[60px]`}
              style={{ 
                fontFamily: 'var(--font-menu)',
                background: 'linear-gradient(135deg, #1a1516 0%, #2d2528 100%)',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.6)',
                letterSpacing: '2px'
              }}
            >
              <ArrowLeft className="w-5 h-5" />
              ВЕРНУТЬСЯ В МЕНЮ
            </motion.button>
          </div>

          <div className="mt-8 text-center text-xs text-gray-600" style={{ fontFamily: 'var(--font-body)' }}>
            Студия Марка Минченко
          </div>
        </div>
      </motion.div>
    </div>
  );
}
