import { motion } from "motion/react";
import { Star, Compass, TrendingUp } from "lucide-react";
import { useState } from "react";

export type BadgeIcon = "star" | "compass" | "arrow";

interface ReflectionBadgeProps {
  isComplete?: boolean;
  icon?: BadgeIcon;
  level?: number;
  title?: string;
  onComplete?: () => void;
}

export function ReflectionBadge({ 
  isComplete = false, 
  icon = "star",
  level = 3,
  title = "Developing the Leader Within You",
  onComplete 
}: ReflectionBadgeProps) {
  const [showTooltip, setShowTooltip] = useState(false);

  const getIcon = () => {
    switch (icon) {
      case "star":
        return <Star className="w-6 h-6" />;
      case "compass":
        return <Compass className="w-6 h-6" />;
      case "arrow":
        return <TrendingUp className="w-6 h-6" />;
      default:
        return <Star className="w-6 h-6" />;
    }
  };

  return (
    <div className="relative inline-block">
      <motion.button
        className="relative w-16 h-16 rounded-full flex items-center justify-center"
        style={{
          border: "3px solid #F59E0B",
          background: isComplete 
            ? "linear-gradient(135deg, #F59E0B 0%, #FCD34D 100%)"
            : "#1A2332",
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onHoverStart={() => setShowTooltip(true)}
        onHoverEnd={() => setShowTooltip(false)}
        onClick={onComplete}
      >
        {/* Animated fill effect */}
        {isComplete && (
          <motion.div
            className="absolute inset-0 rounded-full overflow-hidden"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <motion.div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(135deg, #F59E0B 0%, #FCD34D 100%)",
              }}
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </motion.div>
        )}

        {/* Icon */}
        <motion.div
          className="relative z-10"
          style={{ color: isComplete ? "#1A2332" : "#F59E0B" }}
          animate={
            isComplete
              ? {
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1],
                }
              : {}
          }
          transition={{
            duration: 0.5,
            ease: "easeOut",
          }}
        >
          {getIcon()}
        </motion.div>

        {/* Completion glow */}
        {isComplete && (
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(245, 158, 11, 0.4) 0%, transparent 70%)",
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.6, 0.3, 0.6],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}
      </motion.button>

      {/* Tooltip */}
      {showTooltip && (
        <motion.div
          className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-4 py-2 bg-[#1A2332] text-white rounded-lg shadow-lg whitespace-nowrap z-20"
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <p className="text-[#F59E0B]">Level {level}</p>
          <p>{title}</p>
          <div 
            className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-[#1A2332] rotate-45"
          />
        </motion.div>
      )}
    </div>
  );
}
