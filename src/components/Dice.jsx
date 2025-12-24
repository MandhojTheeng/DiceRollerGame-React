import React from 'react';
import { motion } from 'framer-motion';

// 3D face rotations for dice values 1–6
const faceRotation = {
  1: { rotateX: 0, rotateY: 0 },
  2: { rotateX: 0, rotateY: -90 },
  3: { rotateX: 0, rotateY: -180 },
  4: { rotateX: 0, rotateY: 90 },
  5: { rotateX: -90, rotateY: 0 },
  6: { rotateX: 90, rotateY: 0 },
};

// Clean dot without shadow
const Dot = () => (
  <div className="w-3.5 h-3.5 bg-slate-800 rounded-full" />
);

// One face of the dice
const DiceFace = ({ value, className }) => {
  const dotMap = {
    1: [5],
    2: [1, 9],
    3: [1, 5, 9],
    4: [1, 3, 7, 9],
    5: [1, 3, 5, 7, 9],
    6: [1, 3, 4, 6, 7, 9],
  };

  return (
    <div
      className={`absolute w-full h-full bg-white border-2 border-slate-300 rounded-2xl p-4 
        flex items-center justify-center [backface-visibility:hidden] ${className}`}
    >
      <div className="grid grid-cols-3 grid-rows-3 w-full h-full gap-2">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((slot) => (
          <div key={slot} className="flex items-center justify-center">
            {dotMap[value].includes(slot) && <Dot />}
          </div>
        ))}
      </div>
    </div>
  );
};

// Main Dice Component – Perfect balanced size
const Dice = ({ value, isRolling, delay = 0 }) => {
  return (
    <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 [perspective:1000px]">
      <motion.div
        className="relative w-full h-full [transform-style:preserve-3d]"
        animate={
          isRolling
            ? { 
                rotateX: [0, 360, 1080, 1440],
                rotateY: [0, 720, 1440, 2160],
                y: [0, -40, 0]
              }
            : faceRotation[value]
        }
        transition={
          isRolling
            ? { duration: 1.1, ease: "easeInOut", delay }
            : { type: "spring", stiffness: 180, damping: 18 }
        }
      >
        <DiceFace value={1} className="[transform:translateZ(48px)]" />
        <DiceFace value={2} className="[transform:rotateY(90deg)_translateZ(48px)]" />
        <DiceFace value={3} className="[transform:rotateY(180deg)_translateZ(48px)]" />
        <DiceFace value={4} className="[transform:rotateY(-90deg)_translateZ(48px)]" />
        <DiceFace value={5} className="[transform:rotateX(90deg)_translateZ(48px)]" />
        <DiceFace value={6} className="[transform:rotateX(-90deg)_translateZ(48px)]" />
      </motion.div>
    </div>
  );
};

export default Dice;