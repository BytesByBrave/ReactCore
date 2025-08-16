import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

function App() {
  const [numberToMultiply, setNumberToMultiply] = useState(null);
  const [multiplier, setMultiplier] = useState(0);
  const [showSetup, setShowSetup] = useState(true);
  const [inputValue, setInputValue] = useState("");
  const [history, setHistory] = useState([]);

  const handleSetNumber = () => {
    const num = parseInt(inputValue, 10);
    if (num && num > 0) {
      setNumberToMultiply(num);
      setShowSetup(false);
      setMultiplier(0);
      setHistory([]);
    }
  };

  const handleNext = () => {
    const newMultiplier = multiplier + 1;
    setMultiplier(newMultiplier);
    setHistory(prev => [...prev, {
      equation: `${numberToMultiply} × ${newMultiplier} = ${numberToMultiply * newMultiplier}`,
      multiplier: newMultiplier,
      result: numberToMultiply * newMultiplier
    }]);
  };

  const handleReset = () => {
    setShowSetup(true);
    setMultiplier(0);
    setHistory([]);
    setInputValue("");
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateX: -15 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      rotateX: 0,
      transition: { 
        duration: 0.5, 
        ease: "easeOut",
        delay: 0.1 
      }
    }
  };

  const numberVariants = {
    hidden: { opacity: 0, scale: 0.5, rotate: -10 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      rotate: 0,
      transition: { 
        type: "spring",
        stiffness: 200,
        damping: 15
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.5, 
      rotate: 10,
      transition: { duration: 0.2 }
    }
  };

  if (showSetup) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-900 via-purple-900 to-indigo-900 p-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-400/20 via-transparent to-transparent"></div>
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10"
        >
          <motion.div
            variants={cardVariants}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-12 shadow-2xl max-w-md w-full mx-auto"
          >
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
                className="w-20 h-20 bg-gradient-to-r from-pink-500 to-violet-500 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <span className="text-3xl">×</span>
              </motion.div>
              
              <h1 className="text-4xl font-bold text-white mb-3 bg-gradient-to-r from-pink-300 to-violet-300 bg-clip-text text-transparent">
                Multiplication Table
              </h1>
              <p className="text-white/70 text-lg">Choose your number to get started</p>
            </div>

            <div className="space-y-6">
              <div className="relative">
                <input
                  type="number"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSetNumber()}
                  placeholder="Enter a number (1-100)"
                  min="1"
                  max="100"
                  className="w-full px-6 py-4 bg-white/10 border border-white/30 rounded-2xl text-white text-xl text-center placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all"
                />
              </div>

              <motion.button
                onClick={handleSetNumber}
                disabled={!inputValue || parseInt(inputValue) <= 0}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-4 bg-gradient-to-r from-pink-500 to-violet-500 hover:from-pink-600 hover:to-violet-600 disabled:from-gray-500 disabled:to-gray-600 text-white font-bold text-xl rounded-2xl shadow-lg transition-all duration-200 disabled:cursor-not-allowed"
              >
                Start Learning
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-900 via-purple-900 to-indigo-900 p-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-400/20 via-transparent to-transparent"></div>
      
      <div className="relative z-10 max-w-6xl mx-auto py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">
            Table of {numberToMultiply}
          </h1>
          <div className="flex items-center justify-center gap-4">
            <motion.button
              onClick={handleReset}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl border border-white/30 transition-all"
            >
              Change Number
            </motion.button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Main Display */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl"
          >
            <div className="text-center">
              <AnimatePresence mode="wait">
                {multiplier > 0 ? (
                  <motion.div
                    key={`equation-${multiplier}`}
                    variants={numberVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="space-y-6"
                  >
                    <div className="text-3xl text-white/80 font-medium">
                      {numberToMultiply} × {multiplier} =
                    </div>
                    <div className="text-8xl font-bold text-transparent bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text">
                      {numberToMultiply * multiplier}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    variants={numberVariants}
                    initial="hidden"
                    animate="visible"
                    className="py-16"
                  >
                    <div className="text-6xl mb-4">🚀</div>
                    <div className="text-2xl text-white/70">Ready to start!</div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-12">
                <motion.button
                  onClick={handleNext}
                  whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-4 bg-gradient-to-r from-pink-500 to-violet-500 hover:from-pink-600 hover:to-violet-600 text-white font-bold text-xl rounded-2xl shadow-lg transition-all duration-200"
                >
                  {multiplier === 0 ? "Start" : "Next"} 
                  <span className="ml-2">→</span>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* History Panel */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white">Progress</h3>
              {history.length > 0 && (
                <div className="text-sm text-white/60">
                  {history.length} step{history.length !== 1 ? 's' : ''}
                </div>
              )}
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
              {history.length === 0 ? (
                <div className="text-center py-12 text-white/50">
                  <div className="text-4xl mb-3">📚</div>
                  <div>Your progress will appear here</div>
                </div>
              ) : (
                <AnimatePresence>
                  {history.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white/10 border border-white/20 rounded-xl p-4 hover:bg-white/15 transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-white font-medium text-lg">
                          {item.equation}
                        </span>
                        <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-violet-400 rounded-full flex items-center justify-center text-white text-sm font-bold">
                          {item.multiplier}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default App;