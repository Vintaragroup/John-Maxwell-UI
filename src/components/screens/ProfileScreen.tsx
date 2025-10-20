import { useState } from "react";
import { motion } from "motion/react";
import { 
  User, 
  Settings, 
  Bell, 
  Moon, 
  Sun,
  LogOut, 
  ChevronRight, 
  Award,
  Calendar,
  TrendingUp,
  MessageCircle,
  Mail,
  Lock,
  HelpCircle,
  Shield,
  Sparkles,
  BarChart3
} from "lucide-react";
import { FlowingOrb } from "../voice/FlowingOrb";

interface OnboardingData {
  experience?: string;
  goal?: string;
  context?: { industry: string; teamSize: string };
  challenge?: string;
  commitment?: string;
}

interface ProfileScreenProps {
  userName?: string;
  userEmail?: string;
  onboardingData?: OnboardingData;
}

type ProfileTab = "about" | "settings";

export function ProfileScreen({ 
  userName = "Sarah Thompson",
  userEmail = "sarah@example.com",
  onboardingData
}: ProfileScreenProps) {
  const [activeTab, setActiveTab] = useState<ProfileTab>("about");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const stats = [
    { label: "Sessions", value: "24", icon: MessageCircle },
    { label: "Day Streak", value: "6", icon: TrendingUp },
    { label: "Level", value: "3", icon: Award },
  ];

  const settingsSections = [
    {
      title: "Preferences",
      items: [
        {
          icon: isDarkMode ? Moon : Sun,
          label: "Dark Mode",
          type: "toggle" as const,
          value: isDarkMode,
          onChange: () => setIsDarkMode(!isDarkMode),
        },
        {
          icon: Bell,
          label: "Notifications",
          type: "toggle" as const,
          value: notificationsEnabled,
          onChange: () => setNotificationsEnabled(!notificationsEnabled),
        },
      ],
    },
    {
      title: "Account",
      items: [
        {
          icon: User,
          label: "Edit Profile",
          type: "link" as const,
        },
        {
          icon: Mail,
          label: "Email Settings",
          type: "link" as const,
        },
        {
          icon: Lock,
          label: "Privacy & Security",
          type: "link" as const,
        },
      ],
    },
    {
      title: "Support",
      items: [
        {
          icon: HelpCircle,
          label: "Help Center",
          type: "link" as const,
        },
        {
          icon: Shield,
          label: "Terms & Privacy",
          type: "link" as const,
        },
      ],
    },
  ];

  return (
    <div className="flex-1 flex flex-col relative overflow-hidden">
      {/* Animated gradient background */}
      <motion.div 
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, #E0F2FE 0%, #DBEAFE 40%, #E0F2FE 70%, #FEF3C7 100%)",
        }}
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      
      {/* Subtle gold accent */}
      <div 
        className="absolute inset-0 opacity-8"
        style={{
          background: "radial-gradient(circle at 90% 20%, #F59E0B 0%, transparent 40%)",
        }}
      />

      {/* Decorative glass blobs */}
      <motion.div 
        className="absolute top-[-100px] right-[-100px] w-80 h-80 rounded-full glass-blue"
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 45, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-6 relative z-10">
        {/* Header */}
        <div className="px-6 pt-8 pb-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            {/* Profile Avatar with Orb */}
            <motion.div 
              className="relative w-24 h-24 mx-auto mb-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1, type: "spring" }}
            >
              {/* Background glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#2563EB] to-[#60A5FA] blur-xl opacity-30" />
              
              {/* Avatar */}
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-[#2563EB] to-[#60A5FA] flex items-center justify-center">
                <span className="text-white" style={{ fontSize: "32px", fontWeight: "600" }}>
                  {userName.charAt(0)}
                </span>
              </div>

              {/* Premium badge */}
              <motion.div
                className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-gradient-to-br from-[#F59E0B] to-[#FCD34D] flex items-center justify-center"
                style={{
                  border: "3px solid white",
                  boxShadow: "0 4px 12px rgba(245, 158, 11, 0.3)",
                }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
              >
                <Sparkles className="w-4 h-4 text-white" />
              </motion.div>
            </motion.div>

            <h1 className="text-[#1A2332] mb-1">{userName}</h1>
            <p className="text-[#1A2332]/60 mb-4">{userEmail}</p>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    className="p-3 rounded-xl glass-strong"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.05 }}
                    style={{
                      boxShadow: "0 4px 16px rgba(37, 99, 235, 0.08)",
                    }}
                  >
                    <div className="w-8 h-8 mx-auto mb-2 rounded-lg bg-gradient-to-br from-[#2563EB]/20 to-[#60A5FA]/10 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#2563EB]" />
                    </div>
                    <p className="text-[#1A2332]" style={{ fontSize: "20px", fontWeight: "600" }}>
                      {stat.value}
                    </p>
                    <p className="text-[#1A2332]/50" style={{ fontSize: "12px" }}>
                      {stat.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 mb-6">
          <div className="flex gap-2 p-1 rounded-2xl glass-strong">
            {[
              { id: "about" as ProfileTab, label: "About", icon: User },
              { id: "settings" as ProfileTab, label: "Settings", icon: Settings },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="flex-1 px-4 py-3 rounded-xl flex items-center justify-center gap-2 relative"
                  whileTap={{ scale: 0.97 }}
                  style={{
                    background: isActive 
                      ? "linear-gradient(135deg, rgba(37, 99, 235, 0.1) 0%, rgba(96, 165, 250, 0.05) 100%)"
                      : "transparent",
                  }}
                >
                  <Icon 
                    className={isActive ? "text-[#2563EB]" : "text-[#1A2332]/50"} 
                    style={{ width: "18px", height: "18px" }}
                  />
                  <span 
                    className={isActive ? "text-[#2563EB]" : "text-[#1A2332]/60"}
                    style={{ fontSize: "14px", fontWeight: isActive ? "600" : "400" }}
                  >
                    {tab.label}
                  </span>
                  
                  {isActive && (
                    <motion.div
                      className="absolute bottom-0 left-1/2 w-12 h-1 rounded-full bg-[#2563EB]"
                      layoutId="activeTab"
                      style={{ transform: "translateX(-50%)" }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Tab Content - About */}
        {activeTab === "about" && (
          <div className="px-6 space-y-4">
            {/* Leadership Journey */}
            <motion.div
              className="p-5 rounded-2xl glass-strong"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                boxShadow: "0 8px 24px rgba(37, 99, 235, 0.1)",
              }}
            >
              <h3 className="text-[#1A2332] mb-4">Your Leadership Journey</h3>
              
              {onboardingData?.experience && (
                <div className="mb-4 pb-4 border-b border-[#2563EB]/10">
                  <p className="text-[#1A2332]/60 mb-1" style={{ fontSize: "13px" }}>Experience Level</p>
                  <p className="text-[#1A2332]">{onboardingData.experience}</p>
                </div>
              )}
              
              {onboardingData?.goal && (
                <div className="mb-4 pb-4 border-b border-[#2563EB]/10">
                  <p className="text-[#1A2332]/60 mb-1" style={{ fontSize: "13px" }}>Primary Goal</p>
                  <p className="text-[#1A2332]">{onboardingData.goal}</p>
                </div>
              )}
              
              {onboardingData?.context && (
                <div className="mb-4 pb-4 border-b border-[#2563EB]/10">
                  <p className="text-[#1A2332]/60 mb-1" style={{ fontSize: "13px" }}>Context</p>
                  <p className="text-[#1A2332]">
                    {onboardingData.context.industry} • Team of {onboardingData.context.teamSize}
                  </p>
                </div>
              )}
              
              {onboardingData?.challenge && (
                <div className="mb-4 pb-4 border-b border-[#2563EB]/10">
                  <p className="text-[#1A2332]/60 mb-1" style={{ fontSize: "13px" }}>Current Challenge</p>
                  <p className="text-[#1A2332]">{onboardingData.challenge}</p>
                </div>
              )}
              
              {onboardingData?.commitment && (
                <div>
                  <p className="text-[#1A2332]/60 mb-1" style={{ fontSize: "13px" }}>Commitment</p>
                  <p className="text-[#1A2332]">{onboardingData.commitment}</p>
                </div>
              )}
            </motion.div>

            {/* Achievements */}
            <motion.div
              className="p-5 rounded-2xl glass-gold"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              style={{
                boxShadow: "0 8px 24px rgba(245, 158, 11, 0.15)",
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-[#F59E0B]" />
                <h3 className="text-[#1A2332]">Achievements</h3>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F59E0B]/30 to-[#FCD34D]/20 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-[#F59E0B]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[#1A2332]">Level 3 Leader</p>
                    <p className="text-[#1A2332]/60" style={{ fontSize: "13px" }}>Production Leader</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F59E0B]/30 to-[#FCD34D]/20 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-5 h-5 text-[#F59E0B]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[#1A2332]">6 Day Streak</p>
                    <p className="text-[#1A2332]/60" style={{ fontSize: "13px" }}>Consistent growth</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Tab Content - Settings */}
        {activeTab === "settings" && (
          <>
            {/* Settings Sections */}
            {settingsSections.map((section, sectionIndex) => (
          <motion.div
            key={section.title}
            className="px-6 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + sectionIndex * 0.1 }}
          >
            <h3 className="text-[#1A2332] mb-3" style={{ fontSize: "15px" }}>
              {section.title}
            </h3>
            <div className="space-y-2">
              {section.items.map((item, itemIndex) => {
                const Icon = item.icon;
                return (
                  <motion.button
                    key={item.label}
                    className="w-full p-4 rounded-xl glass-strong text-left flex items-center justify-between group"
                    whileTap={{ scale: 0.98 }}
                    style={{
                      boxShadow: "0 4px 16px rgba(37, 99, 235, 0.06)",
                    }}
                    onClick={item.type === "toggle" ? item.onChange : undefined}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#2563EB]/15 to-[#60A5FA]/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#2563EB]" />
                      </div>
                      <span className="text-[#1A2332]">{item.label}</span>
                    </div>

                    {item.type === "toggle" ? (
                      <div
                        className="relative w-12 h-7 rounded-full transition-colors"
                        style={{
                          backgroundColor: item.value ? "#2563EB" : "rgba(26, 35, 50, 0.2)",
                        }}
                      >
                        <motion.div
                          className="absolute top-1 w-5 h-5 rounded-full bg-white"
                          animate={{
                            left: item.value ? "26px" : "4px",
                          }}
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                          style={{
                            boxShadow: "0 2px 4px rgba(0, 0, 0, 0.2)",
                          }}
                        />
                      </div>
                    ) : (
                      <ChevronRight className="w-5 h-5 text-[#2563EB] opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
            ))}

            {/* Logout Button */}
            <motion.div
              className="px-6 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <motion.button
                className="w-full p-4 rounded-xl glass-strong text-left flex items-center justify-center gap-3"
                whileTap={{ scale: 0.98 }}
                style={{
                  boxShadow: "0 4px 16px rgba(212, 24, 61, 0.1)",
                  border: "1px solid rgba(212, 24, 61, 0.2)",
                }}
              >
                <LogOut className="w-5 h-5 text-[#D4183D]" />
                <span className="text-[#D4183D]">Log Out</span>
              </motion.button>
            </motion.div>

            {/* App Version */}
            <div className="px-6 text-center pb-4">
              <p className="text-[#1A2332]/40" style={{ fontSize: "12px" }}>
                Maxwell Leadership Coach v1.0.0
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
