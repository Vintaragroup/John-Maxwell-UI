import { motion } from "motion/react";

interface GradientOrbProps {
  size?: number;
  isActive?: boolean;
  isListening?: boolean;
  onClick?: () => void;
}

export function GradientOrb({ 
  size = 120, 
  isActive = false, 
  isListening = false,
  onClick 
}: GradientOrbProps) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      {/* Outer glow rings when active */}
      {isActive && (
        <>
          <motion.div
            className="absolute rounded-full"
            style={{
              width: size * 1.3,
              height: size * 1.3,
              background: "radial-gradient(circle, rgba(37, 99, 235, 0.2) 0%, transparent 70%)",
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.4, 0.2, 0.4],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute rounded-full"
            style={{
              width: size * 1.5,
              height: size * 1.5,
              background: "radial-gradient(circle, rgba(37, 99, 235, 0.15) 0%, transparent 70%)",
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.1, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
          />
        </>
      )}

      {/* Main orb */}
      <motion.button
        onClick={onClick}
        className="relative rounded-full overflow-hidden cursor-pointer"
        style={{
          width: size,
          height: size,
          background: isListening
            ? "linear-gradient(135deg, #2563EB 0%, #60A5FA 50%, #F59E0B 100%)"
            : "linear-gradient(135deg, #1A2332 0%, #2A3544 50%, #1A2332 100%)",
        }}
        animate={
          isListening
            ? {
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }
            : isActive
            ? {
                scale: [1, 1.05, 1],
              }
            : {}
        }
        transition={
          isListening
            ? {
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }
            : {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
        whileTap={{ scale: 0.95 }}
      >
        {/* Inner shimmer */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: isListening
              ? "radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.3) 0%, transparent 60%)"
              : "radial-gradient(circle at 30% 30%, rgba(37, 99, 235, 0.3) 0%, transparent 60%)",
          }}
          animate={
            isActive || isListening
              ? {
                  opacity: [0.5, 0.8, 0.5],
                }
              : {}
          }
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Rotating gradient overlay for listening state */}
        {isListening && (
          <motion.div
            className="absolute inset-0"
            style={{
              background: "conic-gradient(from 0deg, transparent, rgba(255, 255, 255, 0.2), transparent)",
            }}
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        )}
      </motion.button>

      {/* Subtle particles when active */}
      {isActive && (
        <>
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full"
              style={{
                backgroundColor: i % 2 === 0 ? "#2563EB" : "#F59E0B",
                left: `${30 + i * 20}%`,
                top: `${20 + i * 15}%`,
              }}
              animate={{
                y: [-10, -30, -10],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.3,
              }}
            />
          ))}
        </>
      )}
    </div>
  );
}
