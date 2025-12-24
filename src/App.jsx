import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Dice from './components/Dice';
import DareManager from './components/DareManager';

// Proper default dares
const DEFAULT_DARES = {
  1: [
    "Do a celebrity impression",
    "Do 15 push-ups",
    "Sing a song of someone's choice",
    "Try to touch your nose with your tongue",
    "Tell your best joke",
    "Give a genuine compliment to everyone",
  ],
  2: [
    "Do a celebrity impression",
    "Do 15 push-ups",
    "Sing a song of someone's choice",
    "Try to touch your nose with your tongue",
    "Tell your best joke",
    "Give a genuine compliment to everyone",
    "Dance without music for 30 seconds",
    "Post something silly on social media",
    "Speak only in an accent for 3 turns",
    "Attempt a handstand",
    "Drink a glass of water hands-free",
    "Act like your favorite animal for 1 minute",
  ],
  3: [
    "Do a celebrity impression",
    "Do 15 push-ups",
    "Sing a song of someone's choice",
    "Try to touch your nose with your tongue",
    "Tell your best joke",
    "Give a genuine compliment to everyone",
    "Dance without music for 30 seconds",
    "Post something silly on social media",
    "Speak only in an accent for 3 turns",
    "Attempt a handstand",
    "Drink a glass of water hands-free",
    "Act like your favorite animal for 1 minute",
    "Speak only in whispers for 3 turns",
    "Juggle 3 items (or pretend to)",
    "Debate why pizza is the best food",
    "Draw a temporary tattoo on your arm",
    "Sing 'Happy Birthday' to someone",
    "Show the most embarrassing photo on your phone",
  ],
};

export default function App() {
  const [diceCount, setDiceCount] = useState(1);
  const [diceValues, setDiceValues] = useState([1]);
  const [isRolling, setIsRolling] = useState(false);
  const [currentDare, setCurrentDare] = useState("");
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [newDareInput, setNewDareInput] = useState("");
  const [useDefaultDares, setUseDefaultDares] = useState(true);
  const [customDareList, setCustomDareList] = useState([]);
  const [darePool, setDarePool] = useState([]);

  const maxDares = diceCount * 6;
  const activeList = useDefaultDares ? DEFAULT_DARES[diceCount] : customDareList;
  const audioRef = useRef(null);

  useEffect(() => {
    setDarePool([...activeList]);
  }, [diceCount, useDefaultDares, customDareList]);

  const addDare = (e) => {
    e.preventDefault();
    if (!newDareInput.trim() || customDareList.length >= maxDares) return;

    const newList = [...customDareList, newDareInput.trim()];
    setCustomDareList(newList);
    setNewDareInput("");

    // Auto-close only when the list becomes full
    if (newList.length === maxDares) {
      setTimeout(() => setIsSettingsOpen(false), 300);
    }
  };

  const closeSettings = () => {
    setIsSettingsOpen(false);
  };

  const rollDice = () => {
    if (isRolling || activeList.length === 0) return;
    setCurrentDare("");
    setIsRolling(true);

    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }

    const nextDiceValues = Array.from({ length: diceCount }, () => Math.floor(Math.random() * 6) + 1);
    let localPool = [...darePool];
    if (localPool.length === 0) localPool = [...activeList];
    
    const randomIndex = Math.floor(Math.random() * localPool.length);
    const selectedDare = localPool[randomIndex];
    const updatedPool = localPool.filter((_, i) => i !== randomIndex);

    setTimeout(() => {
      setDiceValues(nextDiceValues);
      setCurrentDare(selectedDare);
      setDarePool(updatedPool);
      setIsRolling(false);
    }, 1100);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center py-8 px-4 sm:py-12 text-slate-900 font-system antialiased">
      <audio ref={audioRef} src="/sound.mp3" preload="auto" />

      {/* Header */}
      <header className="text-center w-full max-w-md mb-8 sm:mb-12">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
          DICE <span className="text-indigo-600">ROLLER</span>
        </h1>
        
        <div className="flex gap-2 justify-center mt-8 sm:mt-10 bg-slate-100 p-1.5 rounded-2xl">
          {[1, 2, 3].map(num => (
            <button 
              key={num} 
              onClick={() => {
                setDiceCount(num);
                setDiceValues(Array(num).fill(1)); 
                setCurrentDare("");
              }}
              className={`flex-1 py-3 px-4 sm:py-3.5 sm:px-6 rounded-xl text-sm font-semibold tracking-wider transition-all
                ${diceCount === num 
                  ? 'bg-indigo-600 text-white' 
                  : 'text-slate-600 hover:text-slate-800 hover:bg-slate-200'}`}
            >
              {num} DICE
            </button>
          ))}
        </div>

        <div className="flex justify-center gap-8 sm:gap-12 mt-8 sm:mt-10">
          <button 
            onClick={() => setUseDefaultDares(true)}
            className={`text-sm font-semibold tracking-wider transition-colors ${
              useDefaultDares ? 'text-indigo-600' : 'text-slate-400'
            }`}
          >
            STANDARD
          </button>
          <button 
            onClick={() => { setUseDefaultDares(false); setIsSettingsOpen(true); }}
            className={`text-sm font-semibold tracking-wider transition-colors ${
              !useDefaultDares ? 'text-indigo-600' : 'text-slate-400'
            }`}
          >
            CUSTOM
          </button>
        </div>
      </header>

      <main className="flex flex-col items-center w-full max-w-md flex-1">
        {/* Custom dare manager with close button */}
        <AnimatePresence>
          {isSettingsOpen && !useDefaultDares && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -10 }}
              className="w-full mb-8 relative"
            >
              {/* Close button */}
              <button
                onClick={closeSettings}
                className="absolute -top-10 right-0 text-slate-400 hover:text-slate-600 text-2xl font-light leading-none"
                aria-label="Close custom dares"
              >
                ×
              </button>

              <DareManager 
                dareList={customDareList} 
                onAdd={addDare} 
                onRemove={(idx) => setCustomDareList(customDareList.filter((_, i) => i !== idx))}
                inputVal={newDareInput} 
                setInputVal={setNewDareInput}
                maxDares={maxDares}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dice display */}
        <div className="flex flex-row flex-wrap justify-center items-center gap-8 sm:gap-12 my-10 sm:my-12 min-h-[140px] w-full">
          {diceValues.map((val, idx) => (
            <div key={`dice-${idx}`}>
              <Dice value={val} isRolling={isRolling} delay={idx * 0.1} />
            </div>
          ))}
        </div>

        {/* Initial prompt */}
        {!currentDare && !isRolling && (
          <p className="text-slate-400 text-lg sm:text-xl font-medium tracking-wide mb-12 sm:mb-16">
            Tap to roll
          </p>
        )}

        {/* Rolling indicator */}
        {isRolling && (
          <div className="flex gap-2 mb-12 sm:mb-16">
            {[0, 1, 2].map((i) => (
              <motion.div 
                key={i}
                animate={{ opacity: [0.4, 1, 0.4] }} 
                transition={{ repeat: Infinity, duration: 0.9, delay: i * 0.2 }} 
                className="w-3 h-3 bg-indigo-600 rounded-full" 
              />
            ))}
          </div>
        )}

        {/* Dare result */}
        <AnimatePresence>
          {currentDare && !isRolling && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-center mb-12 sm:mb-16 px-4"
            >
              <p className="text-base font-medium text-indigo-600 tracking-wide mb-5">
                Your dare
              </p>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-800 leading-snug">
                {currentDare}
              </h2>
              
              <p className="mt-10 text-base font-normal text-slate-500">
                {darePool.length} dare{darePool.length === 1 ? '' : 's'} left
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Roll button */}
        <button 
          onClick={rollDice} 
          disabled={isRolling || activeList.length < 1}
          className={`w-full max-w-md py-6 rounded-3xl text-lg font-bold uppercase tracking-wider transition-all
            ${isRolling || activeList.length < 1 
              ? "bg-slate-100 text-slate-300" 
              : "bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95"}`}
        >
          {isRolling ? "Rolling..." : "Roll Dice"}
        </button>
      </main>

      {/* Footer */}
      <footer className="mt-12 sm:mt-16 pb-8">
        <p className="text-xs font-medium text-slate-400 uppercase tracking-widest">
          V4.1 Professional • by MandhojTheeng
        </p>
      </footer>

      <style jsx global>{`
        .font-system {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
        }
      `}</style>
    </div>
  );
}