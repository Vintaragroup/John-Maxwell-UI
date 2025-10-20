import { motion } from "motion/react";
import { Home, ListTodo, TrendingUp, User } from "lucide-react";
import { FlowingOrb } from "./voice/FlowingOrb";

export type TabType = "dashboard" | "tasks" | "progress" | "profile";

interface BottomTabBarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  onTalkWithJohn?: () => void;
}

const regularTabs = [
  { id: "dashboard" as TabType, label: "Home", icon: Home },
  { id: "tasks" as TabType, label: "Tasks", icon: ListTodo },
  { id: "progress" as TabType, label: "Progress", icon: TrendingUp },
  { id: "profile" as TabType, label: "Profile", icon: User },
];

interface TabButtonProps {
  isActive: boolean;
  onClick: () => void;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}

function TabButton({ isActive, onClick, icon: Icon, label }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-1 relative z-10"
      style={{
        WebkitTapHighlightColor: "transparent",
      }}
    >
      <motion.div
        animate={{
          y: isActive ? -2 : 0,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        <Icon
          className={
            isActive
              ? "text-[#2563EB]"
              : "text-[#1A2332]/50"
          }
          style={{ width: "24px", height: "24px", strokeWidth: 2 }}
        />
      </motion.div>
      <span
        className={
          isActive
            ? "text-[#2563EB] text-[10px]"
            : "text-[#1A2332]/50 text-[10px]"
        }
        style={{ fontWeight: isActive ? "600" : "500" }}
      >
        {label}
      </span>
      {isActive && (
        <motion.div
          layoutId="activeIndicator"
          className="absolute -bottom-1 w-1 h-1 rounded-full bg-[#2563EB]"
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />
      )}
    </button>
  );
}

export function BottomTabBar({ activeTab, onTabChange, onTalkWithJohn }: BottomTabBarProps) {
  return (
    <div className="relative h-[100px] w-full">
      {/* SOLID WHITE BACKGROUND - 100% Opaque */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-[80px] rounded-t-[28px] z-0"
        style={{
          backgroundColor: "#ffffff",
          boxShadow: "0 -4px 24px rgba(0, 0, 0, 0.08), 0 -2px 8px rgba(0, 0, 0, 0.04)",
        }}
      >
        {/* Top accent line */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[2px] rounded-full"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(37, 99, 235, 0.15), transparent)"
          }}
        />

        {/* Center cutout for orb */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[90px] h-[35px]"
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "0 0 45px 45px",
            boxShadow: "inset 0 -3px 6px rgba(0, 0, 0, 0.06)",
          }}
        />
        
        {/* Tab buttons - with z-10 to be above background */}
        <div className="absolute bottom-0 left-0 right-0 h-full flex items-end justify-between px-6 pb-5 z-10">
          {/* Left side: Home + Tasks */}
          <div className="flex items-center gap-8">
            {regularTabs.slice(0, 2).map((tab) => (
              <TabButton
                key={tab.id}
                isActive={activeTab === tab.id}
                onClick={() => onTabChange(tab.id)}
                icon={tab.icon}
                label={tab.label}
              />
            ))}
          </div>

          {/* Center space for orb */}
          <div className="w-[68px]" />

          {/* Right side: Progress + Profile */}
          <div className="flex items-center gap-8">
            {regularTabs.slice(2, 4).map((tab) => (
              <TabButton
                key={tab.id}
                isActive={activeTab === tab.id}
                onClick={() => onTabChange(tab.id)}
                icon={tab.icon}
                label={tab.label}
              />
            ))}
          </div>
        </div>

        {/* Home indicator (iPhone-style) */}
        <div 
          className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[134px] h-[5px] rounded-full z-0"
          style={{ backgroundColor: "rgba(26, 35, 50, 0.2)" }}
        />
      </div>

      {/* Elevated Center Orb - John's Essence - with z-20 to be above everything */}
      <button
        onClick={onTalkWithJohn}
        className="absolute bottom-[55px] left-1/2 -translate-x-1/2 z-20"
        style={{
          WebkitTapHighlightColor: "transparent",
        }}
      >
        {/* Outer glow ring */}
        <div 
          className="absolute inset-0 rounded-full pointer-events-none" 
          style={{
            background: "radial-gradient(circle, rgba(37, 99, 235, 0.5) 0%, rgba(37, 99, 235, 0.15) 50%, transparent 70%)",
            filter: "blur(14px)",
            transform: "scale(1.5)",
          }} 
        />
        
        {/* Glassmorphic ring */}
        <div 
          className="relative w-[68px] h-[68px] rounded-full flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.7) 100%)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            border: "1.5px solid rgba(255, 255, 255, 0.8)",
            boxShadow: `
              0 12px 32px rgba(37, 99, 235, 0.3),
              0 4px 12px rgba(37, 99, 235, 0.2),
              0 0 0 1px rgba(255, 255, 255, 0.5) inset,
              0 2px 4px rgba(255, 255, 255, 0.8) inset
            `
          }}
        >
          {/* Inner orb */}
          <div className="w-[52px] h-[52px] rounded-full overflow-hidden relative">
            <FlowingOrb 
              width={52} 
              height={52} 
              animate={true}
            />
          </div>
        </div>

        {/* Label */}
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap pointer-events-none">
          <span className="text-[10px] text-[#1A2332]/70" style={{ fontWeight: "600" }}>
            Talk with John
          </span>
        </div>
      </button>
    </div>
  );
}
