import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, TrendingUp, Award, Flame, MessageCircle, ChevronRight, Clock, X, Sparkles, Target, CheckCircle2, BarChart3, Brain, Calendar } from "lucide-react";
import { FlowingOrb } from "../voice/FlowingOrb";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { listEvents } from "../../lib/api";
import { useSessionStore } from "../../store/session";
import type { SessionEventRec } from "../../store/session";

interface ConversationData {
  id: number;
  date: Date;
  messages: any[];
  duration: string;
  keyTopic: string;
}

interface OnboardingData {
  experience?: string;
  goal?: string;
  context?: { industry: string; teamSize: string };
  challenge?: string;
  commitment?: string;
}

interface DashboardProps {
  userName?: string;
  onStartCoaching?: () => void;
  onViewTasks?: () => void;
  onViewMicroTask?: () => void;
  latestConversation?: ConversationData | null;
  allConversations?: ConversationData[];
  onboardingData?: OnboardingData;
}

// Floating particles component
const FloatingParticle = ({ delay, duration, x, y }: { delay: number; duration: number; x: string; y: string }) => (
  <motion.div
    className="absolute rounded-full glass-subtle"
    style={{ 
      left: x, 
      top: y,
      width: "40px",
      height: "40px",
    }}
    animate={{
      y: [0, -30, 0],
      x: [0, 15, 0],
      scale: [1, 1.15, 1],
      opacity: [0.2, 0.4, 0.2],
    }}
    transition={{
      duration,
      repeat: Infinity,
      delay,
      ease: "easeInOut",
    }}
  />
);

export function Dashboard({ 
  userName = "Leader", 
  onStartCoaching,
  onViewTasks,
  onViewMicroTask,
  latestConversation,
  allConversations = [],
  onboardingData
}: DashboardProps) {
  const sessionId = useSessionStore(s => s.sessionId);
  const [events, setEvents] = useState<SessionEventRec[]>([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!sessionId) return;
      try {
        const r = await listEvents(sessionId);
        if (!cancelled && Array.isArray(r?.events)) setEvents(r.events as SessionEventRec[]);
      } catch {}
    })();
    return () => { cancelled = true; };
  }, [sessionId]);

  const derivedConversation = useMemo(() => {
    if (!events.length) return null;
    const firstAt = events[0]?.createdAt ?? Date.now();
    const lastAt = events[events.length - 1]?.createdAt ?? firstAt;
    const mins = Math.max(1, Math.round((lastAt - firstAt) / 60000));
    const firstUser = events.find(e => e.type === 'message' && e.payload?.role === 'user');
    const tokens = events
      .filter(e => e.type === 'message' && (e.payload?.evt === 'token' || typeof e.payload?.token === 'string'))
      .map(e => {
        const p = e.payload || {};
        return (p?.payload?.token ?? p?.token ?? p?.payload?.content ?? '') as string;
      })
      .filter(Boolean)
      .join('');
    const assistantText = tokens ? tokens.slice(0, 600) : '(assistant response)';
    const messages = [
      firstUser ? { type: 'user', text: String(firstUser.payload?.text || 'Hello, coach') } : { type: 'user', text: 'Hello, coach' },
      { type: 'coach', text: assistantText },
    ];
    return {
      id: 1,
      date: new Date(firstAt),
      messages,
      duration: `${mins} min`,
      keyTopic: 'Voice Coaching',
    } as ConversationData;
  }, [events]);

  const conversations = allConversations.length ? allConversations : (derivedConversation ? [derivedConversation] : []);
  const latest = latestConversation ?? (conversations[0] ?? null);
  const [showConversationReview, setShowConversationReview] = useState(false);
  const currentStreak = 6;
  const todaysFocus = "Influence";
  
  // Mock weekly activity data - in production, this would come from real data
  const weeklyData = [
    { day: "Mon", sessions: 1, minutes: 12 },
    { day: "Tue", sessions: 0, minutes: 0 },
    { day: "Wed", sessions: 2, minutes: 25 },
    { day: "Thu", sessions: 1, minutes: 15 },
    { day: "Fri", sessions: 0, minutes: 0 },
    { day: "Sat", sessions: 1, minutes: 8 },
    { day: "Sun", sessions: 1, minutes: 18 },
  ];
  
  // Calculate goal progress - mock data based on conversations
  const goalProgress = Math.min(95, (conversations.length / 10) * 100);
  
  // Generate personalized insight based on conversation topics
  const generateInsight = () => {
  if (conversations.length === 0) return null;
    
  const topics = conversations.map(c => c.keyTopic.toLowerCase());
    const topicCount: { [key: string]: number } = {};
    
    topics.forEach(topic => {
      topicCount[topic] = (topicCount[topic] || 0) + 1;
    });
    
    const mostDiscussed = Object.entries(topicCount)
      .sort((a, b) => b[1] - a[1])[0];
    
    if (mostDiscussed && mostDiscussed[1] >= 2) {
      return {
        topic: mostDiscussed[0],
        count: mostDiscussed[1],
        suggestion: `You've explored "${mostDiscussed[0]}" in ${mostDiscussed[1]} sessions. Ready to dive deeper or apply what you've learned?`
      };
    }
    
    return {
      topic: "leadership growth",
      count: conversations.length,
      suggestion: `You've completed ${conversations.length} coaching sessions. Your consistent engagement is building lasting leadership habits.`
    };
  };
  
  const insight = generateInsight();

  const formatDate = (date: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return "Today";
    if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  if (showConversationReview && latest) {
    return (
      <div className="flex-1 overflow-y-auto relative">
        {/* Background */}
        <motion.div 
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #E0F2FE 0%, #DBEAFE 40%, #E0F2FE 70%, #FEF3C7 100%)",
          }}
        />
        
        <div className="relative z-10 pb-6">
          {/* Header */}
          <div className="px-6 pt-6 pb-4 flex items-center justify-between">
            <h2 className="text-[#1A2332]">Conversation Review</h2>
            <motion.button
              onClick={() => setShowConversationReview(false)}
              className="w-8 h-8 rounded-full glass-strong flex items-center justify-center"
              whileTap={{ scale: 0.95 }}
            >
              <X className="w-5 h-5 text-[#2563EB]" />
            </motion.button>
          </div>

          {/* Conversation Details */}
          <div className="px-6">
            <div className="mb-4 p-4 rounded-2xl glass-blue">
              <div className="flex items-center gap-2 text-[#1A2332]/60 mb-2">
                <Clock className="w-4 h-4" />
                <span>{formatDate(latest.date)}</span>
                <span>•</span>
                <span>{latest.duration}</span>
              </div>
              <h3 className="text-[#1A2332] mb-1">{latest.keyTopic}</h3>
            </div>

            {/* Messages */}
            <div className="space-y-4">
              {latest.messages.map((message, index) => (
                <motion.div
                  key={index}
                  className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div
                    className={`max-w-[80%] p-4 rounded-2xl ${
                      message.type === "user"
                        ? "glass-blue"
                        : "glass-strong"
                    }`}
                  >
                    {message.type === "coach" && (
                      <div className="flex items-center gap-2 mb-2">
                        <div
                          className="w-6 h-6 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: "rgba(37, 99, 235, 0.2)" }}
                        >
                          <span className="text-[#2563EB]" style={{ fontSize: "11px" }}>
                            JM
                          </span>
                        </div>
                        <span className="text-[#1A2332]/60" style={{ fontSize: "13px" }}>
                          John
                        </span>
                      </div>
                    )}
                    <p className="text-[#1A2332]/90">{message.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto pb-6 relative">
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
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      
      {/* Subtle gold accent in corner */}
      <div 
        className="absolute inset-0 opacity-8"
        style={{
          background: "radial-gradient(circle at 90% 80%, #F59E0B 0%, transparent 40%)",
        }}
      />

      {/* Floating glass particles */}
      <FloatingParticle delay={0} duration={15} x="5%" y="5%" />
      <FloatingParticle delay={2} duration={18} x="88%" y="10%" />
      <FloatingParticle delay={4} duration={16} x="8%" y="50%" />
      <FloatingParticle delay={1} duration={17} x="85%" y="60%" />

      {/* Decorative glass corners - primarily blue */}
      <motion.div 
        className="absolute top-[-80px] right-[-80px] w-64 h-64 rounded-full glass-blue"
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
      <motion.div 
        className="absolute bottom-[-80px] left-[-80px] w-64 h-64 rounded-full glass-blue"
        style={{ opacity: 0.7 }}
        animate={{
          scale: [1, 1.15, 1],
          rotate: [0, -45, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      
      {/* Small gold accent - bottom right only */}
      <motion.div 
        className="absolute bottom-[15%] right-[-30px] w-40 h-40 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(245, 158, 11, 0.1) 0%, transparent 70%)",
          backdropFilter: "blur(16px)",
        }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Header with greeting */}
        <div className="px-6 pt-6 pb-4">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-[#1A2332] mb-1">Good morning, {userName}</h1>
            <p className="text-[#1A2332]/60">Leadership develops daily, not in a day</p>
          </motion.div>
        </div>

        {/* John's Presence - Prominent CTA with FlowingOrb */}
        <motion.div
          className="mx-6 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <motion.button
            onClick={onStartCoaching}
            className="w-full p-6 rounded-3xl relative overflow-hidden group glass-strong"
            whileHover={{ scale: 1.02, y: -3 }}
            whileTap={{ scale: 0.98 }}
            style={{
              boxShadow: "0 12px 48px rgba(37, 99, 235, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.5)",
            }}
          >
            {/* Gradient overlay */}
            <div 
              className="absolute inset-0 opacity-30"
              style={{
                background: "linear-gradient(135deg, rgba(37, 99, 235, 0.1) 0%, rgba(96, 165, 250, 0.15) 100%)",
              }}
            />
            
            <div className="relative z-10 flex flex-col items-center">
              {/* John's FlowingOrb - smaller presence */}
              <motion.div
                className="mb-4"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
              >
                <FlowingOrb 
                  size={100}
                  isActive={true}
                  isListening={false}
                />
              </motion.div>
              
              <h2 className="text-[#1A2332] mb-1">Talk with John</h2>
              <p className="text-[#1A2332]/60 mb-3 text-center">
                Your AI leadership coach is ready
              </p>
              
              <motion.div
                className="px-4 py-2 rounded-full glass-blue flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
              >
                <MessageCircle className="w-4 h-4 text-[#2563EB]" />
                <span className="text-[#2563EB]">Start Conversation</span>
                <ChevronRight className="w-4 h-4 text-[#2563EB] group-hover:translate-x-1 transition-transform" />
              </motion.div>
            </div>
          </motion.button>
        </motion.div>

        {/* Streak & Level - Gamification */}
        <div className="px-6 mb-6 grid grid-cols-2 gap-3">
          {/* Keep existing streak and level cards */}
          <motion.div
            className="p-5 rounded-2xl glass-strong relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            style={{
              boxShadow: "0 8px 24px rgba(245, 158, 11, 0.12)",
            }}
          >
            {/* Gold shimmer effect */}
            <motion.div
              className="absolute inset-0 opacity-20"
              style={{
                background: "linear-gradient(135deg, transparent 0%, rgba(245, 158, 11, 0.3) 50%, transparent 100%)",
              }}
              animate={{
                x: ["-100%", "100%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F59E0B]/20 to-[#FCD34D]/10 flex items-center justify-center">
                  <Flame className="w-5 h-5" style={{ color: "#F59E0B" }} />
                </div>
              </div>
              <p className="text-[#1A2332] mb-1">
                <span style={{ fontSize: "28px", fontWeight: "600" }}>{currentStreak}</span>
                <span className="text-[#1A2332]/60 ml-1">day streak</span>
              </p>
              <p className="text-[#1A2332]/50" style={{ fontSize: "13px" }}>Keep the momentum! 🔥</p>
            </div>
          </motion.div>

          <motion.div
            className="p-5 rounded-2xl glass-strong relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 }}
            style={{
              boxShadow: "0 8px 24px rgba(37, 99, 235, 0.12)",
            }}
          >
            {/* Blue shimmer effect */}
            <motion.div
              className="absolute inset-0 opacity-15"
              style={{
                background: "linear-gradient(135deg, transparent 0%, rgba(37, 99, 235, 0.3) 50%, transparent 100%)",
              }}
              animate={{
                x: ["-100%", "100%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
                delay: 0.5,
              }}
            />
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563EB]/20 to-[#60A5FA]/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5" style={{ color: "#2563EB" }} />
                </div>
              </div>
              <p className="text-[#1A2332] mb-1">
                <span style={{ fontSize: "28px", fontWeight: "600" }}>Level 3</span>
              </p>
              <p className="text-[#1A2332]/50" style={{ fontSize: "13px" }}>Production Leader</p>
            </div>
          </motion.div>
        </div>

        {/* Goal Progress Tracker - NEW */}
        {onboardingData?.goal && (
          <motion.div
            className="mx-6 mb-6 p-6 rounded-3xl glass-strong relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28 }}
            style={{
              boxShadow: "0 12px 40px rgba(37, 99, 235, 0.15)",
            }}
          >
            {/* Gradient accent */}
            <div 
              className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
              style={{
                background: "linear-gradient(90deg, #2563EB 0%, #60A5FA 100%)",
              }}
            />
            
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2563EB]/20 to-[#60A5FA]/10 flex items-center justify-center flex-shrink-0">
                <Target className="w-6 h-6 text-[#2563EB]" />
              </div>
              <div className="flex-1">
                <h3 className="text-[#1A2332] mb-1">Your Leadership Goal</h3>
                <p className="text-[#1A2332]/70 mb-3" style={{ fontSize: "15px" }}>
                  {onboardingData.goal}
                </p>
              </div>
            </div>
            
            {/* Progress bar */}
            <div className="mb-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[#1A2332]/60" style={{ fontSize: "13px" }}>
                  Progress
                </span>
                <span className="text-[#2563EB]" style={{ fontSize: "14px" }}>
                  {Math.round(goalProgress)}%
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#E0F2FE] overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: "linear-gradient(90deg, #2563EB 0%, #60A5FA 100%)",
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: `${goalProgress}%` }}
                  transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                />
              </div>
            </div>
            
            <div className="flex items-center gap-2 text-[#1A2332]/60">
              <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
              <p style={{ fontSize: "13px" }}>
                {conversations.length} coaching sessions completed
              </p>
            </div>
          </motion.div>
        )}

        {/* Daily Wisdom Quote */}
        <motion.div
          className="mx-6 mb-6 p-6 rounded-3xl glass-strong relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{
            boxShadow: "0 12px 40px rgba(37, 99, 235, 0.1)",
          }}
        >
          {/* Decorative element */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
            <Sparkles className="w-full h-full text-[#F59E0B]" />
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <motion.button
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 glass-gold"
                whileTap={{ scale: 0.95 }}
                whileHover={{ scale: 1.05 }}
              >
                <Play className="w-5 h-5 ml-0.5" style={{ color: "#F59E0B" }} fill="#F59E0B" />
              </motion.button>
              <div>
                <p className="text-[#1A2332]/60" style={{ fontSize: "13px" }}>Daily Wisdom</p>
                <p className="text-[#2563EB]" style={{ fontSize: "13px" }}>Today's Inspiration</p>
              </div>
            </div>
            
            <p 
              className="text-[#1A2332] mb-3 italic leading-relaxed"
              style={{ fontSize: "16px" }}
            >
              "Leaders become great, not because of their power, but because of their ability to empower others."
            </p>
            <p className="text-[#1A2332]/50">— John C. Maxwell</p>
          </div>
        </motion.div>

        {/* Today's Focus - Actionable Micro-Task */}
        <motion.div
          className="mx-6 mb-6 p-6 rounded-2xl glass-blue relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          style={{
            boxShadow: "0 8px 32px rgba(37, 99, 235, 0.15)",
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2563EB]/30 to-[#60A5FA]/20 flex items-center justify-center">
                <Target className="w-6 h-6 text-[#2563EB]" />
              </div>
              <div>
                <h3 className="text-[#1A2332]">Today's Focus</h3>
                <p className="text-[#1A2332]/60" style={{ fontSize: "13px" }}>{todaysFocus}</p>
              </div>
            </div>
          </div>
          
          <p className="text-[#1A2332]/80 mb-4 leading-relaxed">
            How can you add value to someone on your team today? Practice the law of influence.
          </p>
          
          <motion.button
            onClick={onViewMicroTask}
            className="w-full px-5 py-3 rounded-xl glass-strong flex items-center justify-between group"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="text-[#2563EB]">View 5-Minute Action</span>
            <ChevronRight className="w-5 h-5 text-[#2563EB] group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>

        {/* Weekly Progress Snapshot - NEW */}
        <motion.div
          className="mx-6 mb-6 p-6 rounded-3xl glass-strong relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38 }}
          style={{
            boxShadow: "0 12px 40px rgba(37, 99, 235, 0.1)",
          }}
        >
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2563EB]/20 to-[#60A5FA]/10 flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-[#2563EB]" />
              </div>
              <div>
                <h3 className="text-[#1A2332]">This Week</h3>
                <p className="text-[#1A2332]/60" style={{ fontSize: "13px" }}>
                  Your momentum
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[#2563EB]" style={{ fontSize: "24px", fontWeight: "600" }}>
                {weeklyData.reduce((sum, d) => sum + d.sessions, 0)}
              </p>
              <p className="text-[#1A2332]/60" style={{ fontSize: "13px" }}>sessions</p>
            </div>
          </div>
          
          {/* Mini bar chart */}
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="sessionGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(37, 99, 235, 0.1)" />
                <XAxis 
                  dataKey="day" 
                  stroke="#1A2332" 
                  opacity={0.5}
                  style={{ fontSize: "12px" }}
                />
                <YAxis 
                  stroke="#1A2332" 
                  opacity={0.5}
                  style={{ fontSize: "12px" }}
                />
                <Tooltip 
                  contentStyle={{
                    background: "rgba(255, 255, 255, 0.95)",
                    border: "1px solid rgba(37, 99, 235, 0.2)",
                    borderRadius: "12px",
                    fontSize: "13px",
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="sessions" 
                  stroke="#2563EB" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#sessionGradient)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-4 flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#2563EB]" />
              <span className="text-[#1A2332]/60" style={{ fontSize: "13px" }}>
                {weeklyData.reduce((sum, d) => sum + d.minutes, 0)} min total
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-[#F59E0B]" />
              <span className="text-[#1A2332]/60" style={{ fontSize: "13px" }}>
                {weeklyData.filter(d => d.sessions > 0).length}/7 days active
              </span>
            </div>
          </div>
        </motion.div>

        {/* Recent Conversations */}
  {conversations.length > 0 && (
          <motion.div
            className="mx-6 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[#1A2332]">Recent Sessions</h3>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full glass-subtle">
                <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
                <span className="text-[#2563EB]" style={{ fontSize: "13px" }}>
                  {conversations.length} complete
                </span>
              </div>
            </div>
            
            <div className="space-y-3">
              {conversations.slice(0, 3).map((conv, index) => (
                <motion.button
                  key={conv.id}
                  onClick={() => {
                    setShowConversationReview(true);
                  }}
                  className="w-full p-4 rounded-2xl glass-strong text-left group"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    boxShadow: "0 4px 20px rgba(37, 99, 235, 0.08)",
                  }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563EB]/20 to-[#60A5FA]/10 flex items-center justify-center flex-shrink-0">
                        <MessageCircle className="w-5 h-5 text-[#2563EB]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-[#1A2332] mb-1">{conv.keyTopic}</p>
                        <div className="flex items-center gap-2 text-[#1A2332]/50">
                          <Clock className="w-3.5 h-3.5" />
                          <span style={{ fontSize: "13px" }}>{formatDate(conv.date)}</span>
                          <span>•</span>
                          <span style={{ fontSize: "13px" }}>{conv.duration}</span>
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#2563EB] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Personalized Insights Card - NEW */}
  {insight && conversations.length > 0 && (
          <motion.div
            className="mx-6 mb-6 p-6 rounded-3xl relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42 }}
            style={{
              background: "linear-gradient(135deg, rgba(96, 165, 250, 0.15) 0%, rgba(37, 99, 235, 0.1) 100%)",
              backdropFilter: "blur(20px)",
              boxShadow: "0 12px 40px rgba(37, 99, 235, 0.15)",
              border: "1px solid rgba(96, 165, 250, 0.3)",
            }}
          >
            {/* Decorative gradient orb */}
            <motion.div
              className="absolute top-[-40px] right-[-40px] w-32 h-32 rounded-full opacity-20"
              style={{
                background: "radial-gradient(circle, #60A5FA 0%, transparent 70%)",
                filter: "blur(20px)",
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.3, 0.2],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            
            <div className="relative z-10">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#60A5FA]/30 to-[#2563EB]/20 flex items-center justify-center flex-shrink-0">
                  <Brain className="w-6 h-6 text-[#2563EB]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-[#1A2332] mb-1">Your Pattern</h3>
                  <p className="text-[#1A2332]/70 leading-relaxed" style={{ fontSize: "15px" }}>
                    {insight.suggestion}
                  </p>
                </div>
              </div>
              
              <motion.button
                onClick={onStartCoaching}
                className="w-full px-5 py-3 rounded-xl glass-strong flex items-center justify-center gap-2 group"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  background: "rgba(37, 99, 235, 0.1)",
                  border: "1px solid rgba(37, 99, 235, 0.2)",
                }}
              >
                <MessageCircle className="w-4 h-4 text-[#2563EB]" />
                <span className="text-[#2563EB]">Explore This Further</span>
                <ChevronRight className="w-4 h-4 text-[#2563EB] group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Quick Tasks Preview */}
        <motion.div
          className="px-6 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#1A2332]">Today's Growth Actions</h3>
            <motion.button
              onClick={onViewTasks}
              className="text-[#2563EB] flex items-center gap-1"
              whileTap={{ scale: 0.95 }}
            >
              <span style={{ fontSize: "14px" }}>View all</span>
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>

          <div className="space-y-2">
            {[
              { title: "Reflect on yesterday's leadership win", level: "Level 2", completed: false },
              { title: "Listen: The Law of Influence", level: "Level 3", completed: false },
              { title: "Practice one act of encouragement", level: "Level 2", completed: true },
            ].map((task, index) => (
              <motion.div
                key={index}
                className={`p-4 rounded-xl glass-strong flex items-center gap-3 ${task.completed ? 'opacity-60' : ''}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.05 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  boxShadow: "0 4px 16px rgba(37, 99, 235, 0.08)",
                }}
              >
                <motion.div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                    task.completed ? 'bg-[#2563EB] border-[#2563EB]' : 'border-[#2563EB]'
                  }`}
                  whileTap={{ scale: 0.9 }}
                >
                  {task.completed && (
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  )}
                </motion.div>
                <div className="flex-1">
                  <p className={`text-[#1A2332] ${task.completed ? 'line-through' : ''}`}>
                    {task.title}
                  </p>
                  <p className="text-[#1A2332]/50" style={{ fontSize: "13px" }}>
                    {task.level}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Achievement */}
        <motion.div
          className="mx-6 mb-6 p-5 rounded-2xl glass-gold relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{
            boxShadow: "0 8px 32px rgba(245, 158, 11, 0.15)",
          }}
        >
          {/* Celebration sparkles */}
          <motion.div
            className="absolute top-2 right-2"
            animate={{
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Sparkles className="w-6 h-6 text-[#F59E0B]" />
          </motion.div>
          
          <div className="flex items-start gap-4">
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ 
                background: "linear-gradient(135deg, rgba(245, 158, 11, 0.2) 0%, rgba(252, 211, 77, 0.15) 100%)",
              }}
            >
              <Award className="w-7 h-7" style={{ color: "#F59E0B" }} />
            </div>
            <div className="flex-1">
              <p className="text-[#F59E0B] mb-1" style={{ fontSize: "13px" }}>🎉 Latest Achievement</p>
              <h4 className="text-[#1A2332] mb-1">Level 3 Leader</h4>
              <p className="text-[#1A2332]/60" style={{ fontSize: "14px" }}>
                Developing the Leader Within You
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
