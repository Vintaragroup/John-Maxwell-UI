import { motion } from "motion/react";
import { LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import { TrendingUp, Award, MessageCircle, Target, ArrowUp, Flame, Settings } from "lucide-react";
import { FlowingOrb } from "../voice/FlowingOrb";

interface ProgressScreenProps {
  userName?: string;
}

// Mock data for leadership growth over time
const performanceData = [
  { month: "Jan", score: 45 },
  { month: "Feb", score: 52 },
  { month: "Mar", score: 58 },
  { month: "Apr", score: 55 },
  { month: "May", score: 68 },
  { month: "Jun", score: 72 },
  { month: "Jul", score: 78 },
  { month: "Aug", score: 85 },
];

// Mock data for leadership competencies (radar chart)
const competencyData = [
  { competency: "Communication", current: 85, target: 100 },
  { competency: "Influence", current: 72, target: 100 },
  { competency: "Vision", current: 68, target: 100 },
  { competency: "Team Building", current: 78, target: 100 },
  { competency: "Decision Making", current: 75, target: 100 },
  { competency: "Empowerment", current: 82, target: 100 },
];

export function ProgressScreen({ userName = "Leader" }: ProgressScreenProps) {
  const currentScore = 85;
  const sessionsCompleted = 24;
  const currentStreak = 6;
  const insightsGained = 47;
  const currentLevel = 3;

  return (
    <div className="flex-1 flex flex-col relative">
      {/* Animated gradient background - light blue with gold accent like Dashboard */}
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

      {/* Navigation Bar */}
      <motion.div 
        className="relative z-20 px-6 pt-6 pb-4 flex items-center justify-between"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h2 className="text-[#1A2332] mb-0.5">My Progress</h2>
          <p className="text-[#1A2332]/60" style={{ fontSize: "13px" }}>Your leadership journey</p>
        </div>
        <motion.button
          className="w-10 h-10 rounded-xl flex items-center justify-center glass-strong"
          whileTap={{ scale: 0.95 }}
        >
          <Settings className="w-5 h-5 text-[#2563EB]" />
        </motion.button>
      </motion.div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-6 relative z-10">
        <div className="relative z-10">
          {/* Profile Header */}
          <div className="px-6 pt-6 pb-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex items-center justify-between mb-6"
            >
              <div className="flex items-center gap-4">
                {/* Profile Avatar */}
                <motion.div 
                  className="w-16 h-16 rounded-full bg-gradient-to-br from-[#2563EB] to-[#60A5FA] flex items-center justify-center"
                  whileHover={{ scale: 1.05 }}
                  style={{
                    boxShadow: "0 8px 24px rgba(37, 99, 235, 0.3)",
                  }}
                >
                  <span className="text-white text-xl" style={{ fontWeight: "600" }}>
                    {userName.charAt(0)}
                  </span>
                </motion.div>
                
                <div>
                  <h1 className="text-[#1A2332] mb-0.5">{userName}</h1>
                  <div className="flex items-center gap-2">
                    <div className="px-2.5 py-0.5 rounded-full glass-gold">
                      <span className="text-[#F59E0B]" style={{ fontSize: "12px", fontWeight: "600" }}>
                        Level {currentLevel}
                      </span>
                    </div>
                    <span className="text-[#1A2332]/60" style={{ fontSize: "13px" }}>Production Leader</span>
                  </div>
                </div>
              </div>
              
              {/* Overall Score Badge */}
              <div className="relative">
                <motion.div
                  className="w-20 h-20 rounded-2xl flex flex-col items-center justify-center relative glass-gold"
                  style={{
                    border: "2px solid rgba(245, 158, 11, 0.3)",
                  }}
                  animate={{
                    boxShadow: [
                      "0 0 20px rgba(245, 158, 11, 0.2)",
                      "0 0 30px rgba(245, 158, 11, 0.4)",
                      "0 0 20px rgba(245, 158, 11, 0.2)",
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <span className="text-[#F59E0B]" style={{ fontSize: "28px", fontWeight: "700", lineHeight: "1" }}>
                    {currentScore}
                  </span>
                  <span className="text-[#F59E0B]/70" style={{ fontSize: "11px", marginTop: "2px" }}>
                    Score
                  </span>
                </motion.div>
              </div>
            </motion.div>

            {/* Key Stats Grid */}
            <motion.div
              className="grid grid-cols-3 gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
            <div className="glass-strong p-4 rounded-xl" style={{ boxShadow: "0 4px 16px rgba(37, 99, 235, 0.08)" }}>
              <div className="flex items-center gap-2 mb-2">
                <MessageCircle className="w-4 h-4 text-[#2563EB]" />
              </div>
              <p className="text-[#1A2332] text-2xl mb-0.5" style={{ fontWeight: "600" }}>
                {sessionsCompleted}
              </p>
              <p className="text-[#1A2332]/50" style={{ fontSize: "13px" }}>Sessions</p>
            </div>

            <div className="glass-strong p-4 rounded-xl" style={{ boxShadow: "0 4px 16px rgba(245, 158, 11, 0.1)" }}>
              <div className="flex items-center gap-2 mb-2">
                <Flame className="w-4 h-4 text-[#F59E0B]" />
              </div>
              <p className="text-[#1A2332] text-2xl mb-0.5" style={{ fontWeight: "600" }}>
                {currentStreak}
              </p>
              <p className="text-[#1A2332]/50" style={{ fontSize: "13px" }}>Day Streak</p>
            </div>

            <div className="glass-strong p-4 rounded-xl" style={{ boxShadow: "0 4px 16px rgba(37, 99, 235, 0.08)" }}>
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 text-[#2563EB]" />
              </div>
              <p className="text-[#1A2332] text-2xl mb-0.5" style={{ fontWeight: "600" }}>
                {insightsGained}
              </p>
              <p className="text-[#1A2332]/50" style={{ fontSize: "13px" }}>Insights</p>
            </div>
            </motion.div>
          </div>

          {/* Leadership Growth Over Time */}
          <motion.div
            className="mx-6 mb-6 p-6 rounded-2xl glass-strong"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{
              boxShadow: "0 8px 32px rgba(37, 99, 235, 0.12)",
            }}
          >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-[#1A2332] mb-1">Leadership Growth</h3>
              <p className="text-[#1A2332]/60" style={{ fontSize: "13px" }}>Your progress this year</p>
            </div>
            <div className="px-3 py-1.5 rounded-full glass-blue">
              <span className="text-[#2563EB]" style={{ fontSize: "13px", fontWeight: "600" }}>2024</span>
            </div>
          </div>

          {/* Line Chart */}
          <div className="h-48 -mx-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <defs>
                  <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#F59E0B" />
                    <stop offset="50%" stopColor="#FCD34D" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                </defs>
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="url(#lineGradient)" 
                  strokeWidth={3}
                  dot={{ fill: '#F59E0B', r: 5 }}
                  activeDot={{ r: 7, fill: '#FCD34D' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Month labels */}
          <div className="flex justify-between mt-2 px-2">
            {performanceData.map((item, index) => (
              <span 
                key={index} 
                className="text-[#1A2332]/50" 
                style={{ fontSize: "12px" }}
              >
                {item.month}
              </span>
            ))}
          </div>

          {/* Growth Indicator */}
          <div className="mt-4 pt-4 border-t border-[#1A2332]/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full glass-gold flex items-center justify-center">
                <ArrowUp className="w-4 h-4 text-[#F59E0B]" />
              </div>
              <div>
                <p className="text-[#1A2332]" style={{ fontSize: "14px", fontWeight: "600" }}>+89% growth</p>
                <p className="text-[#1A2332]/50" style={{ fontSize: "12px" }}>Since January</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[#F59E0B]" style={{ fontSize: "14px", fontWeight: "600" }}>Excellent!</p>
              <p className="text-[#1A2332]/50" style={{ fontSize: "12px" }}>Keep it up</p>
            </div>
          </div>
        </motion.div>

          {/* John's Insight - Mini presence */}
          <motion.div
            className="mx-6 mb-6 p-5 rounded-2xl glass-blue relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            style={{
              boxShadow: "0 8px 32px rgba(37, 99, 235, 0.15)",
            }}
          >
          {/* Subtle glow background */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
            <div className="w-full h-full rounded-full bg-[#2563EB] blur-3xl" />
          </div>
          
          <div className="relative z-10 flex items-start gap-4">
            <div className="flex-shrink-0">
              <FlowingOrb size={60} isActive={true} isListening={false} />
            </div>
            <div className="flex-1">
              <p className="text-[#2563EB]" style={{ fontSize: "13px", fontWeight: "600" }}>John's Insight</p>
              <p className="text-[#1A2332]/80 italic leading-relaxed mt-2" style={{ fontSize: "15px" }}>
                "Your communication skills show exceptional growth. Focus next on empowering others to reach their full potential."
              </p>
            </div>
          </div>
        </motion.div>

          {/* Leadership Competencies - Radar Chart */}
          <motion.div
            className="mx-6 mb-6 p-6 rounded-2xl glass-strong"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={{
              boxShadow: "0 8px 32px rgba(37, 99, 235, 0.12)",
            }}
          >
          <div className="mb-6">
            <h3 className="text-[#1A2332] mb-1">Leadership Competencies</h3>
            <p className="text-[#1A2332]/60" style={{ fontSize: "13px" }}>Your strengths and growth areas</p>
          </div>

          {/* Radar Chart */}
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={competencyData}>
                <PolarGrid stroke="rgba(26, 35, 50, 0.15)" />
                <PolarAngleAxis 
                  dataKey="competency" 
                  tick={{ fill: 'rgba(26, 35, 50, 0.7)', fontSize: 12 }}
                  stroke="rgba(26, 35, 50, 0.2)"
                />
                <PolarRadiusAxis 
                  angle={90} 
                  domain={[0, 100]} 
                  tick={{ fill: 'rgba(26, 35, 50, 0.5)', fontSize: 10 }}
                  stroke="rgba(26, 35, 50, 0.2)"
                />
                {/* Target outline */}
                <Radar 
                  name="Target" 
                  dataKey="target" 
                  stroke="rgba(96, 165, 250, 0.3)" 
                  fill="rgba(96, 165, 250, 0.05)" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                />
                {/* Current level */}
                <Radar 
                  name="Current" 
                  dataKey="current" 
                  stroke="#F59E0B" 
                  fill="rgba(245, 158, 11, 0.25)" 
                  strokeWidth={3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-[#1A2332]/10">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#F59E0B]" />
              <span className="text-[#1A2332]/70" style={{ fontSize: "13px" }}>Your Level</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full border-2 border-[#60A5FA] border-dashed" />
              <span className="text-[#1A2332]/70" style={{ fontSize: "13px" }}>Target</span>
            </div>
          </div>
        </motion.div>

          {/* Top Strengths */}
          <motion.div
            className="mx-6 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
          <h3 className="text-[#1A2332] mb-4">Your Top Strengths</h3>
          <div className="space-y-3">
            {[
              { name: "Communication", score: 85, color: "#F59E0B" },
              { name: "Empowerment", score: 82, color: "#FCD34D" },
              { name: "Team Building", score: 78, color: "#2563EB" },
            ].map((strength, index) => (
              <motion.div
                key={index}
                className="glass-strong p-4 rounded-xl"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.05 }}
                style={{
                  boxShadow: "0 4px 16px rgba(37, 99, 235, 0.08)",
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: strength.color }}
                    />
                    <span className="text-[#1A2332]">{strength.name}</span>
                  </div>
                  <span className="text-[#1A2332]" style={{ fontWeight: "600" }}>
                    {strength.score}%
                  </span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(26, 35, 50, 0.1)" }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: strength.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${strength.score}%` }}
                    transition={{ delay: 0.7 + index * 0.05, duration: 0.8 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

          {/* Focus Areas */}
          <motion.div
            className="mx-6 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
          <h3 className="text-[#1A2332] mb-4">Growth Opportunities</h3>
          <div className="space-y-3">
            {[
              { name: "Vision", score: 68, potential: "+32% to target" },
              { name: "Influence", score: 72, potential: "+28% to target" },
            ].map((area, index) => (
              <motion.div
                key={index}
                className="glass-blue p-4 rounded-xl"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.05 }}
                style={{
                  boxShadow: "0 4px 16px rgba(37, 99, 235, 0.1)",
                }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[#1A2332] mb-1">{area.name}</p>
                    <p className="text-[#2563EB]" style={{ fontSize: "13px", fontWeight: "600" }}>
                      {area.potential}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#1A2332]/60">{area.score}%</span>
                    <Target className="w-5 h-5 text-[#2563EB]" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

          {/* Achievement Summary */}
          <motion.div
            className="mx-6 mb-6 p-5 rounded-2xl relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            style={{
              background: "linear-gradient(135deg, rgba(245, 158, 11, 0.15) 0%, rgba(252, 211, 77, 0.1) 100%)",
              border: "1px solid rgba(245, 158, 11, 0.2)",
              boxShadow: "0 8px 32px rgba(245, 158, 11, 0.15)",
            }}
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#F59E0B]/20 flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6 text-[#F59E0B]" />
              </div>
              <div className="flex-1">
                <p className="text-[#F59E0B]" style={{ fontSize: "13px", fontWeight: "600" }}>Overall Progress</p>
                <h3 className="text-[#1A2332] mb-2">Exceptional Growth</h3>
                <p className="text-[#1A2332]/70" style={{ fontSize: "14px" }}>
                  You're in the top 15% of leaders at your level. Continue focusing on vision and influence to reach Level 4.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
