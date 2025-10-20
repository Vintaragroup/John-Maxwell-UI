import { motion } from "motion/react";
import { OnboardingLayout } from "./OnboardingLayout";
import { useState } from "react";

interface Step3ContextProps {
  onNext: (context: { industry: string; teamSize: string }) => void;
  onBack: () => void;
}

const industries = [
  "Technology",
  "Healthcare",
  "Education",
  "Finance",
  "Manufacturing",
  "Retail",
  "Nonprofit",
  "Other",
];

const teamSizes = [
  { id: "individual", label: "Individual Contributor" },
  { id: "small", label: "Small Team (2-10)" },
  { id: "medium", label: "Medium Team (11-50)" },
  { id: "large", label: "Large Team (50+)" },
];

export function Step3Context({ onNext, onBack }: Step3ContextProps) {
  const [industry, setIndustry] = useState("");
  const [teamSize, setTeamSize] = useState("");

  const handleContinue = () => {
    if (industry && teamSize) {
      onNext({ industry, teamSize });
    }
  };

  return (
    <OnboardingLayout 
      step={3} 
      totalSteps={5} 
      onBack={onBack}
      johnQuestion="Great! Now help me understand your world better. What industry are you in, and how large is your team?"
    >
      <motion.div
        className="max-w-md mx-auto pt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.5 }}
      >

        {/* Industry */}
        <div className="mb-6">
          <label className="text-[#1A2332] mb-3 block">Your Industry</label>
          <div className="grid grid-cols-2 gap-2">
            {industries.map((ind, index) => (
              <motion.button
                key={ind}
                onClick={() => setIndustry(ind)}
                className="p-3 rounded-xl border-2 transition-all glass-subtle"
                style={{
                  borderColor: industry === ind ? "#2563EB" : "rgba(37, 99, 235, 0.15)",
                  backgroundColor: industry === ind ? "rgba(37, 99, 235, 0.1)" : "rgba(255, 255, 255, 0.5)",
                }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.05 }}
              >
                <span
                  className="transition-colors"
                  style={{
                    color: industry === ind ? "#2563EB" : "#1A2332",
                  }}
                >
                  {ind}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Team Size */}
        <div className="mb-8">
          <label className="text-[#1A2332] mb-3 block">Your Team Size</label>
          <div className="space-y-2">
            {teamSizes.map((size, index) => (
              <motion.button
                key={size.id}
                onClick={() => setTeamSize(size.id)}
                className="w-full p-4 rounded-xl border-2 transition-all text-left glass hover:border-[#2563EB]"
                style={{
                  borderColor: teamSize === size.id ? "#2563EB" : "rgba(37, 99, 235, 0.15)",
                  backgroundColor: teamSize === size.id ? "rgba(37, 99, 235, 0.1)" : "rgba(255, 255, 255, 0.7)",
                }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
              >
                <span
                  style={{
                    color: teamSize === size.id ? "#2563EB" : "#1A2332",
                  }}
                >
                  {size.label}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Continue Button */}
        <motion.button
          onClick={handleContinue}
          disabled={!industry || !teamSize}
          className="w-full p-4 rounded-full transition-all"
          style={{
            backgroundColor: industry && teamSize ? "#2563EB" : "rgba(26, 35, 50, 0.1)",
            color: industry && teamSize ? "white" : "rgba(26, 35, 50, 0.4)",
          }}
          whileHover={industry && teamSize ? { scale: 1.02 } : {}}
          whileTap={industry && teamSize ? { scale: 0.98 } : {}}
        >
          Continue
        </motion.button>
      </motion.div>
    </OnboardingLayout>
  );
}
