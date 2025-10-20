import { motion } from "motion/react";
import { ChevronLeft, CheckCircle2, Circle, Lightbulb, MessageCircle, Clock } from "lucide-react";

interface MicroTaskScreenProps {
  onBack?: () => void;
  onComplete?: () => void;
}

export function MicroTaskScreen({ onBack, onComplete }: MicroTaskScreenProps) {
  return (
    <div className="flex-1 overflow-y-auto bg-gradient-to-br from-[#2563EB]/5 to-white pb-6">
      {/* Header with Back Button */}
      <div className="px-6 pt-6 pb-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {onBack && (
            <motion.button
              onClick={onBack}
              className="flex items-center gap-2 text-[#2563EB] mb-4 -ml-1"
              whileTap={{ scale: 0.95 }}
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Back</span>
            </motion.button>
          )}
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: "rgba(37, 99, 235, 0.15)" }}
            >
              <Lightbulb className="w-5 h-5 text-[#2563EB]" />
            </div>
            <div>
              <h1 className="text-[#1A2332]">Today's Focus</h1>
            </div>
          </div>
          <div
            className="inline-block px-3 py-1 rounded-full mt-2"
            style={{ backgroundColor: "rgba(37, 99, 235, 0.1)" }}
          >
            <span className="text-[#2563EB]">Level 2 — Permission</span>
          </div>
        </motion.div>
      </div>

      {/* Main Task Card */}
      <motion.div
        className="mx-6 mb-6 p-6 rounded-2xl bg-white border-2"
        style={{ borderColor: "#2563EB" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-start justify-between mb-4">
          <h2 className="text-[#1A2332] flex-1">
            Add value to someone on your team today
          </h2>
          <motion.button
            className="ml-4 mt-1"
            whileTap={{ scale: 0.95 }}
          >
            <Circle className="w-6 h-6 text-[#2563EB]" />
          </motion.button>
        </div>

        <div className="flex items-center gap-2 text-[#1A2332]/60 mb-6">
          <Clock className="w-4 h-4" />
          <span>5-10 minutes</span>
        </div>

        <div className="space-y-4">
          <div>
            <h3 className="text-[#1A2332] mb-2">The Task</h3>
            <p className="text-[#1A2332]/70">
              Reach out to one person on your team with a specific message of encouragement or appreciation. 
              Be genuine and mention something specific they've done well.
            </p>
          </div>

          <div className="pt-4 border-t" style={{ borderColor: "rgba(37, 99, 235, 0.1)" }}>
            <h3 className="text-[#1A2332] mb-2">Why This Matters</h3>
            <p className="text-[#1A2332]/70">
              Level 2 Leadership (Permission) is about building relationships and trust. 
              When you add value to others, you earn influence beyond your position.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Quick Reflection Prompts */}
      <motion.div
        className="mx-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-[#1A2332] mb-3">Reflection Prompts</h3>
        <div className="space-y-3">
          <motion.div
            className="p-4 rounded-xl bg-white"
            whileTap={{ scale: 0.98 }}
          >
            <p className="text-[#1A2332]/80">
              • Who on your team needs encouragement right now?
            </p>
          </motion.div>
          <motion.div
            className="p-4 rounded-xl bg-white"
            whileTap={{ scale: 0.98 }}
          >
            <p className="text-[#1A2332]/80">
              • What specific contribution have they made recently?
            </p>
          </motion.div>
          <motion.div
            className="p-4 rounded-xl bg-white"
            whileTap={{ scale: 0.98 }}
          >
            <p className="text-[#1A2332]/80">
              • How can you make your message feel personal and genuine?
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Talk to John About This */}
      <motion.div
        className="mx-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <motion.button
          className="w-full p-5 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#60A5FA] flex items-center justify-between group"
          whileTap={{ scale: 0.98 }}
          style={{
            boxShadow: "0 4px 16px rgba(37, 99, 235, 0.2)",
          }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <p className="text-white">Discuss with John</p>
              <p className="text-white/70">Get guidance on this task</p>
            </div>
          </div>
        </motion.button>
      </motion.div>

      {/* Mark Complete */}
      <motion.div
        className="mx-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <motion.button
          onClick={onComplete}
          className="w-full p-5 rounded-2xl border-2 flex items-center justify-center gap-3 group"
          style={{ 
            borderColor: "#2563EB",
            backgroundColor: "rgba(37, 99, 235, 0.05)"
          }}
          whileTap={{ scale: 0.98 }}
        >
          <CheckCircle2 className="w-6 h-6 text-[#2563EB]" />
          <span className="text-[#2563EB]">Mark as Complete</span>
        </motion.button>
      </motion.div>
    </div>
  );
}
