import { motion } from "motion/react";
import { ArrowLeft, MessageCircle, Clock, Calendar } from "lucide-react";

interface Conversation {
  id: number;
  date: string;
  time: string;
  duration: string;
  preview: string;
  keyTopic: string;
  messageCount: number;
}

interface ConversationHistoryProps {
  onBack: () => void;
  onSelectConversation: (id: number) => void;
}

const mockConversations: Conversation[] = [
  {
    id: 1,
    date: "Today",
    time: "2:30 PM",
    duration: "12 min",
    preview: "We discussed delegation challenges and empowering your team...",
    keyTopic: "Delegation & Trust",
    messageCount: 8,
  },
  {
    id: 2,
    date: "Yesterday",
    time: "9:15 AM",
    duration: "15 min",
    preview: "Explored the Law of Influence and building authentic relationships...",
    keyTopic: "Influence",
    messageCount: 10,
  },
  {
    id: 3,
    date: "Dec 8",
    time: "7:45 PM",
    duration: "10 min",
    preview: "Talked about handling difficult conversations with team members...",
    keyTopic: "Communication",
    messageCount: 7,
  },
  {
    id: 4,
    date: "Dec 7",
    time: "6:20 AM",
    duration: "8 min",
    preview: "Discussed time management and strategic priorities as a leader...",
    keyTopic: "Time Management",
    messageCount: 6,
  },
  {
    id: 5,
    date: "Dec 5",
    time: "8:30 PM",
    duration: "18 min",
    preview: "Your first conversation - we explored your leadership journey...",
    keyTopic: "Getting Started",
    messageCount: 12,
  },
];

export function ConversationHistory({ onBack, onSelectConversation }: ConversationHistoryProps) {
  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 py-5 flex items-center gap-4 border-b border-gray-100">
        <motion.button
          onClick={onBack}
          className="p-2 -ml-2 rounded-full hover:bg-gray-100"
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft className="w-5 h-5 text-[#1A2332]" />
        </motion.button>
        <div>
          <h2 className="text-[#1A2332]">Conversations with John</h2>
          <p className="text-[#1A2332]/60">{mockConversations.length} sessions</p>
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        <div className="space-y-3">
          {mockConversations.map((conversation, index) => (
            <motion.button
              key={conversation.id}
              onClick={() => onSelectConversation(conversation.id)}
              className="w-full p-4 rounded-2xl bg-gradient-to-br from-white to-gray-50 border border-gray-100 text-left hover:border-[#2563EB]/30 transition-all"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Header row */}
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2563EB]/10 to-[#60A5FA]/10 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-[#2563EB]" />
                  </div>
                  <div>
                    <p className="text-[#1A2332]">{conversation.keyTopic}</p>
                    <div className="flex items-center gap-2 text-[#1A2332]/50 mt-0.5">
                      <span>{conversation.date}</span>
                      <span>•</span>
                      <span>{conversation.time}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[#1A2332]/50">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{conversation.duration}</span>
                </div>
              </div>

              {/* Preview */}
              <p className="text-[#1A2332]/70 line-clamp-2 mb-2">
                {conversation.preview}
              </p>

              {/* Footer */}
              <div className="flex items-center gap-2 text-[#1A2332]/40">
                <span>{conversation.messageCount} messages</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
