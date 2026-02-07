import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import pink from '/src/assets/pink.webp';
import red from '/src/assets/red.webp';
import orange from '/src/assets/orange.webp';
import yellow from '/src/assets/yellow.webp';
import white from '/src/assets/white.webp';
import black from '/src/assets/black.webp';
import '/src/App.css'
const RoseCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const roses = [
    {
      id: 1,
      color: 'Pink Rose',
      message: 'Gentle, caring, and brings joy to every moment. Your sweetness lights up my world.',
      bgColor: 'bg-pink-200',
      textColor: 'text-pink-800',
      image: pink, 
    },
    {
      id: 2,
      color: 'Red Rose',
      message: 'Passionate, loyal, and full of love. Your friendship means everything to me.',
      bgColor: 'bg-red-200',
      textColor: 'text-red-800',
      image: red, 
    },
    {
      id: 3,
      color: 'Yellow Rose',
      message: 'Bright, cheerful, and radiating positivity. You make every day shine brighter.',
      bgColor: 'bg-yellow-200',
      textColor: 'text-yellow-800',
      image: yellow,
    },
    {
      id: 4,
      color: 'White Rose',
      message: 'Pure, honest, and truly beautiful. Your soul is as precious as a pearl.',
      bgColor: 'bg-gray-100',
      textColor: 'text-gray-800',
      image: white, 
    },
    {
      id: 5,
      color: 'Orange Rose',
      message: 'Energetic, vibrant, and full of enthusiasm. Your spirit is contagious.',
      bgColor: 'bg-orange-200',
      textColor: 'text-orange-800',
      image: orange, 
    },
    {
      id: 6,
      color: 'Black Rose',
      message: 'resilience,unwavering loyalty,sophisticated. Your give me motivation to fight back.',
      bgColor: 'bg-slate-200',
      textColor: 'text-black',
      image: black, 
    },
  ];

  // Auto-play
 useEffect(() => {
  const interval = setInterval(() => {
    setActiveIndex((prev) => (prev + 1) % roses.length);
  }, 4000);
  return () => clearInterval(interval);
}, [roses.length]);

// Get the state of each rose
const getRoseState = (index) => {
  const total = roses.length;
  const diff = (index - activeIndex + total) % total;

  if (diff === 0) {
    // Active - RIGHT corner, full size (like the big white circle in your image)
    return {
      x: '0%',
      y: '0%',
      scale: 1,
      opacity: 1,
      zIndex: 50,
      position: 'right-[8%] top-[50%] -translate-y-1/2',
    };
  } else if (diff === 1) {
    // Next - Bottom left, medium size (like the pink circle)
    return {
      x: '-200%',
      y: '60%',
      scale: 0.65,
      opacity: 0.8,
      zIndex: 40,
      position: 'right-[8%] top-[50%] -translate-y-1/2',
    };
  } else if (diff === 2) {
    // Third - Middle bottom left, smaller (like the red circle)
    return {
      x: '-180%',
      y: '80%',
      scale: 0.45,
      opacity: 0.7,
      zIndex: 30,
      position: 'right-[8%] top-[50%] -translate-y-1/2',
    };
  } else if (diff === 3) {
    // Fourth - Top left area, smaller (like the orange at top)
    return {
      x: '-220%',
      y: '-50%',
      scale: 0.4,
      opacity: 0.6,
      zIndex: 20,
      position: 'right-[8%] top-[50%] -translate-y-1/2',
    };
  } else {
    // Last - Middle left, smallest (yellow-ish position)
    return {
      x: '-240%',
      y: '20%',
      scale: 0.35,
      opacity: 0.5,
      zIndex: 10,
      position: 'right-[8%] top-[50%] -translate-y-1/2',
    };
  }
};
  return (
    <motion.div
      className={`w-screen h-screen overflow-hidden relative transition-colors duration-1000 ${roses[activeIndex].bgColor}`}
    >
      {/* Desktop Layout */}
      <div className="hidden md:block w-full h-full">
        {/* Text Section - Left Side */}
        <div className="absolute left-[6%] top-1/2 -translate-y-1/2 z-[100] max-w-[45%]">
          <AnimatePresence mode="wait">
           <motion.div
  key={activeIndex}
  initial={{ opacity: 0, x: -50 }}
  animate={{ opacity: 1, x: 0 }}
  exit={{ opacity: 0, x: -50 }}
  transition={{ duration: 0.8, ease: 'easeOut' }}
>
  <motion.h1
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2, duration: 0.6 }}
    className={`text-6xl lg:text-7xl font-bold mb-6 ${roses[activeIndex].textColor} leading-tight`}
  >
    {roses[activeIndex].color}
  </motion.h1>
  <motion.p
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.4, duration: 0.6 }}
    className={`text-xl lg:text-2xl ${roses[activeIndex].textColor} leading-relaxed`}
  >
    {roses[activeIndex].message}
  </motion.p>
</motion.div>
          </AnimatePresence>
        </div>

        {/* Roses Container */}
        <div className="absolute inset-0">
          {roses.map((rose, index) => {
            const state = getRoseState(index);

            return (
              <motion.div
                key={rose.id}
                className={`absolute ${state.position} w-[450px] h-[550px]`}
                animate={{
                  x: state.x,
                  y: state.y,
                  scale: state.scale,
                  opacity: state.opacity,
                }}
                style={{ zIndex: state.zIndex }}
                transition={{
                  duration: 1.2,
                  ease: [0.43, 0.13, 0.23, 0.96], // Custom easing for smooth slide
                }}
              >
                <div className="w-full h-full rounded-t-full rounded-b-3xl bg-white/30 backdrop-blur-sm shadow-2xl overflow-hidden border-4 border-white/50">
                  {/* Replace this with your actual rose image */}
                  <img
                    src={rose.image}
                    alt={rose.color}
                    className="w-full h-full object-cover"
                    // Fallback if image doesn't load
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  {/* Fallback placeholder */}
                  <div className="hidden w-full h-full items-center justify-center bg-gradient-to-br from-pink-300 to-rose-400">
                    <span className="text-9xl">🌹</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden flex flex-col items-center justify-center h-full px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center text-center w-full"
          >
            {/* Rose Image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="mb-8"
            >
              <div className="w-[280px] h-[350px] rounded-t-full rounded-b-3xl overflow-hidden shadow-xl border-4 border-white/50">
                <img
                  src={roses[activeIndex].image}
                  alt={roses[activeIndex].color}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                {/* Fallback */}
                <div className="hidden w-full h-full items-center justify-center bg-gradient-to-br from-pink-300 to-rose-400">
                  <span className="text-8xl">🌹</span>
                </div>
              </div>
            </motion.div>

            {/* Text */}
            <motion.div
          initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.4, duration: 0.8 }}
         className="max-w-[90%]"
>
     <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${roses[activeIndex].textColor}`}>
           {roses[activeIndex].color}
  </h2>
  <p className={`text-base sm:text-lg leading-relaxed ${roses[activeIndex].textColor}`}>
               {roses[activeIndex].message}
  </p>
</motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Progress Dots */}
        <div className="flex gap-3 mt-8">
          {roses.map((_, index) => (
            <div
              key={index}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? 'bg-gray-800 scale-125'
                  : 'bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default RoseCarousel;