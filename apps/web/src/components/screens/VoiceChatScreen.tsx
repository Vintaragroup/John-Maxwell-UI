import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FlowingOrb } from "../voice/FlowingOrb";
import { X, Volume2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

type VoiceState = "idle" | "listening" | "processing" | "responding";

interface Message {
  id: number;
  type: "user" | "coach";
  text: string;
  quote?: string;
  timestamp: Date;
}

interface VoiceChatScreenProps {
  onEnd?: (conversationData: any) => void;
  isOnboarding?: boolean;
}

export function VoiceChatScreen({ onEnd, isOnboarding = false }: VoiceChatScreenProps) {
  const navigate = useNavigate();
  const [voiceState, setVoiceState] = useState<VoiceState>("idle");
  const [currentSpeech, setCurrentSpeech] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [turnCount, setTurnCount] = useState(0);

  // Auto-start with John's greeting
  useEffect(() => {
    const greeting = isOnboarding 
      ? "Hello! I'm John Maxwell, and I'm thrilled to begin this leadership journey with you. Tell me, what brings you here today? What's your biggest leadership challenge right now?"
      : "Welcome back. I'm here for you. What's on your mind today?";
    
    setVoiceState("responding");
    setCurrentSpeech(greeting);
    
    const greetingMessage: Message = {
      id: 1,
      type: "coach",
      text: greeting,
      timestamp: new Date(),
    };
    setMessages([greetingMessage]);

    // After greeting, switch to idle
    const t = setTimeout(() => {
      setVoiceState("idle");
      setCurrentSpeech("");
    }, 4000);
    return () => clearTimeout(t);
  }, [isOnboarding]);

  const conversationExamples = [
    {
      user: "I've been struggling with delegating tasks to my team. I want to do everything myself.",
      coach: "That's a common challenge for developing leaders. Remember, leadership isn't about doing everything yourself—it's about empowering others to grow. When you delegate, you multiply your effectiveness.",
      quote: "Leadership develops daily, not in a day.",
    },
    {
      user: "How do I handle team members who resist change?",
      coach: "Change is always challenging. The key is to help people see the vision. Connect the change to their values and show them how it benefits them personally. People don't resist change, they resist being changed.",
      quote: "People buy into the leader before they buy into the vision.",
    },
    {
      user: "I'm having trouble balancing all my responsibilities.",
      coach: "Time management is really about priority management. You can't do everything, but you can do the right things. Focus on what only you can do, and empower others to handle the rest. Remember, you teach what you know, but you reproduce what you are.",
    },
  ];

  const handleOrbClick = () => {
    if (voiceState === "idle") {
      // Start listening
      setVoiceState("listening");
      
      // Simulate recording for 3 seconds
      setTimeout(() => {
        setVoiceState("processing");

        // Pick a conversation example
        const example = conversationExamples[turnCount % conversationExamples.length];

        // Add user message (stored, not shown as chat bubbles)
        const userMessage: Message = {
          id: messages.length + 1,
          type: "user",
          text: example.user,
          timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);

        // Simulate processing then response
        setTimeout(() => {
          setVoiceState("responding");
          setCurrentSpeech(example.coach);

          const coachMessage: Message = {
            id: messages.length + 2,
            type: "coach",
            text: example.coach,
            quote: example.quote,
            timestamp: new Date(),
          };

          setMessages((prev) => [...prev, coachMessage]);
          setTurnCount((c) => c + 1);

          // Return to idle after response
          setTimeout(() => {
            setVoiceState("idle");
            setCurrentSpeech("");
          }, 5000);
        }, 1500);
      }, 3000);
    }
  };

  const handleEndSession = () => {
    const conversationData = {
      id: Date.now(),
      date: new Date(),
      messages: messages,
      duration: `${Math.floor(messages.length * 1.5)} min`,
      keyTopic: isOnboarding ? "Getting Started" : "Leadership Reflection",
    };
    
    if (onEnd) onEnd(conversationData);
    else navigate('/dashboard');
  };

  return (
    <div className="flex-1 flex flex-col bg-gradient-to-b from-gray-50/30 via-white to-gray-50/50 relative overflow-hidden">
      {/* Ambient background effect */}
      <div className="absolute inset-0 opacity-30">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(37, 99, 235, 0.15) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(96, 165, 250, 0.1) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
          animate={{
            x: [0, -30, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Minimal Header */}
      <div className="relative z-10 px-6 py-4 flex items-center justify-between">
        <motion.button
          onClick={handleEndSession}
          className="p-2 rounded-full hover:bg-white/50 backdrop-blur-sm"
          whileTap={{ scale: 0.95 }}
        >
          <X className="w-5 h-5 text-[#1A2332]/60" />
        </motion.button>
        
        <motion.div 
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/40 backdrop-blur-md border border-white/20"
          animate={{
            opacity: voiceState !== "idle" ? 1 : 0.7,
          }}
        >
          {voiceState === "responding" && (
            <Volume2 className="w-4 h-4 text-[#2563EB]" />
          )}
          <motion.div
            className="w-2 h-2 rounded-full bg-[#2563EB]"
            animate={{
              opacity: voiceState !== "idle" ? [1, 0.4, 1] : 0.5,
              scale: voiceState === "listening" ? [1, 1.2, 1] : 1,
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <span className="text-[#1A2332]/70">
            {voiceState === "idle" && "Ready to listen"}
            {voiceState === "listening" && "Listening..."}
            {voiceState === "processing" && "Thinking..."}
            {voiceState === "responding" && "Speaking..."}
          </span>
        </motion.div>

        <div className="w-9" /> {/* Spacer */}
      </div>

      {/* Center content - Just the orb and status */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-8">

        {/* Flowing Orb - Main focus */}
        <div className="mb-8">
          <FlowingOrb
            size={320}
            isActive={voiceState !== "idle"}
            isListening={voiceState === "listening"}
            onClick={handleOrbClick}
          />
        </div>

        {/* What John is saying - Only show during response */}
        <AnimatePresence mode="wait">
          {currentSpeech && voiceState === "responding" && (
            <motion.div
              key="speech"
              className="max-w-md text-center px-8 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-[#1A2332]/80 leading-relaxed italic">
                "{currentSpeech}"
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Instruction text */}
        <motion.div
          className="text-center mb-8"
          animate={{
            opacity: voiceState === "idle" ? 1 : 0.4,
          }}
        >
          <p className="text-[#1A2332]/60">
            {voiceState === "idle" && "Tap John's presence to speak"}
            {voiceState === "listening" && "I'm listening to you..."}
            {voiceState === "processing" && "Reflecting on your words..."}
            {voiceState === "responding" && ""}
          </p>
          {voiceState === "idle" && messages.length <= 1 && (
            <p className="text-[#1A2332]/40 mt-2">Available 24/7, whenever you need guidance</p>
          )}
        </motion.div>

        {/* End Session Button - Show after a few exchanges */}
        {messages.length >= 5 && voiceState === "idle" && (
          <motion.button
            onClick={handleEndSession}
            className="px-8 py-3 rounded-full bg-white/60 backdrop-blur-sm border border-gray-200/50 text-[#1A2332]/70 hover:text-[#1A2332] hover:bg-white hover:border-gray-300 transition-all shadow-sm"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            End conversation & review
          </motion.button>
        )}
      </div>
    </div>
  );
}
