import { motion } from "motion/react";
import { FlowingOrb } from "../voice/FlowingOrb";
import { MessageCircle, Clock, History } from "lucide-react";
import { useState } from "react";
import { ConversationHistory } from "./ConversationHistory";

interface CoachingScreenProps {
  onStartSession?: () => void;
  onViewConversation?: (id: number) => void;
}

const recentSessions = [
  {
    id: 1,
    topic: "Delegation challenges",
    date: "Yesterday",
    duration: "8 min",
  },
  {
    id: 2,
    topic: "Building team trust",
    date: "2 days ago",
    duration: "12 min",
  },
  {
    id: 3,
    topic: "Communication strategies",
    date: "5 days ago",
    duration: "10 min",
  },
];

const suggestedTopics = [
  "Building Trust",
  "Leading by Example",
  "Handling Tough Conversations",
  "Vision Casting",
  "Developing Others",
  "Time Management",
];

export function CoachingScreen({ onStartSession, onViewConversation }: CoachingScreenProps) {
  const [showHistory, setShowHistory] = useState(false);

  const handleViewConversation = (id: number) => {
    setShowHistory(false);
    if (onViewConversation) {
      onViewConversation(id);
    }
  };

  if (showHistory) {
    return (
      <ConversationHistory 
        onBack={() => setShowHistory(false)} 
        onSelectConversation={handleViewConversation}
      />
    );
  }
  return (
    <div className="flex-1 overflow-y-auto bg-white pb-6">
      {/* Header with History Button */}
      <div className="px-6 pt-6 pb-4">
        <motion.div
          className="flex items-start justify-between"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1 className="text-[#1A2332] mb-1">Your Leadership Coach</h1>
            <p className="text-[#1A2332]/60">Reflect, learn, and grow</p>
          </div>
          
          <motion.button
            onClick={() => setShowHistory(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 hover:bg-gray-100 text-[#1A2332]/70 transition-colors"
            whileTap={{ scale: 0.95 }}
          >
            <History className="w-4 h-4" />
            <span>History</span>
          </motion.button>
        </motion.div>
      </div>

      {/* Main Ethereal Orb Section */}
      <motion.div
        className="px-6 mb-8 mt-4 flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <div className="mb-8">
          <FlowingOrb size={220} isActive={true} onClick={onStartSession} />
        </div>

        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-[#1A2332] mb-2">John is here for you</h3>
          <p className="text-[#1A2332]/60 max-w-xs">
            Tap his presence to start a conversation. Available anytime, day or night.
          </p>
        </motion.div>

        <motion.button
          onClick={onStartSession}
          className="px-8 py-4 rounded-full bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-all shadow-lg shadow-[#2563EB]/20"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Start Conversation
        </motion.button>
      </motion.div>

      {/* Suggested Topics */}
      <div className="px-6 mb-6">
        <h3 className="text-[#1A2332] mb-3">Suggested Topics</h3>
        
        <div className="flex flex-wrap gap-2">
          {suggestedTopics.map((topic, index) => (
            <motion.button
              key={topic}
              className="px-4 py-2 rounded-full bg-white border transition-all"
              style={{
                borderColor: "rgba(26, 35, 50, 0.1)",
              }}
              whileHover={{
                borderColor: "#2563EB",
                backgroundColor: "rgba(37, 99, 235, 0.05)",
              }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + index * 0.05 }}
            >
              <span className="text-[#1A2332]">{topic}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Recent Reflections */}
      <div className="px-6">
        <h3 className="text-[#1A2332] mb-3">Recent Sessions</h3>
        
        <div className="space-y-2">
          {recentSessions.map((session, index) => (
            <motion.div
              key={session.id}
              className="p-4 rounded-2xl bg-white flex items-center gap-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "rgba(37, 99, 235, 0.1)" }}
              >
                <MessageCircle className="w-6 h-6" style={{ color: "#2563EB" }} />
              </div>

              <div className="flex-1">
                <h4 className="text-[#1A2332] mb-1">{session.topic}</h4>
                <div className="flex items-center gap-3 text-[#1A2332]/60">
                  <span>{session.date}</span>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{session.duration}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
