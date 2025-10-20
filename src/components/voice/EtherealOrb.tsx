import { motion } from "motion/react";

interface EtherealOrbProps {
  size?: number;
  isActive?: boolean;
  isListening?: boolean;
  onClick?: () => void;
}

export function EtherealOrb({ 
  size = 180, 
  isActive = false, 
  isListening = false,
  onClick 
}: EtherealOrbProps) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      {/* Far outer glow - very soft and diffused */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: size * 2.2,
          height: size * 2.2,
          background: isListening
            ? "radial-gradient(circle, rgba(96, 165, 250, 0.08) 0%, rgba(37, 99, 235, 0.06) 30%, transparent 60%)"
            : "radial-gradient(circle, rgba(37, 99, 235, 0.06) 0%, rgba(96, 165, 250, 0.04) 30%, transparent 60%)",
          filter: "blur(50px)",
        }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: isActive ? [0.4, 0.7, 0.4] : [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: [0.45, 0.05, 0.55, 0.95], // Organic easing
        }}
      />

      {/* Outer ethereal layer */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: size * 1.6,
          height: size * 1.6,
          background: isListening
            ? "radial-gradient(circle at 40% 40%, rgba(96, 165, 250, 0.12) 0%, rgba(37, 99, 235, 0.08) 40%, transparent 70%)"
            : "radial-gradient(circle at 40% 40%, rgba(37, 99, 235, 0.1) 0%, rgba(96, 165, 250, 0.06) 40%, transparent 70%)",
          filter: "blur(35px)",
        }}
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.5, 0.8, 0.5],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: [0.43, 0.13, 0.23, 0.96],
          times: [0, 0.5, 1],
        }}
      />

      {/* Middle glow with mesh gradient effect */}
      <motion.div
        className="absolute"
        style={{
          width: size * 1.2,
          height: size * 1.2,
          borderRadius: "50%",
          background: isListening
            ? "radial-gradient(circle at 35% 35%, rgba(255, 255, 255, 0.15) 0%, rgba(96, 165, 250, 0.2) 20%, rgba(37, 99, 235, 0.15) 50%, transparent 75%)"
            : "radial-gradient(circle at 35% 35%, rgba(255, 255, 255, 0.12) 0%, rgba(37, 99, 235, 0.18) 20%, rgba(96, 165, 250, 0.1) 50%, transparent 75%)",
          filter: "blur(25px)",
        }}
        animate={{
          scale: isListening ? [1, 1.15, 1] : [1, 1.08, 1],
          opacity: [0.6, 0.9, 0.6],
          x: [0, 3, 0],
          y: [0, -3, 0],
        }}
        transition={{
          duration: isListening ? 2.5 : 4,
          repeat: Infinity,
          ease: [0.25, 0.46, 0.45, 0.94],
        }}
      />

      {/* Inner core - soft, no hard edges */}
      <motion.div
        className="absolute overflow-visible"
        style={{
          width: size * 0.85,
          height: size * 0.85,
          borderRadius: "50%",
          background: isListening
            ? "radial-gradient(ellipse at 30% 30%, rgba(255, 255, 255, 0.4) 0%, rgba(96, 165, 250, 0.25) 25%, rgba(37, 99, 235, 0.15) 55%, rgba(26, 35, 50, 0.05) 85%, transparent 100%)"
            : "radial-gradient(ellipse at 30% 30%, rgba(255, 255, 255, 0.3) 0%, rgba(37, 99, 235, 0.2) 25%, rgba(96, 165, 250, 0.12) 55%, rgba(26, 35, 50, 0.04) 85%, transparent 100%)",
          filter: "blur(2px)",
          boxShadow: isListening
            ? "0 0 60px rgba(96, 165, 250, 0.15), 0 0 30px rgba(37, 99, 235, 0.1)"
            : "0 0 40px rgba(37, 99, 235, 0.1), 0 0 20px rgba(96, 165, 250, 0.08)",
        }}
        animate={{
          scale: isListening ? [1, 1.06, 1] : [1, 1.03, 1],
        }}
        transition={{
          duration: isListening ? 2.2 : 3.5,
          repeat: Infinity,
          ease: [0.34, 0.46, 0.35, 0.94],
        }}
      />

      {/* Main touchable orb - completely soft */}
      <motion.button
        onClick={onClick}
        className="relative overflow-visible cursor-pointer border-0 outline-none"
        style={{
          width: size * 0.7,
          height: size * 0.7,
          background: isListening
            ? "radial-gradient(circle at 32% 32%, rgba(255, 255, 255, 0.5) 0%, rgba(96, 165, 250, 0.35) 20%, rgba(37, 99, 235, 0.2) 50%, rgba(37, 99, 235, 0.1) 75%, transparent 100%)"
            : "radial-gradient(circle at 32% 32%, rgba(255, 255, 255, 0.4) 0%, rgba(37, 99, 235, 0.3) 20%, rgba(96, 165, 250, 0.15) 50%, rgba(26, 35, 50, 0.08) 75%, transparent 100%)",
          borderRadius: "50%",
          filter: "blur(1.5px)",
          backdropFilter: "blur(8px)",
          boxShadow: isListening
            ? "0 8px 32px rgba(37, 99, 235, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.1), inset 0 0 30px rgba(255, 255, 255, 0.2)"
            : "0 8px 32px rgba(37, 99, 235, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.08), inset 0 0 20px rgba(255, 255, 255, 0.15)",
        }}
        animate={
          isListening
            ? {
                scale: [1, 1.05, 1],
                rotate: [0, 2, 0],
              }
            : isActive
            ? {
                scale: [1, 1.025, 1],
              }
            : {
                scale: [1, 1.015, 1],
              }
        }
        transition={{
          duration: isListening ? 2.8 : 4.5,
          repeat: Infinity,
          ease: [0.42, 0, 0.58, 1],
        }}
        whileTap={{ scale: 0.96 }}
      >
        {/* Inner shimmer - very subtle */}
        <motion.div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle at 28% 28%, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.1) 40%, transparent 70%)",
            filter: "blur(8px)",
          }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Rotating shimmer when listening - very soft */}
        {isListening && (
          <motion.div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              background: "conic-gradient(from 0deg, transparent 0%, rgba(255, 255, 255, 0.15) 10%, transparent 20%, rgba(96, 165, 250, 0.12) 50%, transparent 60%, rgba(252, 211, 77, 0.1) 70%, transparent 80%, rgba(255, 255, 255, 0.15) 90%, transparent 100%)",
              filter: "blur(10px)",
            }}
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        )}

        {/* Add subtle texture overlay */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            mixBlendMode: "overlay",
          }}
        />
      </motion.button>

      {/* Organic floating particles - scattered randomly */}
      {isActive && (
        <>
          {[...Array(8)].map((_, i) => {
            // More organic, random placement
            const angle = (i * 45) + (isListening ? 22.5 : 0) + (Math.random() * 10 - 5);
            const radius = size * (0.38 + Math.random() * 0.1);
            const x = Math.cos((angle * Math.PI) / 180) * radius;
            const y = Math.sin((angle * Math.PI) / 180) * radius;
            const randomDelay = Math.random() * 2;
            const randomDuration = 3.5 + Math.random() * 2;

            return (
              <motion.div
                key={i}
                className="absolute rounded-full pointer-events-none"
                style={{
                  left: "50%",
                  top: "50%",
                  width: i % 2 === 0 ? 4 : 3,
                  height: i % 2 === 0 ? 4 : 3,
                  background: i % 3 === 0
                    ? "radial-gradient(circle, rgba(96, 165, 250, 0.6) 0%, transparent 70%)"
                    : i % 3 === 1
                    ? "radial-gradient(circle, rgba(37, 99, 235, 0.5) 0%, transparent 70%)"
                    : "radial-gradient(circle, rgba(252, 211, 77, 0.5) 0%, transparent 70%)",
                  filter: "blur(2px)",
                  boxShadow: i % 3 === 2
                    ? "0 0 8px rgba(245, 158, 11, 0.4)"
                    : "0 0 8px rgba(37, 99, 235, 0.4)",
                }}
                animate={{
                  x: [0, x * 1.2, x * 0.8, 0],
                  y: [0, y * 1.2, y * 0.8, 0],
                  opacity: [0, 0.7, 0.5, 0],
                  scale: [0.4, 1, 0.8, 0.4],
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

      {/* Soft energy ripples when listening */}
      {isListening && (
        <>
          {[0, 1, 2].map((i) => (
            <motion.div
              key={`ripple-${i}`}
              className="absolute rounded-full pointer-events-none"
              style={{
                width: size * 0.7,
                height: size * 0.7,
                border: "1.5px solid",
                borderColor: i % 2 === 0 ? "rgba(37, 99, 235, 0.2)" : "rgba(96, 165, 250, 0.15)",
                filter: "blur(2px)",
              }}
              animate={{
                scale: [1, 2.2, 2.2],
                opacity: [0.5, 0.1, 0],
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeOut",
                delay: i * 1.2,
              }}
            />
          ))}
        </>
      )}

      {/* Soft drifting motes - very ethereal */}
      {(isActive || isListening) && (
        <>
          {[...Array(6)].map((_, i) => {
            const startX = (i % 3 - 1) * (size * 0.15);
            const randomDelay = Math.random() * 3;
            
            return (
              <motion.div
                key={`mote-${i}`}
                className="absolute rounded-full pointer-events-none"
                style={{
                  width: i % 2 === 0 ? 2 : 1.5,
                  height: i % 2 === 0 ? 2 : 1.5,
                  background: "rgba(255, 255, 255, 0.4)",
                  filter: "blur(1.5px)",
                  left: "50%",
                  top: "50%",
                  boxShadow: "0 0 4px rgba(96, 165, 250, 0.5)",
                }}
                animate={{
                  y: [-size * 0.3, -size * 0.8],
                  x: [startX, startX + (Math.random() * 20 - 10)],
                  opacity: [0, 0.6, 0.4, 0],
                  scale: [0.5, 1, 0.8, 0.3],
                }}
                transition={{
                  duration: 5 + Math.random() * 2,
                  repeat: Infinity,
                  ease: [0.25, 0.46, 0.45, 0.94],
                  delay: randomDelay,
                }}
              />
            );
          })}
        </>
      )}

      {/* Soft light rays emanating when active */}
      {isActive && (
        <>
          {[...Array(4)].map((_, i) => {
            const angle = i * 90;
            
            return (
              <motion.div
                key={`ray-${i}`}
                className="absolute pointer-events-none"
                style={{
                  left: "50%",
                  top: "50%",
                  width: 2,
                  height: size * 0.4,
                  background: i % 2 === 0 
                    ? "linear-gradient(to bottom, rgba(37, 99, 235, 0.15), transparent)"
                    : "linear-gradient(to bottom, rgba(245, 158, 11, 0.1), transparent)",
                  filter: "blur(4px)",
                  transformOrigin: "top center",
                  transform: `rotate(${angle}deg) translateX(-50%)`,
                }}
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                  scaleY: [1, 1.2, 1],
                }}
                transition={{
                  duration: 4 + i * 0.5,
                  repeat: Infinity,
                  ease: [0.42, 0, 0.58, 1],
                  delay: i * 0.3,
                }}
              />
            );
          })}
        </>
      )}
    </div>
  );
}
