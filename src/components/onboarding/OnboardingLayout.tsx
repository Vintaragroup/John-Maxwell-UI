import { motion } from "motion/react";
import { ChevronLeft } from "lucide-react";
import { FlowingOrb } from "../voice/FlowingOrb";

interface OnboardingLayoutProps {
  children: React.ReactNode;
  step: number;
  totalSteps: number;
  onBack?: () => void;
  showBack?: boolean;
  johnQuestion?: string;
}

export function OnboardingLayout({ 
  children, 
  step, 
  totalSteps, 
  onBack,
  showBack = true,
  johnQuestion
}: OnboardingLayoutProps) {
  return (
    <div className="flex-1 relative overflow-hidden flex flex-col">
      {/* Subtle animated background - same as Welcome screen */}
      <motion.div 
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, #E0F2FE 0%, #DBEAFE 40%, #E0F2FE 70%, #FEF3C7 100%)",
        }}
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      
      {/* Subtle gold accent */}
      <div 
        className="absolute inset-0 opacity-8"
        style={{
          background: "radial-gradient(circle at 85% 85%, #F59E0B 0%, transparent 40%)",
        }}
      />

      {/* Header - relative z-index */}
      <div className="relative z-10 px-6 py-4 flex items-center justify-between flex-shrink-0">
        {showBack && step > 1 ? (
          <motion.button
            onClick={onBack}
            className="p-2 -ml-2 rounded-full hover:bg-white/30 backdrop-blur-sm transition-colors"
            whileTap={{ scale: 0.95 }}
          >
            <ChevronLeft className="w-6 h-6" style={{ color: "#1A2332" }} />
          </motion.button>
        ) : (
          <div className="w-10" />
        )}

        {/* Progress indicator */}
        <div className="flex gap-1.5">
          {Array.from({ length: totalSteps }).map((_, index) => (
            <div
              key={index}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: index + 1 === step ? "32px" : "8px",
                backgroundColor: index + 1 <= step ? "#2563EB" : "rgba(26, 35, 50, 0.15)",
              }}
            />
          ))}
        </div>

        <div className="w-10" />
      </div>

      {/* Scrollable content area */}
      <div className="relative z-10 flex-1 overflow-y-auto">
        {/* John's Presence - FlowingOrb at top */}
        {johnQuestion && (
          <div className="flex flex-col items-center pt-4 pb-6">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ 
                duration: 0.6,
                type: "spring",
                stiffness: 120,
              }}
            >
              <FlowingOrb 
                size={140}
                isActive={true}
                isListening={false}
              />
            </motion.div>
            
            {/* John's Question */}
            <motion.div
              className="mt-6 max-w-sm px-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <div className="glass-strong p-4 rounded-2xl">
                <p className="text-[#1A2332]/90 text-center leading-relaxed italic">
                  "{johnQuestion}"
                </p>
                <p className="text-[#2563EB] text-center mt-2" style={{ fontSize: "14px" }}>
                  — John C. Maxwell
                </p>
              </div>
            </motion.div>
          </div>
        )}

        {/* Content */}
        <div className="px-6 pb-6">
          {children}
        </div>
      </div>
    </div>
  );
}
