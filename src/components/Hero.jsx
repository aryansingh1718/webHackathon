import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, LayoutDashboard, Sparkles, BarChart3, Users } from "lucide-react";

const icons = [
  { id: 1, name: "Reports", Icon: FileText, popupImg: "/assets/images/reports.png" },
  { id: 2, name: "Dashboard", Icon: LayoutDashboard, popupImg: "/assets/images/dashboard1.png" },
  { id: 3, name: "AI Tools", Icon: Sparkles, popupImg: "/assets/images/ai1.png" },
  { id: 4, name: "Analytics", Icon: BarChart3, popupImg: "/assets/images/analytics1.png" },
  { id: 5, name: "Collaboration", Icon: Users, popupImg: "/assets/images/collab1.png" },
];

export default function Hero() {
  const [hovered, setHovered] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = e => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative w-full min-h-screen h-screen bg-black overflow-hidden">
      <div className="absolute inset-0">
        {[...Array(100)].map((_, i) => {
          const size = Math.random() * 2 + 1;
          const left = Math.random() * 100;
          const top = Math.random() * 100;
          const opacity = Math.random() * 0.7 + 0.3;
          
          return (
            <div
              key={i}
              className="absolute bg-white rounded-full"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                left: `${left}%`,
                top: `${top}%`,
                opacity: opacity,
              }}
            />
          );
        })}
      </div>

      <motion.div
        className="hidden md:block absolute w-32 h-32 rounded-full pointer-events-none z-20 bg-blue-500 opacity-60 blur-3xl"
        animate={{ x: cursorPos.x - 64, y: cursorPos.y - 64 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      />

      <div className="absolute bottom-0 left-0 right-0 h-1/4 sm:h-1/3 overflow-hidden">
        <div className="absolute -bottom-1/2 left-1/2 -translate-x-1/2 w-[200vw] sm:w-[150vw] h-[200vw] sm:h-[150vw] rounded-full bg-gradient-to-t from-blue-500/40 via-blue-700/20 to-transparent" />
        <div className="absolute -bottom-1/2 left-1/2 -translate-x-1/2 w-[190vw] sm:w-[140vw] h-[190vw] sm:h-[140vw] rounded-full bg-gradient-to-t from-blue-900/60 via-blue-900/30 to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4 sm:px-6 py-8 sm:py-0">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-3 sm:mb-4 text-blue-400 leading-tight">
          Explore Arctic AI
        </h1>
        <p className="mb-8 sm:mb-12 lg:mb-16 text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl px-4">
          Interactive features and dynamic content at your fingertips
        </p>

        <div className="relative w-full max-w-6xl px-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:hidden gap-6 sm:gap-8 justify-items-center">
            {icons.map((icon) => {
              const { Icon } = icon;
              
              return (
                <motion.div
                  key={icon.id}
                  className="relative flex flex-col items-center cursor-pointer w-full max-w-[120px]"
                  onMouseEnter={() => setHovered(icon.id)}
                  onMouseLeave={() => setHovered(null)}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <div
                    className={`w-14 h-14 sm:w-16 sm:h-16 mb-2 sm:mb-3 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
                      hovered === icon.id
                        ? "bg-blue-500/30 border-2 border-blue-500/80 shadow-blue-500/60 shadow-2xl"
                        : "bg-gray-700/60 border-2 border-gray-600/50 shadow-black/30"
                    }`}
                  >
                    <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <span className="text-white text-xs sm:text-sm font-medium text-center">{icon.name}</span>
                </motion.div>
              );
            })}
          </div>

          <div className="hidden lg:flex justify-center items-center gap-8 xl:gap-12">
            {icons.map((icon) => {
              const { Icon } = icon;
              
              return (
                <motion.div
                  key={icon.id}
                  className="relative flex flex-col items-center cursor-pointer"
                  onMouseEnter={() => setHovered(icon.id)}
                  onMouseLeave={() => setHovered(null)}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <div
                    className={`w-20 h-20 xl:w-24 xl:h-24 mb-3 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
                      hovered === icon.id
                        ? "bg-blue-500/30 border-2 border-blue-500/80 shadow-blue-500/60 shadow-2xl"
                        : "bg-gray-700/60 border-2 border-gray-600/50 shadow-black/30"
                    }`}
                  >
                    <Icon className="w-10 h-10 xl:w-12 xl:h-12 text-white" />
                  </div>
                  <span className="text-white text-sm xl:text-base font-medium">{icon.name}</span>

                  <AnimatePresence>
                    {hovered === icon.id && (
                      <motion.div
                        className="absolute top-28 xl:top-32 w-56 h-56 xl:w-64 xl:h-64 rounded-xl overflow-hidden shadow-2xl bg-slate-800/90 border-2 border-blue-500/80 shadow-blue-500/60"
                        initial={{ opacity: 0, y: -20, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.8 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="w-full h-full flex items-center justify-center text-gray-400 p-4">
                          <div className="text-center">
                            <Icon className="w-16 h-16 xl:w-20 xl:h-20 mx-auto mb-2 text-blue-400" />
                            <p className="text-sm xl:text-base">{icon.name} Preview</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}