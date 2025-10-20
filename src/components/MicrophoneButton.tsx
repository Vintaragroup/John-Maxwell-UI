import { motion } from "motion/react";
import { Mic } from "lucide-react";

export type MicState = "idle" | "listening" | "recording" | "processing" | "playback";

interface MicrophoneButtonProps {
  state: MicState;
  onPress?: () => void;
}

export function MicrophoneButton({ state, onPress }: MicrophoneButtonProps) {
  const getStateStyles = () => {
    switch (state) {
      case "idle":
        return {
          backgroundColor: "#2563EB",
          scale: 1,
        };
      case "listening":
        return {
          backgroundColor: "#2563EB",
          scale: 1.05,
        };
      case "recording":
        return {
          backgroundColor: "#2563EB",
          scale: [1, 1.05, 1],
        };
      case "processing":
        return {
          backgroundColor: ["#2563EB", "#60A5FA", "#2563EB"],
          scale: [1, 1.05, 1],
        };
      case "playback":
        return {
          backgroundColor: "#2563EB",
          scale: 1,
        };
      default:
        return {
          backgroundColor: "#2563EB",
          scale: 1,
        };
    }
  };

  const getRippleAnimation = () => {
    if (state === "listening") {
      return {
        scale: [1, 2, 2.5],
        opacity: [0.6, 0.3, 0],
      };
    }
    return {};
  };

  const getTransition = () => {
    switch (state) {
      case "recording":
        return {
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        };
      case "processing":
        return {
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        };
      default:
        return {
          duration: 0.3,
          ease: "easeInOut",
        };
    }
  };

  return (
    <div className="relative flex items-center justify-center">
      {/* Ripple effect for listening state */}
      {state === "listening" && (
        <>
          <motion.div
            className="absolute w-20 h-20 rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(37, 99, 235, 0.6) 0%, rgba(26, 35, 50, 0.4) 50%, rgba(26, 35, 50, 0) 100%)",
            }}
            animate={getRippleAnimation()}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
          <motion.div
            className="absolute w-20 h-20 rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(37, 99, 235, 0.4) 0%, rgba(26, 35, 50, 0.2) 50%, rgba(26, 35, 50, 0) 100%)",
            }}
            animate={getRippleAnimation()}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeOut",
              delay: 0.5,
            }}
          />
        </>
      )}

      {/* Playback rotating ring */}
      {state === "playback" && (
        <motion.div
          className="absolute w-24 h-24 rounded-full border-4 border-transparent"
          style={{
            borderTopColor: "#2563EB",
            borderRightColor: "#2563EB",
          }}
          animate={{ rotate: 360 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      )}

      {/* Main button */}
      <motion.button
        onClick={onPress}
        className="relative w-20 h-20 rounded-full flex items-center justify-center shadow-lg"
        animate={getStateStyles()}
        transition={getTransition()}
        whileTap={{ scale: 0.95 }}
        style={{
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
        }}
      >
        <Mic className="w-8 h-8 text-white" strokeWidth={2} />
      </motion.button>

      {/* Breathing glow effect for recording */}
      {state === "recording" && (
        <motion.div
          className="absolute w-20 h-20 rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(37, 99, 235, 0.4) 0%, rgba(96, 165, 250, 0.2) 50%, transparent 100%)",
          }}
          animate={{
            scale: [0.9, 1.1, 0.9],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}
    </div>
  );
}
