import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, Info } from 'lucide-react';

export default function RevealPanel({ isRevealed, explanation, keyTakeaway }) {
  return (
    <div aria-live="polite" className="w-full">
      <AnimatePresence>
        {isRevealed && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mt-6 sm:mt-8 space-y-3 sm:space-y-4"
          >
            {explanation && (
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 sm:p-6 flex gap-3 sm:gap-4 text-left">
                <Info className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-1 text-base sm:text-lg">Explication</h4>
                  <p className="text-blue-800 text-base sm:text-lg leading-relaxed">{explanation}</p>
                </div>
              </div>
            )}

            {keyTakeaway && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 sm:p-6 flex gap-3 sm:gap-4 text-left shadow-sm">
                <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-green-900 mb-1 text-base sm:text-lg">Notion clé à retenir</h4>
                  <p className="text-green-800 font-medium text-base sm:text-lg leading-relaxed">{keyTakeaway}</p>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

