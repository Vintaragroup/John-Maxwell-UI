import { motion } from "motion/react";
import { Play, Pause } from "lucide-react";
import { VoiceWaveform } from "./VoiceWaveform";
import { useState } from "react";

interface PlaybackBubbleProps {
  isPlaying?: boolean;
  onToggle?: () => void;
}

export function PlaybackBubble({ isPlaying = false, onToggle }: PlaybackBubbleProps) {
  const [localPlaying, setLocalPlaying] = useState(isPlaying);

  const handleToggle = () => {
    setLocalPlaying(!localPlaying);
    onToggle?.();
  };

  const playing = onToggle ? isPlaying : localPlaying;

  return (
    <motion.div
      className="relative flex items-center justify-center"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* Outer glow pulse */}
      {playing && (
        <>
          <motion.div
            className="absolute w-full h-full rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(37, 99, 235, 0.3) 0%, transparent 70%)",
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.6, 0.3, 0.6],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute w-full h-full rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(37, 99, 235, 0.2) 0%, transparent 70%)",
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.4, 0.2, 0.4],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          />
        </>
      )}

      {/* Main playback container */}
      <motion.button
        onClick={handleToggle}
        className="relative bg-[#F5F1E8] rounded-3xl px-6 py-4 flex items-center gap-4 shadow-lg"
        whileTap={{ scale: 0.95 }}
        style={{
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
        }}
      >
        {/* Play/Pause icon */}
        <motion.div
          className="w-10 h-10 rounded-full bg-[#2563EB] flex items-center justify-center flex-shrink-0"
          animate={playing ? { scale: [1, 1.05, 1] } : {}}
          transition={{
            duration: 1,
            repeat: playing ? Infinity : 0,
            ease: "easeInOut",
          }}
        >
          {playing ? (
            <Pause className="w-5 h-5 text-white fill-white" />
          ) : (
            <Play className="w-5 h-5 text-white fill-white" />
          )}
        </motion.div>

        {/* Waveform */}
        <div className="w-48">
          <VoiceWaveform state={playing ? "playback" : "idle"} />
        </div>
      </motion.button>
    </motion.div>
  );
}
