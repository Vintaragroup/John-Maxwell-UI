import { motion } from "motion/react";

interface FlowingOrbProps {
  size?: number;
  isActive?: boolean;
  isListening?: boolean;
  onClick?: () => void;
}

export function FlowingOrb({ 
  size = 240, 
  isActive = false, 
  isListening = false,
  onClick 
}: FlowingOrbProps) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      {/* Far outer glow - atmospheric */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: size * 1.8,
          height: size * 1.8,
          background: "radial-gradient(circle, rgba(59, 130, 246, 0.12) 0%, rgba(37, 99, 235, 0.08) 40%, transparent 70%)",
          filter: "blur(24px)",
        }}
        animate={{
          scale: isActive ? [1, 1.2, 1] : [1, 1.1, 1],
          opacity: isActive ? [0.6, 0.9, 0.6] : [0.4, 0.6, 0.4],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Flowing petals container */}
      <div className="absolute" style={{ width: size, height: size }}>
        {/* Create 6 flowing petal shapes */}
        {[0, 1, 2, 3, 4, 5].map((index) => {
          const rotation = index * 60;
          
          return (
            <motion.div
              key={index}
              className="absolute"
              style={{
                left: "50%",
                top: "50%",
                transformOrigin: "center",
                transform: `rotate(${rotation}deg)`,
              }}
              animate={
                isActive
                  ? {
                      rotate: [rotation, rotation + 360],
                    }
                  : {
                      rotate: [rotation, rotation + 360],
                    }
              }
              transition={{
                duration: isActive ? 8 : 12,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {/* Petal shape */}
              <motion.div
                className="absolute"
                style={{
                  width: size * 0.35,
                  height: size * 0.65,
                  left: "50%",
                  top: "50%",
                  marginLeft: `-${size * 0.175}px`,
                  marginTop: `-${size * 0.325}px`,
                  background: index % 2 === 0
                    ? "radial-gradient(ellipse at center, rgba(59, 130, 246, 0.35) 0%, rgba(96, 165, 250, 0.22) 40%, rgba(147, 197, 253, 0.1) 60%, transparent 75%)"
                    : "radial-gradient(ellipse at center, rgba(37, 99, 235, 0.4) 0%, rgba(59, 130, 246, 0.25) 40%, rgba(96, 165, 250, 0.12) 60%, transparent 75%)",
                  filter: "blur(4px)",
                  borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
                }}
                animate={{
                  scaleY: isActive 
                    ? [1, 1.15, 0.95, 1.1, 1]
                    : [1, 1.08, 0.98, 1.05, 1],
                  opacity: isActive ? [0.7, 0.9, 0.8, 0.95, 0.7] : [0.5, 0.7, 0.6, 0.75, 0.5],
                }}
                transition={{
                  duration: 3 + index * 0.2,
                  repeat: Infinity,
                  ease: [0.45, 0.05, 0.55, 0.95],
                  delay: index * 0.15,
                }}
              />
            </motion.div>
          );
        })}

        {/* Secondary layer - offset petals for depth */}
        {[0, 1, 2, 3, 4, 5].map((index) => {
          const rotation = index * 60 + 30; // Offset by 30 degrees
          
          return (
            <motion.div
              key={`secondary-${index}`}
              className="absolute"
              style={{
                left: "50%",
                top: "50%",
                transformOrigin: "center",
                transform: `rotate(${rotation}deg)`,
              }}
              animate={{
                rotate: [rotation, rotation - 360],
              }}
              transition={{
                duration: isActive ? 10 : 15,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <motion.div
                className="absolute"
                style={{
                  width: size * 0.28,
                  height: size * 0.55,
                  left: "50%",
                  top: "50%",
                  marginLeft: `-${size * 0.14}px`,
                  marginTop: `-${size * 0.275}px`,
                  background: index % 2 === 0
                    ? "radial-gradient(ellipse at center, rgba(96, 165, 250, 0.28) 0%, rgba(147, 197, 253, 0.18) 40%, rgba(191, 219, 254, 0.08) 60%, transparent 75%)"
                    : "radial-gradient(ellipse at center, rgba(59, 130, 246, 0.3) 0%, rgba(96, 165, 250, 0.2) 40%, rgba(147, 197, 253, 0.1) 60%, transparent 75%)",
                  filter: "blur(3px)",
                  borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
                }}
                animate={{
                  scaleY: isActive 
                    ? [1, 1.12, 0.92, 1.08, 1]
                    : [1, 1.05, 0.96, 1.03, 1],
                  opacity: isActive ? [0.6, 0.8, 0.7, 0.85, 0.6] : [0.4, 0.6, 0.5, 0.65, 0.4],
                }}
                transition={{
                  duration: 3.5 + index * 0.25,
                  repeat: Infinity,
                  ease: [0.43, 0.13, 0.23, 0.96],
                  delay: index * 0.2,
                }}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Central core - bright center point */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: size * 0.45,
          height: size * 0.45,
          background: "radial-gradient(circle, rgba(255, 255, 255, 0.7) 0%, rgba(147, 197, 253, 0.5) 20%, rgba(59, 130, 246, 0.35) 45%, rgba(37, 99, 235, 0.15) 70%, transparent 100%)",
          filter: "blur(2px)",
          boxShadow: "0 0 50px rgba(59, 130, 246, 0.4), 0 0 25px rgba(147, 197, 253, 0.3), inset 0 0 30px rgba(255, 255, 255, 0.2)",
        }}
        animate={{
          scale: isActive ? [1, 1.12, 1] : [1, 1.06, 1],
          opacity: isActive ? [0.9, 1, 0.9] : [0.7, 0.85, 0.7],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: [0.34, 0.46, 0.35, 0.94],
        }}
      />

      {/* Inner highlight - adds dimension */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: size * 0.3,
          height: size * 0.3,
          background: "radial-gradient(circle at 35% 35%, rgba(255, 255, 255, 0.85) 0%, rgba(255, 255, 255, 0.4) 35%, transparent 65%)",
          filter: "blur(1px)",
        }}
        animate={{
          opacity: isActive ? [0.8, 1, 0.8] : [0.6, 0.8, 0.6],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Clickable center area */}
      <motion.button
        onClick={onClick}
        className="absolute rounded-full cursor-pointer border-0 outline-none bg-transparent z-10"
        style={{
          width: size * 0.5,
          height: size * 0.5,
        }}
        whileTap={{ scale: 0.95 }}
        aria-label={isListening ? "Listening" : "Tap to speak"}
      >
        <span className="sr-only">{isListening ? "Listening" : "Tap to speak"}</span>
      </motion.button>

      {/* Rotating shimmer when active */}
      {isActive && (
        <motion.div
          className="absolute pointer-events-none"
          style={{
            width: size * 0.7,
            height: size * 0.7,
            borderRadius: "50%",
            background: "conic-gradient(from 0deg, transparent 0%, rgba(255, 255, 255, 0.25) 10%, transparent 20%, rgba(147, 197, 253, 0.2) 35%, transparent 45%, rgba(59, 130, 246, 0.15) 60%, transparent 70%, rgba(245, 158, 11, 0.12) 85%, transparent 95%)",
            filter: "blur(4px)",
          }}
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      )}

      {/* Pulsing energy rings when listening */}
      {isListening && (
        <>
          {[0, 1, 2].map((i) => (
            <motion.div
              key={`ring-${i}`}
              className="absolute rounded-full pointer-events-none"
              style={{
                width: size * 0.5,
                height: size * 0.5,
                border: "2px solid",
                borderColor: i % 2 === 0 ? "rgba(59, 130, 246, 0.25)" : "rgba(96, 165, 250, 0.2)",
                filter: "blur(2px)",
              }}
              animate={{
                scale: [1, 2.5, 2.5],
                opacity: [0.6, 0.2, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeOut",
                delay: i * 1,
              }}
            />
          ))}
        </>
      )}

      {/* Floating particles when active */}
      {isActive && (
        <>
          {[...Array(12)].map((_, i) => {
            const angle = (i * 30) + (Math.random() * 10 - 5);
            const radius = size * (0.35 + Math.random() * 0.15);
            const x = Math.cos((angle * Math.PI) / 180) * radius;
            const y = Math.sin((angle * Math.PI) / 180) * radius;
            const randomDelay = Math.random() * 2;
            const randomDuration = 4 + Math.random() * 2;

            return (
              <motion.div
                key={`particle-${i}`}
                className="absolute rounded-full pointer-events-none"
                style={{
                  left: "50%",
                  top: "50%",
                  width: i % 3 === 0 ? 3 : 2,
                  height: i % 3 === 0 ? 3 : 2,
                  background: i % 4 === 0
                    ? "radial-gradient(circle, rgba(147, 197, 253, 0.8) 0%, transparent 70%)"
                    : i % 4 === 1
                    ? "radial-gradient(circle, rgba(59, 130, 246, 0.7) 0%, transparent 70%)"
                    : i % 4 === 2
                    ? "radial-gradient(circle, rgba(96, 165, 250, 0.6) 0%, transparent 70%)"
                    : "radial-gradient(circle, rgba(252, 211, 77, 0.5) 0%, transparent 70%)",
                  filter: "blur(1.5px)",
                  boxShadow: i % 4 === 3
                    ? "0 0 6px rgba(245, 158, 11, 0.5)"
                    : "0 0 6px rgba(59, 130, 246, 0.5)",
                }}
                animate={{
                  x: [0, x * 1.3, x * 0.7, 0],
                  y: [0, y * 1.3, y * 0.7, 0],
                  opacity: [0, 0.8, 0.6, 0],
                  scale: [0.3, 1.2, 0.8, 0.3],
                }}
                transition={{
                  duration: randomDuration,
                  repeat: Infinity,
                  ease: [0.43, 0.13, 0.23, 0.96],
                  delay: randomDelay,
                }}
              />
            );
          })}
        </>
      )}

      {/* Subtle drifting motes for ambient effect */}
      {(isActive || isListening) && (
        <>
          {[...Array(8)].map((_, i) => {
            const startX = (i % 4 - 1.5) * (size * 0.12);
            const randomDelay = Math.random() * 4;
            
            return (
              <motion.div
                key={`mote-${i}`}
                className="absolute rounded-full pointer-events-none"
                style={{
                  width: 2,
                  height: 2,
                  background: "rgba(255, 255, 255, 0.5)",
                  filter: "blur(1px)",
                  left: "50%",
                  top: "50%",
                  boxShadow: "0 0 4px rgba(147, 197, 253, 0.6)",
                }}
                animate={{
                  y: [-size * 0.35, -size * 0.8],
                  x: [startX, startX + (Math.random() * 20 - 10)],
                  opacity: [0, 0.7, 0.5, 0],
                  scale: [0.4, 1.2, 0.9, 0.3],
                }}
                transition={{
                  duration: 5 + Math.random() * 3,
                  repeat: Infinity,
                  ease: [0.25, 0.46, 0.45, 0.94],
                  delay: randomDelay,
                }}
              />
            );
          })}
        </>
      )}

      {/* Gold accent shimmer when very active */}
      {isActive && (
        <motion.div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: size * 0.18,
            height: size * 0.18,
            background: "radial-gradient(circle, rgba(245, 158, 11, 0.4) 0%, rgba(252, 211, 77, 0.2) 45%, transparent 100%)",
            filter: "blur(3px)",
          }}
          animate={{
            x: [0, size * 0.1, -size * 0.1, 0],
            y: [0, -size * 0.08, size * 0.08, 0],
            opacity: [0.4, 0.7, 0.5, 0.4],
            scale: [0.8, 1.2, 1, 0.8],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: [0.45, 0.05, 0.55, 0.95],
          }}
        />
      )}
    </div>
  );
}
