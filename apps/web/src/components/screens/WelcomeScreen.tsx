import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { FlowingOrb } from "../voice/FlowingOrb";

interface WelcomeScreenProps {
  onCreateAccount: () => void;
  onLogin: () => void;
}

// Floating particles component with glassmorphism
const FloatingParticle = ({ delay, duration, x, y }: { delay: number; duration: number; x: string; y: string }) => (
  <motion.div
    className="absolute rounded-full glass-subtle"
    style={{ 
      left: x, 
      top: y,
      width: "60px",
      height: "60px",
    }}
    animate={{
      y: [0, -40, 0],
      x: [0, 20, 0],
      scale: [1, 1.2, 1],
      opacity: [0.3, 0.6, 0.3],
    }}
    transition={{
      duration,
      repeat: Infinity,
      delay,
      ease: "easeInOut",
    }}
  />
);

// John's essence - the FlowingOrb representing his ever-present guidance

export function WelcomeScreen({ onCreateAccount, onLogin }: WelcomeScreenProps) {
  return (
    <div className="flex-1 flex flex-col relative overflow-hidden">
      {/* Animated gradient background - primarily blue with subtle gold accent */}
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
      
      {/* Subtle gold accent in corner */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          background: "radial-gradient(circle at 85% 85%, #F59E0B 0%, transparent 40%)",
        }}
      />
      
      {/* Floating glass particles */}
      <FloatingParticle delay={0} duration={12} x="5%" y="10%" />
      <FloatingParticle delay={2} duration={14} x="85%" y="15%" />
      <FloatingParticle delay={4} duration={10} x="10%" y="65%" />
      <FloatingParticle delay={1} duration={13} x="80%" y="70%" />
      <FloatingParticle delay={3} duration={11} x="50%" y="5%" />

      {/* Main glass card container */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-between px-8 py-16">
        {/* Top section with animated orb */}
        <motion.div
          className="flex-1 flex flex-col items-center justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* John's Essence - FlowingOrb */}
          <motion.div
            className="mb-12"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ 
              duration: 1, 
              delay: 0.2,
              type: "spring",
              stiffness: 100,
            }}
          >
            <FlowingOrb 
              size={260}
              isActive={true}
              isListening={false}
            />
          </motion.div>

          {/* App Name with glass background */}
          <motion.div 
            className="glass-strong px-8 py-4 rounded-3xl mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <h1
              className="text-[#1A2332] text-center"
              style={{ 
                fontSize: "32px",
                fontWeight: "600",
                letterSpacing: "-0.5px",
              }}
            >
              Maxwell Leadership
            </h1>
          </motion.div>

          {/* Tagline with glass background */}
          <motion.div
            className="glass-subtle px-6 py-3 rounded-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <p
              className="text-[#1A2332]/80 text-center max-w-xs leading-relaxed"
              style={{ fontSize: "15px" }}
            >
              Grow your leadership with AI-powered coaching from John C. Maxwell
            </p>
          </motion.div>
        </motion.div>

        {/* CTA Buttons with glass effects */}
        <motion.div
          className="w-full space-y-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          {/* Create Account - Primary with glass reflection */}
          <motion.button
            onClick={onCreateAccount}
            className="w-full p-5 rounded-2xl relative overflow-hidden group"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            style={{
              background: "linear-gradient(135deg, #2563EB 0%, #60A5FA 100%)",
              boxShadow: "0 10px 40px rgba(37, 99, 235, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
            }}
          >
            {/* Glass reflection overlay */}
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                background: "linear-gradient(135deg, rgba(255, 255, 255, 0.4) 0%, transparent 50%)",
                backdropFilter: "blur(10px)",
              }}
            />
            
            {/* Shimmer effect on hover */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.6 }}
            />
            
            <div className="relative z-10 flex items-center justify-between">
              <span className="text-white">Get Started</span>
              <motion.div
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight className="w-5 h-5 text-white" />
              </motion.div>
            </div>
          </motion.button>

          {/* Login - Secondary with glassmorphism */}
          <motion.button
            onClick={onLogin}
            className="w-full p-5 rounded-2xl glass flex items-center justify-center gap-3 group relative overflow-hidden"
            whileHover={{ 
              scale: 1.02,
              y: -2,
            }}
            whileTap={{ scale: 0.98 }}
            style={{
              boxShadow: "0 8px 32px rgba(37, 99, 235, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.5)",
            }}
          >
            {/* Hover glow effect */}
            <motion.div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"
              style={{
                background: "radial-gradient(circle at center, rgba(37, 99, 235, 0.1) 0%, transparent 70%)",
              }}
            />
            
            <span className="text-[#2563EB] relative z-10">I have an account</span>
          </motion.button>

          {/* Terms & Privacy with glass background */}
          <motion.div
            className="glass-subtle px-4 py-3 rounded-xl mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <p
              className="text-[#1A2332]/50 text-center"
              style={{ fontSize: "13px", lineHeight: "1.6" }}
            >
              By continuing, you agree to our{" "}
              <button className="text-[#2563EB] underline underline-offset-2">Terms</button>
              {" "}and{" "}
              <button className="text-[#2563EB] underline underline-offset-2">Privacy Policy</button>
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Large decorative glass elements in corners */}
      <motion.div 
        className="absolute top-[-100px] right-[-100px] w-96 h-96 rounded-full glass-blue"
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 90, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <motion.div 
        className="absolute bottom-[-100px] left-[-100px] w-96 h-96 rounded-full glass-blue"
        style={{ opacity: 0.6 }}
        animate={{
          scale: [1, 1.15, 1],
          rotate: [0, -90, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      
      {/* Small gold accent - bottom right only */}
      <motion.div 
        className="absolute bottom-[10%] right-[-40px] w-48 h-48 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(245, 158, 11, 0.12) 0%, transparent 70%)",
          backdropFilter: "blur(16px)",
        }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
