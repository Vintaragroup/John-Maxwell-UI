import { motion } from "motion/react";
import { OnboardingLayout } from "./OnboardingLayout";

interface Step4ChallengeProps {
  onNext: (challenge: string) => void;
  onBack: () => void;
}

const challenges = [
  {
    id: "inspiring",
    title: "Inspiring my team",
    description: "Motivating others to perform at their best",
  },
  {
    id: "time",
    title: "Balancing time and vision",
    description: "Managing priorities and strategic thinking",
  },
  {
    id: "conflict",
    title: "Handling conflict",
    description: "Navigating difficult conversations",
  },
  {
    id: "communication",
    title: "Communicating clearly",
    description: "Getting my message across effectively",
  },
];

export function Step4Challenge({ onNext, onBack }: Step4ChallengeProps) {
  return (
    <OnboardingLayout 
      step={4} 
      totalSteps={5} 
      onBack={onBack}
      johnQuestion="Every leader faces challenges—that's how we grow. What's the greatest leadership challenge you're facing right now?"
    >
      <motion.div
        className="max-w-md mx-auto pt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.5 }}
      >
        <div className="space-y-3">
          {challenges.map((challenge, index) => (
            <motion.button
              key={challenge.id}
              onClick={() => onNext(challenge.id)}
              className="w-full text-left p-5 rounded-2xl glass border-2 transition-all hover:border-[#2563EB] group"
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
              <h3 className="text-[#1A2332] mb-1 group-hover:text-[#2563EB] transition-colors">
                {challenge.title}
              </h3>
              <p className="text-[#1A2332]/60">{challenge.description}</p>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </OnboardingLayout>
  );
}
