import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import testimonials from "../data/testimonials";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setDirection(1);
      setCurrent(prev => (prev + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [isPaused]);

  const goToNext = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const goToPrev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToSlide = (index) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const StarRating = ({ rating = 5 }) => {
    return (
      <div className="flex items-center justify-center gap-1 mb-4">
        {[...Array(5)].map((_, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              delay: index * 0.1,
              type: "spring",
              stiffness: 200,
              damping: 10
            }}
          >
            <Star
              className={`w-5 h-5 sm:w-6 sm:h-6 ${
                index < rating
                  ? "fill-yellow-400 text-yellow-400"
                  : "fill-gray-600 text-gray-600"
              }`}
            />
          </motion.div>
        ))}
      </div>
    );
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction) => ({
      x: direction > 0 ? -300 : 300,
      opacity: 0,
      scale: 0.9,
    }),
  };

  return (
    <section className="relative py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-yellow-500 opacity-10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-500 opacity-10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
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
            <span className="px-4 py-2 bg-yellow-500 bg-opacity-20 text-white rounded-full text-xs sm:text-sm font-semibold border border-yellow-500 border-opacity-30 flex items-center gap-2 mx-auto w-fit">
              <Star className="w-4 h-4 fill-white" />
              Testimonials
            </span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 bg-clip-text text-transparent mb-3 sm:mb-4">
            What Our Customers Say
          </h2>
          <p className="mt-3 sm:mt-4 text-gray-400 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          <button
            onClick={goToPrev}
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 xl:-translate-x-20 z-20 w-14 h-14 items-center justify-center bg-gray-800 bg-opacity-80 backdrop-blur-sm rounded-full border-2 border-gray-700 hover:border-yellow-500 hover:bg-yellow-500 hover:bg-opacity-20 transition-all duration-300 group"
          >
            <ChevronLeft className="w-6 h-6 text-gray-400 group-hover:text-yellow-400 transition-colors" />
          </button>
          
          <button
            onClick={goToNext}
            className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 xl:translate-x-20 z-20 w-14 h-14 items-center justify-center bg-gray-800 bg-opacity-80 backdrop-blur-sm rounded-full border-2 border-gray-700 hover:border-yellow-500 hover:bg-yellow-500 hover:bg-opacity-20 transition-all duration-300 group"
          >
            <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-yellow-400 transition-colors" />
          </button>

          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-yellow-600 via-orange-600 to-pink-600 opacity-0 group-hover:opacity-75 blur-xl transition duration-500" />
            
            <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-6 sm:p-8 lg:p-12 border-2 border-gray-700 overflow-hidden min-h-96 sm:min-h-80">
              <div className="absolute top-0 left-0 w-32 h-32 border-t-4 border-l-4 border-yellow-500 rounded-tl-3xl opacity-20" />
              <div className="absolute bottom-0 right-0 w-32 h-32 border-b-4 border-r-4 border-orange-500 rounded-br-3xl opacity-20" />

              <div className="absolute top-6 right-6 sm:top-8 sm:right-8">
                <Quote className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 text-yellow-500 opacity-10" />
              </div>

              <div className="relative z-10">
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
                      scale: { duration: 0.3 },
                    }}
                    className="flex flex-col items-center text-center"
                  >
                    <StarRating rating={testimonials[current].rating || 5} />

                    <div className="mb-6 sm:mb-8">
                      <p className="text-base sm:text-lg lg:text-xl text-gray-300 italic leading-relaxed max-w-3xl px-4">
                        "{testimonials[current].feedback}"
                      </p>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center mb-4 border-4 border-gray-700 shadow-xl">
                        <span className="text-2xl sm:text-3xl font-bold text-white">
                          {testimonials[current].name.charAt(0)}
                        </span>
                      </div>

                      <h4 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent mb-1">
                        {testimonials[current].name}
                      </h4>
                      
                      {testimonials[current].role && (
                        <p className="text-sm sm:text-base text-gray-400">
                          {testimonials[current].role}
                        </p>
                      )}

                      {testimonials[current].company && (
                        <p className="text-xs sm:text-sm text-gray-500 mt-1">
                          {testimonials[current].company}
                        </p>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <button
                onClick={() => setIsPaused(!isPaused)}
                className="hidden lg:flex absolute bottom-6 right-6 w-10 h-10 items-center justify-center bg-gray-800 bg-opacity-80 backdrop-blur-sm rounded-full border-2 border-gray-700 hover:border-yellow-500 hover:bg-yellow-500 hover:bg-opacity-20 transition-all duration-300 group"
              >
                {isPaused ? (
                  <Play className="w-4 h-4 text-gray-400 group-hover:text-yellow-400 transition-colors" />
                ) : (
                  <Pause className="w-4 h-4 text-gray-400 group-hover:text-yellow-400 transition-colors" />
                )}
              </button>
            </div>
          </div>

          <div className="flex lg:hidden items-center justify-center gap-4 mt-6">
            <button
              onClick={goToPrev}
              className="flex w-12 h-12 items-center justify-center bg-gray-800 rounded-full border-2 border-gray-700 hover:border-yellow-500 hover:bg-yellow-500 hover:bg-opacity-20 transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5 text-gray-400" />
            </button>
            
            <button
              onClick={() => setIsPaused(!isPaused)}
              className="flex w-12 h-12 items-center justify-center bg-gray-800 rounded-full border-2 border-gray-700 hover:border-yellow-500 hover:bg-yellow-500 hover:bg-opacity-20 transition-all duration-300"
            >
              {isPaused ? (
                <Play className="w-5 h-5 text-gray-400" />
              ) : (
                <Pause className="w-5 h-5 text-gray-400" />
              )}
            </button>
            
            <button
              onClick={goToNext}
              className="flex w-12 h-12 items-center justify-center bg-gray-800 rounded-full border-2 border-gray-700 hover:border-yellow-500 hover:bg-yellow-500 hover:bg-opacity-20 transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          <div className="flex justify-center items-center gap-2 sm:gap-3 mt-8 flex-wrap">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === current
                    ? "w-8 sm:w-10 h-2 sm:h-2.5 bg-gradient-to-r from-yellow-500 to-orange-500"
                    : "w-2 sm:w-2.5 h-2 sm:h-2.5 bg-gray-600 hover:bg-gray-500"
                }`}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mt-6 text-sm text-gray-500"
          >
            Testimonial {current + 1} of {testimonials.length}
          </motion.div>
        </div>
      </div>
    </section>
  );
}