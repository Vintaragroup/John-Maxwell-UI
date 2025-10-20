import { motion } from "motion/react";
import { useEffect, useState } from "react";

export type WaveformState = "idle" | "listening" | "playback";

interface VoiceWaveformProps {
  state: WaveformState;
  className?: string;
}

export function VoiceWaveform({ state, className = "" }: VoiceWaveformProps) {
  const [bars] = useState(() => 
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      delay: Math.random() * 0.4,
    }))
  );

  const getBarHeight = (index: number) => {
    if (state === "idle") {
      return 4;
    }
    
    if (state === "listening") {
      // Random heights for listening state
      const baseHeight = 8 + Math.sin(index * 0.5) * 12;
      return baseHeight;
    }
    
    if (state === "playback") {
      // Rhythmic pattern for playback
      const pattern = Math.sin(index * 0.8) * 16 + 12;
      return pattern;
    }
    
    return 4;
  };

  const getBarAnimation = (index: number, delay: number) => {
    if (state === "idle") {
      return {
        height: 4,
      };
    }

    if (state === "listening") {
      return {
        height: [
          getBarHeight(index),
          getBarHeight(index) + Math.random() * 8,
          getBarHeight(index),
        ],
      };
    }

    if (state === "playback") {
      return {
        height: [
          getBarHeight(index),
          getBarHeight(index) + 8,
          getBarHeight(index),
        ],
      };
    }

    return { height: 4 };
  };

  const getBarTransition = (delay: number) => {
    if (state === "idle") {
      return { duration: 0.3 };
    }

    if (state === "listening") {
      return {
        duration: 0.3 + Math.random() * 0.2,
        repeat: Infinity,
        ease: "easeInOut",
        delay: delay,
      };
    }

    if (state === "playback") {
      return {
        duration: 0.4,
        repeat: Infinity,
        ease: "easeInOut",
        delay: delay,
      };
    }

    return { duration: 0.3 };
  };

  return (
    <div className={`flex items-center justify-center gap-1 h-12 ${className}`}>
      {bars.map((bar, index) => (
        <motion.div
          key={bar.id}
          className="w-1 rounded-full"
          style={{
            background: `linear-gradient(to top, #2563EB, #60A5FA)`,
            originY: 0.5,
          }}
          animate={getBarAnimation(index, bar.delay)}
          transition={getBarTransition(bar.delay)}
          initial={{ height: 4 }}
        />
      ))}
    </div>
  );
}
