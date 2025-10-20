import { motion } from "motion/react";
import { OnboardingLayout } from "./OnboardingLayout";
import { MessageSquare, Users, TrendingUp, Lightbulb } from "lucide-react";

interface Step2GoalProps {
  onNext: (goal: string) => void;
  onBack: () => void;
}

const goals = [
  {
    id: "communication",
    title: "Communication & Influence",
    icon: MessageSquare,
  },
  {
    id: "team",
    title: "Team Development",
    icon: Users,
  },
  {
    id: "personal",
    title: "Personal Growth & Habits",
    icon: TrendingUp,
  },
  {
    id: "vision",
    title: "Vision & Strategy",
    icon: Lightbulb,
  },
];

export function Step2Goal({ onNext, onBack }: Step2GoalProps) {
  return (
    <OnboardingLayout 
      step={2} 
      totalSteps={5} 
      onBack={onBack}
      johnQuestion="Excellent! Now, which area of leadership do you most want to grow in? Where do you feel the greatest opportunity for development?"
    >
      <motion.div
        className="max-w-md mx-auto pt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.5 }}
      >
        <div className="space-y-3">
          {goals.map((goal, index) => {
            const Icon = goal.icon;
            
            return (
              <motion.button
                key={goal.id}
                onClick={() => onNext(goal.id)}
                className="w-full text-left p-5 rounded-2xl glass border-2 transition-all flex items-center gap-4 hover:border-[#2563EB] group"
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
                
                <h3 className="text-[#1A2332] group-hover:text-[#2563EB] transition-colors">{goal.title}</h3>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </OnboardingLayout>
  );
}
