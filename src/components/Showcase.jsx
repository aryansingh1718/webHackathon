import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import works from "../data/showcase";
import { ChevronLeft, ChevronRight, Pause, Play, Calendar } from "lucide-react";

export default function Showcase() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setDirection(1);
      setCurrent(prev => (prev + 1) % works.length);
    }, 4000);
    
    return () => clearInterval(interval);
  }, [isPaused]);

  const goToNext = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % works.length);
  };

  const goToPrev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + works.length) % works.length);
  };

  const goToSlide = (index) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
      rotateY: direction > 0 ? 45 : -45,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
    },
    exit: (direction) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
      scale: 0.8,
      rotateY: direction > 0 ? -45 : 45,
    }),
  };

  return (
    <section className="relative py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-gray-900 via-black to-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-500 opacity-10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-500 opacity-10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-14 lg:mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="inline-block mb-4"
          >
            <span className="px-4 py-2 bg-purple-500 bg-opacity-20 text-white rounded-full text-xs sm:text-sm font-semibold border border-purple-500 border-opacity-30 flex items-center gap-2 mx-auto w-fit">
              <Calendar className="w-4 h-4 text-white" />
              Events Gallery
            </span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-3 sm:mb-4">
            Our Past Events
          </h2>
          <p className="mt-3 sm:mt-4 text-gray-400 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
            Discover the memorable moments and achievements from our previous events
          </p>
        </motion.div>

        <div className="relative max-w-6xl mx-auto">
          <button
            onClick={goToPrev}
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 xl:-translate-x-20 z-20 w-14 h-14 items-center justify-center bg-gray-800 bg-opacity-80 backdrop-blur-sm rounded-full border-2 border-gray-700 hover:border-purple-500 hover:bg-purple-500 hover:bg-opacity-20 transition-all duration-300 group"
          >
            <ChevronLeft className="w-6 h-6 text-gray-400 group-hover:text-purple-400 transition-colors" />
          </button>
          
          <button
            onClick={goToNext}
            className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 xl:translate-x-20 z-20 w-14 h-14 items-center justify-center bg-gray-800 bg-opacity-80 backdrop-blur-sm rounded-full border-2 border-gray-700 hover:border-purple-500 hover:bg-purple-500 hover:bg-opacity-20 transition-all duration-300 group"
          >
            <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-purple-400 transition-colors" />
          </button>

          <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-4 sm:p-6 lg:p-8 border-2 border-gray-700 overflow-hidden">
            <div className="absolute top-0 left-0 w-24 h-24 border-t-4 border-l-4 border-purple-500 rounded-tl-3xl opacity-30" />
            <div className="absolute bottom-0 right-0 w-24 h-24 border-b-4 border-r-4 border-blue-500 rounded-br-3xl opacity-30" />

            <div className="relative h-96 sm:h-[28rem] lg:h-[32rem] overflow-hidden rounded-2xl">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={current}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.3 },
                    scale: { duration: 0.4 },
                    rotateY: { duration: 0.4 },
                  }}
                  className="absolute inset-0"
                >
                  <div className="absolute -inset-4 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 opacity-30 blur-2xl" />
                  
                  <div className="relative w-full h-full group">
                    <img
                      src={works[current].img}
                      alt={works[current].title}
                      className="w-full h-full object-cover rounded-2xl"
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 rounded-2xl" />
                    
                    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 rounded-full bg-purple-500" />
                          <span className="text-purple-400 text-xs sm:text-sm font-semibold">
                            Event {current + 1} of {works.length}
                          </span>
                        </div>
                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white drop-shadow-lg">
                          {works[current].title}
                        </h3>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex lg:hidden items-center justify-center gap-4 mt-4">
              <button
                onClick={goToPrev}
                className="flex w-12 h-12 items-center justify-center bg-gray-800 rounded-full border-2 border-gray-700 hover:border-purple-500 hover:bg-purple-500 hover:bg-opacity-20 transition-all duration-300"
              >
                <ChevronLeft className="w-5 h-5 text-gray-400" />
              </button>
              
              <button
                onClick={() => setIsPaused(!isPaused)}
                className="flex w-12 h-12 items-center justify-center bg-gray-800 rounded-full border-2 border-gray-700 hover:border-purple-500 hover:bg-purple-500 hover:bg-opacity-20 transition-all duration-300"
              >
                {isPaused ? (
                  <Play className="w-5 h-5 text-gray-400" />
                ) : (
                  <Pause className="w-5 h-5 text-gray-400" />
                )}
              </button>
              
              <button
                onClick={goToNext}
                className="flex w-12 h-12 items-center justify-center bg-gray-800 rounded-full border-2 border-gray-700 hover:border-purple-500 hover:bg-purple-500 hover:bg-opacity-20 transition-all duration-300"
              >
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            <div className="flex justify-center items-center gap-2 sm:gap-3 mt-6 flex-wrap">
              {works.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`transition-all duration-300 rounded-full ${
                    index === current
                      ? "w-8 sm:w-10 h-2 sm:h-2.5 bg-gradient-to-r from-purple-500 to-blue-500"
                      : "w-2 sm:w-2.5 h-2 sm:h-2.5 bg-gray-600 hover:bg-gray-500"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => setIsPaused(!isPaused)}
              className="hidden lg:flex absolute top-6 right-6 w-12 h-12 items-center justify-center bg-gray-800 bg-opacity-80 backdrop-blur-sm rounded-full border-2 border-gray-700 hover:border-purple-500 hover:bg-purple-500 hover:bg-opacity-20 transition-all duration-300 group"
            >
              {isPaused ? (
                <Play className="w-5 h-5 text-gray-400 group-hover:text-purple-400 transition-colors" />
              ) : (
                <Pause className="w-5 h-5 text-gray-400 group-hover:text-purple-400 transition-colors" />
              )}
            </button>
          </div>

          <div className="hidden md:flex justify-center gap-4 mt-8 overflow-x-auto pb-4">
            {works.map((work, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`relative flex-shrink-0 w-24 h-24 lg:w-32 lg:h-32 rounded-xl overflow-hidden transition-all duration-300 ${
                  index === current
                    ? "ring-4 ring-purple-500 scale-110"
                    : "ring-2 ring-gray-700 hover:ring-purple-500 hover:scale-105 opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={work.img}
                  alt={work.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}