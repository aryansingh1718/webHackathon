import { useState } from "react";
import { Bar } from "react-chartjs-2";
import { motion } from "framer-motion";
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip,
  Legend
} from "chart.js";
import statsData from "../data/stats";
import { TrendingUp, BarChart3, Activity } from "lucide-react";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Stats() {
  const [hoveredStat, setHoveredStat] = useState(null);

  const total = statsData.datasets[0].data.reduce((sum, val) => sum + val, 0);
  const average = (total / statsData.datasets[0].data.length).toFixed(0);
  const maxValue = Math.max(...statsData.datasets[0].data);
  const maxIndex = statsData.datasets[0].data.indexOf(maxValue);

  const backgroundColors = [
    'rgba(59, 130, 246, 0.8)',
    'rgba(147, 51, 234, 0.8)',
    'rgba(236, 72, 153, 0.8)',
    'rgba(251, 146, 60, 0.8)',
    'rgba(34, 197, 94, 0.8)',
  ];

  const borderColors = [
    'rgb(59, 130, 246)',
    'rgb(147, 51, 234)',
    'rgb(236, 72, 153)',
    'rgb(251, 146, 60)',
    'rgb(34, 197, 94)',
  ];

  const hoverColors = [
    'rgb(59, 130, 246)',
    'rgb(147, 51, 234)',
    'rgb(236, 72, 153)',
    'rgb(251, 146, 60)',
    'rgb(34, 197, 94)',
  ];

  const enhancedData = {
    ...statsData,
    datasets: statsData.datasets.map(dataset => ({
      ...dataset,
      backgroundColor: statsData.labels.map((_, i) => backgroundColors[i % backgroundColors.length]),
      borderColor: statsData.labels.map((_, i) => borderColors[i % borderColors.length]),
      borderWidth: 2,
      borderRadius: 8,
      hoverBackgroundColor: statsData.labels.map((_, i) => hoverColors[i % hoverColors.length]),
    }))
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 1500,
      easing: 'easeInOutQuart',
    },
    plugins: {
      legend: { 
        display: false 
      },
      tooltip: { 
        backgroundColor: "rgba(17, 24, 39, 0.95)",
        titleColor: "#fff",
        bodyColor: "#fff",
        padding: 12,
        cornerRadius: 8,
        displayColors: true,
        titleFont: {
          size: 14,
          weight: 'bold'
        },
        bodyFont: {
          size: 13
        },
        callbacks: {
          label: function(context) {
            return `Value: ${context.parsed.y}`;
          },
          afterLabel: function(context) {
            const percentage = ((context.parsed.y / total) * 100).toFixed(1);
            return `${percentage}% of total`;
          }
        }
      },
    },
    scales: {
      x: { 
        grid: {
          display: false,
        },
        ticks: { 
          color: "#9CA3AF",
          font: {
            size: 12,
            weight: 'bold'
          }
        },
        border: {
          color: '#374151'
        }
      },
      y: { 
        grid: {
          color: 'rgba(75, 85, 99, 0.2)',
          drawBorder: false,
        },
        ticks: { 
          color: "#9CA3AF",
          font: {
            size: 11
          },
          callback: function(value) {
            return value.toLocaleString();
          }
        },
        border: {
          display: false
        }
      },
    },
    onHover: (event, activeElements) => {
      if (activeElements.length > 0) {
        setHoveredStat(activeElements[0].index);
      } else {
        setHoveredStat(null);
      }
    }
  };

  const statsCards = [
    { 
      icon: TrendingUp, 
      label: "Total", 
      value: total.toLocaleString(),
      gradient: "from-blue-500 to-purple-500",
      iconBg: "bg-blue-500 bg-opacity-20",
      iconColor: "text-blue-400"
    },
    { 
      icon: BarChart3, 
      label: "Average", 
      value: average.toLocaleString(),
      gradient: "from-purple-500 to-pink-500",
      iconBg: "bg-purple-500 bg-opacity-20",
      iconColor: "text-purple-400"
    },
    { 
      icon: Activity, 
      label: "Peak", 
      value: maxValue.toLocaleString(),
      gradient: "from-pink-500 to-orange-500",
      iconBg: "bg-pink-500 bg-opacity-20",
      iconColor: "text-pink-400"
    },
  ];

  return (
    <section className="relative py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-gray-900 via-black to-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-500 opacity-10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500 opacity-10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12 lg:mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="inline-block mb-4"
          >
            <span className="px-4 py-2 bg-blue-500 bg-opacity-20 text-white rounded-full text-xs sm:text-sm font-semibold border border-blue-500 border-opacity-30">
              Analytics
            </span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-3 sm:mb-4">
            Yearly Stats
          </h2>
          <p className="mt-3 sm:mt-4 text-gray-400 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
            Track your performance with detailed insights and metrics
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {statsCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative group"
              >
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${card.gradient} rounded-2xl opacity-0 group-hover:opacity-75 blur transition duration-500`} />
                
                <div className="relative bg-gray-800 rounded-2xl p-6 border border-gray-700 h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl ${card.iconBg} flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 ${card.iconColor}`} />
                    </div>
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.3, type: "spring", stiffness: 200 }}
                      className={`px-3 py-1 rounded-full bg-gradient-to-r ${card.gradient} text-white text-xs font-semibold`}
                    >
                      #{index + 1}
                    </motion.div>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-1">{card.label}</p>
                    <p className="text-2xl sm:text-3xl font-bold text-white">{card.value}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl opacity-0 group-hover:opacity-75 blur-xl transition duration-500" />
          
          <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-6 sm:p-8 lg:p-10 border-2 border-gray-700 overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500 to-transparent opacity-20 rounded-bl-full" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-purple-500 to-transparent opacity-20 rounded-tr-full" />
            
            <div className="relative z-10 h-64 sm:h-80 lg:h-96">
              <Bar data={enhancedData} options={chartOptions} />
            </div>

            <div className="relative z-10 mt-6 sm:mt-8 grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-3 sm:gap-4">
              {statsData.labels.map((label, index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                    hoveredStat === index 
                      ? 'bg-gray-700 scale-105' 
                      : 'bg-gray-800 bg-opacity-50'
                  }`}
                >
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: borderColors[index % borderColors.length] }}
                  />
                  <span className="text-xs sm:text-sm text-gray-300 font-medium">{label}</span>
                  <span className="text-xs sm:text-sm text-white font-bold">
                    {statsData.datasets[0].data[index].toLocaleString()}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}