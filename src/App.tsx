import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BottomTabBar, type TabType } from "./components/BottomTabBar";
import { WelcomeScreen } from "./components/screens/WelcomeScreen";
import { Step1Experience } from "./components/onboarding/Step1Experience";
import { Step2Goal } from "./components/onboarding/Step2Goal";
import { Step3Context } from "./components/onboarding/Step3Context";
import { Step4Challenge } from "./components/onboarding/Step4Challenge";
import { Step5Commitment } from "./components/onboarding/Step5Commitment";
import { Dashboard } from "./components/screens/Dashboard";
import { TasksScreen } from "./components/screens/TasksScreen";
import { MicroTaskScreen } from "./components/screens/MicroTaskScreen";
import { ProgressScreen } from "./components/screens/ProgressScreen";
import { ProfileScreen } from "./components/screens/ProfileScreen";
import { VoiceChatScreen } from "./components/screens/VoiceChatScreen";

type AppState = "welcome" | "onboarding" | "main" | "voice-chat";
type OnboardingStep = 1 | 2 | 3 | 4 | 5 | "complete";

interface OnboardingData {
  experience?: string;
  goal?: string;
  context?: { industry: string; teamSize: string };
  challenge?: string;
  commitment?: string;
}

interface ConversationData {
  id: number;
  date: Date;
  messages: any[];
  duration: string;
  keyTopic: string;
}

export default function App() {
  const [appState, setAppState] = useState<AppState>("welcome");
  const [onboardingStep, setOnboardingStep] = useState<OnboardingStep>(1);
  const [onboardingData, setOnboardingData] = useState<OnboardingData>({});
  const [activeTab, setActiveTab] = useState<TabType>("dashboard");
  const [conversations, setConversations] = useState<ConversationData[]>([]);
  const [latestConversation, setLatestConversation] = useState<ConversationData | null>(null);
  const [showMicroTask, setShowMicroTask] = useState(false);

  // Welcome screen handlers
  const handleCreateAccount = () => {
    // For now, go directly to onboarding
    // In production, this would show a sign-up form
    setAppState("onboarding");
    setOnboardingStep(1);
  };

  const handleLogin = () => {
    // For now, skip onboarding and go to main app with mock data
    // In production, this would show a login form and authenticate
    setAppState("main");
    setActiveTab("dashboard");
  };

  // Onboarding handlers
  const handleStep1 = (level: string) => {
    setOnboardingData({ ...onboardingData, experience: level });
    setOnboardingStep(2);
  };

  const handleStep2 = (goal: string) => {
    setOnboardingData({ ...onboardingData, goal });
    setOnboardingStep(3);
  };

  const handleStep3 = (context: { industry: string; teamSize: string }) => {
    setOnboardingData({ ...onboardingData, context });
    setOnboardingStep(4);
  };

  const handleStep4 = (challenge: string) => {
    setOnboardingData({ ...onboardingData, challenge });
    setOnboardingStep(5);
  };

  const handleStep5 = (commitment: string) => {
    setOnboardingData({ ...onboardingData, commitment });
    
    // Go directly to first coaching session
    setOnboardingStep("complete");
    setTimeout(() => {
      setAppState("voice-chat");
    }, 1500);
  };

  const handleBackStep = () => {
    if (typeof onboardingStep === "number" && onboardingStep > 1) {
      setOnboardingStep((onboardingStep - 1) as OnboardingStep);
    }
  };

  const handleStartCoaching = () => {
    setAppState("voice-chat");
  };

  const handleEndCoaching = (conversationData: ConversationData) => {
    // Save conversation
    setConversations(prev => [conversationData, ...prev]);
    setLatestConversation(conversationData);
    
    // Go to dashboard
    setAppState("main");
    setActiveTab("dashboard");
  };

  const handleEndOnboardingCoaching = (conversationData: ConversationData) => {
    // After first onboarding conversation, save and go to dashboard
    setConversations([conversationData]);
    setLatestConversation(conversationData);
    setAppState("main");
    setActiveTab("dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      {/* Mobile Frame */}
      <div className="w-full max-w-md h-[90vh] bg-white rounded-[32px] shadow-2xl flex flex-col relative overflow-hidden">
        <AnimatePresence mode="wait">
          {/* Welcome Screen */}
          {appState === "welcome" && (
            <motion.div
              key="welcome"
              className="flex-1 flex flex-col"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <WelcomeScreen 
                onCreateAccount={handleCreateAccount}
                onLogin={handleLogin}
              />
            </motion.div>
          )}

          {/* Onboarding Flow */}
          {appState === "onboarding" && (
            <motion.div
              key="onboarding"
              className="flex-1 flex flex-col"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {onboardingStep === 1 && (
                <Step1Experience onNext={handleStep1} />
              )}
              {onboardingStep === 2 && (
                <Step2Goal onNext={handleStep2} onBack={handleBackStep} />
              )}
              {onboardingStep === 3 && (
                <Step3Context onNext={handleStep3} onBack={handleBackStep} />
              )}
              {onboardingStep === 4 && (
                <Step4Challenge onNext={handleStep4} onBack={handleBackStep} />
              )}
              {onboardingStep === 5 && (
                <Step5Commitment onComplete={handleStep5} onBack={handleBackStep} />
              )}
              {onboardingStep === "complete" && (
                <motion.div
                  className="flex-1 flex items-center justify-center bg-white"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div className="text-center px-8">
                    <motion.div
                      className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#2563EB] flex items-center justify-center"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </motion.div>
                    <h2 className="text-[#1A2332] mb-2">Let's have your first conversation</h2>
                    <p className="text-[#1A2332]/60">John is ready to meet you</p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Main App */}
          {appState === "main" && (
            <motion.div
              key="main"
              className="flex-1 flex flex-col min-h-0 relative"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Screen Content - with padding for floating nav */}
              <AnimatePresence mode="wait">
                {activeTab === "dashboard" && !showMicroTask && (
                  <motion.div
                    key="dashboard"
                    className="flex-1 overflow-y-auto"
                    style={{ paddingBottom: "90px" }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Dashboard
                      userName="Sarah"
                      onStartCoaching={handleStartCoaching}
                      onViewTasks={() => setActiveTab("tasks")}
                      onViewMicroTask={() => setShowMicroTask(true)}
                      latestConversation={latestConversation}
                      allConversations={conversations}
                      onboardingData={onboardingData}
                    />
                  </motion.div>
                )}

                {activeTab === "dashboard" && showMicroTask && (
                  <motion.div
                    key="micro-task"
                    className="flex-1 overflow-y-auto"
                    style={{ paddingBottom: "90px" }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.2 }}
                  >
                    <MicroTaskScreen 
                      onBack={() => setShowMicroTask(false)}
                      onComplete={() => {
                        // Handle task completion
                        setShowMicroTask(false);
                      }}
                    />
                  </motion.div>
                )}

                {activeTab === "tasks" && (
                  <motion.div
                    key="tasks"
                    className="flex-1 overflow-y-auto"
                    style={{ paddingBottom: "90px" }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.2 }}
                  >
                    <TasksScreen onViewTask={() => {}} />
                  </motion.div>
                )}

                {activeTab === "progress" && (
                  <motion.div
                    key="progress"
                    className="flex-1 overflow-y-auto"
                    style={{ paddingBottom: "90px" }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ProgressScreen userName="Sarah" />
                  </motion.div>
                )}

                {activeTab === "profile" && (
                  <motion.div
                    key="profile"
                    className="flex-1 overflow-y-auto"
                    style={{ paddingBottom: "90px" }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ProfileScreen 
                      userName="Sarah"
                      onboardingData={onboardingData}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bottom Tab Bar - Absolutely positioned to float */}
              <div className="absolute bottom-0 left-0 right-0 z-50">
                <BottomTabBar 
                  activeTab={activeTab} 
                  onTabChange={setActiveTab}
                  onTalkWithJohn={handleStartCoaching}
                />
              </div>
            </motion.div>
          )}

          {/* Voice Chat Screen */}
          {appState === "voice-chat" && (
            <motion.div
              key="voice-chat"
              className="flex-1 flex flex-col"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <VoiceChatScreen 
                onEnd={onboardingStep === "complete" ? handleEndOnboardingCoaching : handleEndCoaching}
                isOnboarding={onboardingStep === "complete"}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
