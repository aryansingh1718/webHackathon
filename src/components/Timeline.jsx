import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FileText, LayoutDashboard, Sparkles, BarChart3, Users, TrendingUp, Zap, Target } from "lucide-react";

const features = [
  {
    id: 1,
    title: "Advanced Reports",
    desc: "Generate comprehensive reports with real-time data visualization and export capabilities. Track metrics, analyze trends, and make data-driven decisions.",
    preview: () => (
      <div className="w-full h-full bg-gradient-to-br from-blue-900 to-slate-900 p-4 flex flex-col gap-2">
        <div className="flex items-center gap-2 mb-2">
          <FileText className="w-6 h-6 text-blue-400" />
          <span className="text-white font-bold">Reports</span>
        </div>
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-slate-800 rounded-lg p-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded ${i === 1 ? 'bg-blue-500' : i === 2 ? 'bg-purple-500' : 'bg-pink-500'}`}></div>
              <div className="text-left">
                <p className="text-white text-xs font-semibold">Report {i}</p>
                <p className="text-gray-400 text-xs">Updated today</p>
              </div>
            </div>
            <span className="text-green-400 text-xs font-bold">+{20 + i * 5}%</span>
          </div>
        ))}
      </div>
    )
  },
  {
    id: 2,
    title: "Interactive Dashboard",
    desc: "Monitor your business metrics in real-time with customizable widgets and interactive charts. Get insights at a glance with our intuitive dashboard.",
    preview: () => (
      <div className="w-full h-full bg-gradient-to-br from-purple-900 to-slate-900 p-4">
        <div className="flex items-center gap-2 mb-3">
          <LayoutDashboard className="w-6 h-6 text-purple-400" />
          <span className="text-white font-bold">Dashboard</span>
        </div>
        <div className="grid grid-cols-3 gap-2 mb-3">
          {['12.5K', '$45K', '+28%'].map((stat, i) => (
            <div key={i} className="bg-slate-800 rounded p-2 text-center">
              <p className="text-gray-400 text-xs">Metric</p>
              <p className="text-white text-sm font-bold">{stat}</p>
            </div>
          ))}
        </div>
        <div className="bg-slate-800 rounded p-2 h-16 flex items-end justify-around gap-1">
          {[60, 85, 70, 95, 75].map((height, i) => (
            <div key={i} className={`w-full rounded-t ${['bg-purple-500', 'bg-blue-500', 'bg-pink-500', 'bg-green-500', 'bg-yellow-500'][i]}`} style={{height: `${height}%`}}></div>
          ))}
        </div>
      </div>
    )
  },
  {
    id: 3,
    title: "AI-Powered Tools",
    desc: "Leverage artificial intelligence for smart analysis, predictive modeling, and automated workflows. Let AI handle the complex tasks.",
    preview: () => (
      <div className="w-full h-full bg-gradient-to-br from-pink-900 to-slate-900 p-4">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-6 h-6 text-pink-400" />
          <span className="text-white font-bold">AI Tools</span>
        </div>
        <div className="space-y-2">
          {[
            { icon: Zap, name: 'Smart Analysis', color: 'from-pink-500 to-purple-500' },
            { icon: Target, name: 'Auto-Optimize', color: 'from-blue-500 to-cyan-500' },
            { icon: TrendingUp, name: 'Predictions', color: 'from-green-500 to-emerald-500' }
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="bg-slate-800 rounded-lg p-2">
                <div className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${item.color} flex items-center justify-center`}>
                    <Icon className="w-3 h-3 text-white" />
                  </div>
                  <div>
                    <p className="text-white text-xs font-semibold">{item.name}</p>
                    <p className="text-gray-400 text-xs">AI-powered</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    )
  },
  {
    id: 4,
    title: "Deep Analytics",
    desc: "Dive deep into your data with advanced analytics tools. Track conversions, monitor user behavior, and optimize performance.",
    preview: () => (
      <div className="w-full h-full bg-gradient-to-br from-green-900 to-slate-900 p-4">
        <div className="flex items-center gap-2 mb-3">
          <BarChart3 className="w-6 h-6 text-green-400" />
          <span className="text-white font-bold">Analytics</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'Views', value: '156K', width: 75, color: 'bg-green-500' },
            { label: 'Conversions', value: '8.4K', width: 60, color: 'bg-blue-500' },
            { label: 'Bounce', value: '32%', width: 32, color: 'bg-yellow-500' },
            { label: 'Session', value: '4m 32s', width: 85, color: 'bg-purple-500' }
          ].map((stat, i) => (
            <div key={i} className="bg-slate-800 rounded p-2">
              <p className="text-gray-400 text-xs">{stat.label}</p>
              <p className="text-white text-sm font-bold mb-1">{stat.value}</p>
              <div className="w-full bg-gray-700 rounded-full h-1">
                <div className={`${stat.color} h-1 rounded-full`} style={{width: `${stat.width}%`}}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    id: 5,
    title: "Team Collaboration",
    desc: "Work together seamlessly with real-time collaboration tools. Share files, track progress, and communicate with your team.",
    preview: () => (
      <div className="w-full h-full bg-gradient-to-br from-orange-900 to-slate-900 p-4">
        <div className="flex items-center gap-2 mb-3">
          <Users className="w-6 h-6 text-orange-400" />
          <span className="text-white font-bold">Collaboration</span>
        </div>
        <div className="bg-slate-800 rounded-lg p-3 mb-2">
          <div className="flex items-center justify-between mb-2">
            <p className="text-white text-xs font-semibold">Team Members</p>
            <span className="text-orange-400 text-xs font-bold">24 Active</span>
          </div>
          <div className="flex -space-x-1">
            {['from-blue-500 to-purple-500', 'from-green-500 to-emerald-500', 'from-pink-500 to-red-500', 'from-yellow-500 to-orange-500'].map((color, i) => (
              <div key={i} className={`w-7 h-7 rounded-full bg-gradient-to-br ${color} border-2 border-slate-800`}></div>
            ))}
            <div className="w-7 h-7 rounded-full bg-slate-700 border-2 border-slate-800 flex items-center justify-center text-white text-xs font-bold">+20</div>
          </div>
        </div>
        <div className="bg-slate-800 rounded-lg p-2">
          <p className="text-white text-xs font-semibold mb-1">Recent Activity</p>
          <div className="space-y-1 text-xs text-gray-400">
            <p>🔵 Project updated</p>
            <p>🟢 3 files shared</p>
            <p>🟣 Meeting at 3 PM</p>
          </div>
        </div>
      </div>
    )
  }
];

export default function Timeline() {
  const [current, setCurrent] = useState(0);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      y: 30
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 0.6
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.95,
      y: -20,
      transition: { duration: 0.2 }
    }
  };

  return (
    <section className="relative py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 opacity-10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 opacity-10 rounded-full blur-3xl" />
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
            <span className="px-4 py-2 bg-blue-500 bg-opacity-20 text-white rounded-full text-xs sm:text-sm font-semibold border border-blue-500 border-opacity-30">
              Our Features
            </span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent mb-3 sm:mb-4">
            Features Timeline
          </h2>
          <p className="mt-3 sm:mt-4 text-gray-400 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-4">
            Explore our powerful features designed to elevate your experience
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex justify-center items-center gap-2 sm:gap-3 lg:gap-4 mb-10 sm:mb-14 lg:mb-16 flex-wrap px-2 max-w-4xl mx-auto"
        >
          {features.map((f, i) => (
            <motion.button
              key={f.id}
              variants={itemVariants}
              className={`relative px-3 sm:px-5 lg:px-6 py-2 sm:py-2.5 lg:py-3 rounded-lg sm:rounded-xl font-semibold text-xs sm:text-sm lg:text-base transition-all duration-300 overflow-hidden ${
                current === i
                  ? "text-white scale-105 shadow-2xl shadow-blue-500 shadow-opacity-30"
                  : "text-gray-400 hover:text-white bg-gray-800 border-2 border-gray-700"
              }`}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrent(i)}
            >
              {current === i && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg sm:rounded-xl"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              
              <span className="relative z-10">{f.title}</span>
            </motion.button>
          ))}
        </motion.div>

        <div className="flex justify-center px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="w-full max-w-5xl"
            >
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl opacity-0 group-hover:opacity-75 blur-xl transition duration-500" />
                
                <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border-2 border-gray-700 overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 p-6 sm:p-8 lg:p-10">
                    <motion.div
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2, duration: 0.5 }}
                      className="relative group/img"
                    >
                      <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl opacity-50 group-hover/img:opacity-75 blur transition duration-300" />
                      <div className="relative rounded-xl overflow-hidden border-2 border-blue-400 border-opacity-50 h-48 sm:h-56 lg:h-64">
                        {features[current].preview()}
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3, duration: 0.5 }}
                      className="flex flex-col justify-center space-y-4 sm:space-y-5"
                    >
                      <div className="space-y-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: "3rem" }}
                          transition={{ delay: 0.4, duration: 0.5 }}
                          className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                        />
                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
                          {features[current].title}
                        </h3>
                      </div>
                      
                      <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed">
                        {features[current].desc}
                      </p>

                      <div className="flex items-center gap-3 pt-4">
                        <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-sm sm:text-base">
                          {current + 1}
                        </div>
                        <div className="flex-1 h-1 bg-gray-700 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${((current + 1) / features.length) * 100}%` }}
                            transition={{ duration: 0.5 }}
                            className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                          />
                        </div>
                        <span className="text-gray-400 text-xs sm:text-sm font-medium">
                          {current + 1} / {features.length}
                        </span>
                      </div>
                    </motion.div>
                  </div>

                  <div className="absolute top-0 left-0 w-20 h-20 border-t-4 border-l-4 border-blue-500 rounded-tl-2xl opacity-30" />
                  <div className="absolute bottom-0 right-0 w-20 h-20 border-b-4 border-r-4 border-purple-500 rounded-br-2xl opacity-30" />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}