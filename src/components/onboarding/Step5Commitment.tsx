import { motion } from "motion/react";
import { OnboardingLayout } from "./OnboardingLayout";
import { Calendar, CalendarDays, CalendarRange } from "lucide-react";

interface Step5CommitmentProps {
  onComplete: (frequency: string) => void;
  onBack: () => void;
}

const frequencies = [
  {
    id: "daily",
    title: "Daily",
    description: "Build a consistent leadership habit",
    icon: Calendar,
  },
  {
    id: "alternate",
    title: "Every other day",
    description: "Steady progress with flexibility",
    icon: CalendarDays,
  },
  {
    id: "weekly",
    title: "Weekly",
    description: "Regular check-ins for busy schedules",
    icon: CalendarRange,
  },
];

export function Step5Commitment({ onComplete, onBack }: Step5CommitmentProps) {
  return (
    <OnboardingLayout 
      step={5} 
      totalSteps={5} 
      onBack={onBack}
      johnQuestion="Perfect! One last thing: Leadership develops daily, not in a day. How often would you like me to check in with you?"
    >
      <motion.div
        className="max-w-md mx-auto pt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.5 }}
      >
        <div className="space-y-3 mb-6">
          {frequencies.map((freq, index) => {
            const Icon = freq.icon;
            
            return (
              <motion.button
                key={freq.id}
                onClick={() => onComplete(freq.id)}
                className="w-full text-left p-5 rounded-2xl glass border-2 transition-all flex items-start gap-4 hover:border-[#2563EB] group"
                style={{
                  borderColor: "rgba(37, 99, 235, 0.15)",
                }}
                whileHover={{
                  scale: 1.02,
                  y: -2,
                }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: "rgba(37, 99, 235, 0.15)" }}
                >
                  <Icon className="w-6 h-6" style={{ color: "#2563EB" }} />
                </div>
                
                <div>
                  <h3 className="text-[#1A2332] mb-1 group-hover:text-[#2563EB] transition-colors">
                    {freq.title}
                  </h3>
                  <p className="text-[#1A2332]/60">{freq.description}</p>
                </div>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          className="glass-subtle p-4 rounded-2xl border border-white/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p className="text-[#1A2332]/70 text-center" style={{ fontSize: "14px" }}>
            💡 You can change this anytime in your settings
          </p>
        </motion.div>
      </motion.div>
    </OnboardingLayout>
  );
}
