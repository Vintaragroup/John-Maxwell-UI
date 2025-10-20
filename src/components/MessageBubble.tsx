import { motion } from "motion/react";
import { VoiceWaveform } from "./VoiceWaveform";

export type MessageType = "user" | "coach" | "coach-quote";

interface MessageBubbleProps {
  type: MessageType;
  message: string;
  quote?: string;
  author?: string;
  showWaveform?: boolean;
}

export function MessageBubble({ 
  type, 
  message, 
  quote, 
  author = "John Maxwell",
  showWaveform = false 
}: MessageBubbleProps) {
  const isUser = type === "user";
  const hasQuote = type === "coach-quote";

  return (
    <motion.div
      className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <div className={`max-w-[80%] ${isUser ? "items-end" : "items-start"} flex flex-col`}>
        <div
          className={`rounded-[20px] px-5 py-3 shadow-md ${
            isUser
              ? "bg-[#1A2332] text-white"
              : "bg-[#F5F1E8] text-[#1A2332]"
          }`}
          style={{
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
          }}
        >
          <p className="whitespace-pre-wrap">{message}</p>

          {hasQuote && quote && (
            <motion.div
              className="mt-3 pt-3 border-t border-[#2563EB]/30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              <p 
                className="text-[#2563EB] italic"
                style={{ 
                  fontFamily: "'Playfair Display', serif",
                }}
              >
                "{quote}"
              </p>
              <p className="text-[#1A2332]/60 mt-1">— {author}</p>
            </motion.div>
          )}
        </div>

        {showWaveform && !isUser && (
          <motion.div
            className="mt-2 w-full max-w-[200px]"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.3 }}
          >
            <VoiceWaveform state="playback" />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
