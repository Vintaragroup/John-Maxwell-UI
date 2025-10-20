import { motion } from "motion/react";
import { OnboardingLayout } from "./OnboardingLayout";

interface Step1ExperienceProps {
  onNext: (level: string) => void;
  onBack?: () => void;
}

const levels = [
  {
    id: "emerging",
    title: "Emerging Leader",
    description: "Just starting my leadership journey",
  },
  {
    id: "experienced",
    title: "Experienced Leader",
    description: "Managing a small team",
  },
  {
    id: "senior",
    title: "Senior/Executive Leader",
    description: "Guiding and developing other leaders",
  },
];

export function Step1Experience({ onNext, onBack }: Step1ExperienceProps) {
  return (
    <OnboardingLayout 
      step={1} 
      totalSteps={5} 
      onBack={onBack} 
      showBack={false}
      johnQuestion="Welcome! I'm John Maxwell. Tell me, where are you on your leadership journey right now?"
    >
      <motion.div
        className="max-w-md mx-auto pt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.5 }}
      >
        <div className="space-y-3">
          {levels.map((level, index) => (
            <motion.button
              key={level.id}
              onClick={() => onNext(level.id)}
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
                {level.title}
              </h3>
              <p className="text-[#1A2332]/60">{level.description}</p>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </OnboardingLayout>
  );
}
