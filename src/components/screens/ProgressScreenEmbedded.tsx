import { motion } from "motion/react";
import { LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { TrendingUp, Award, MessageCircle, Target, ArrowUp, Flame } from "lucide-react";

interface ProgressScreenEmbeddedProps {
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

export function ProgressScreenEmbedded({ userName = "Leader" }: ProgressScreenEmbeddedProps) {
  const currentScore = 85;
  const sessionsCompleted = 24;
  const currentStreak = 6;
  const insightsGained = 47;

  return (
    <div className="space-y-6">
      {/* Leadership Score Overview */}
      <motion.div
        className="p-6 rounded-3xl glass-strong relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          boxShadow: "0 12px 40px rgba(37, 99, 235, 0.15)",
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-[#1A2332] mb-1">Leadership Score</h3>
            <p className="text-[#1A2332]/60" style={{ fontSize: "13px" }}>
              Your overall progress
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-br from-[#10B981]/10 to-[#059669]/5">
            <ArrowUp className="w-4 h-4 text-[#10B981]" />
            <span className="text-[#10B981]" style={{ fontSize: "14px", fontWeight: "600" }}>
              +12%
            </span>
          </div>
        </div>

        <div className="text-center py-6">
          <motion.p
            className="text-[#2563EB] mb-2"
            style={{ fontSize: "64px", fontWeight: "700", lineHeight: "1" }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
          >
            {currentScore}
          </motion.p>
          <p className="text-[#1A2332]/60">out of 100</p>
        </div>
      </motion.div>

      {/* Leadership Growth Over Time */}
      <motion.div
        className="p-6 rounded-3xl glass-strong"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          boxShadow: "0 12px 40px rgba(37, 99, 235, 0.1)",
        }}
      >
        <h3 className="text-[#1A2332] mb-4">Growth Trajectory</h3>

        <div style={{ height: "200px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(37, 99, 235, 0.1)" />
              <XAxis
                dataKey="month"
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
              <Line
                type="monotone"
                dataKey="score"
                stroke="#2563EB"
                strokeWidth={3}
                dot={{ fill: "#2563EB", r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <p className="text-[#1A2332]/60 mt-4 text-center" style={{ fontSize: "13px" }}>
          Consistent upward trend across 8 months
        </p>
      </motion.div>

      {/* Competencies Radar Chart */}
      <motion.div
        className="p-6 rounded-3xl glass-strong"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        style={{
          boxShadow: "0 12px 40px rgba(37, 99, 235, 0.1)",
        }}
      >
        <h3 className="text-[#1A2332] mb-4">Leadership Competencies</h3>

        <div style={{ height: "280px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={competencyData}>
              <PolarGrid stroke="rgba(37, 99, 235, 0.2)" />
              <PolarAngleAxis
                dataKey="competency"
                style={{ fontSize: "11px" }}
                tick={{ fill: "#1A2332", opacity: 0.7 }}
              />
              <PolarRadiusAxis angle={90} domain={[0, 100]} style={{ fontSize: "10px" }} />
              <Radar
                name="Current"
                dataKey="current"
                stroke="#2563EB"
                fill="#2563EB"
                fillOpacity={0.3}
                strokeWidth={2}
              />
              <Radar
                name="Target"
                dataKey="target"
                stroke="#F59E0B"
                fill="#F59E0B"
                fillOpacity={0.1}
                strokeWidth={2}
                strokeDasharray="5 5"
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="flex items-center justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#2563EB]" />
            <span className="text-[#1A2332]/60" style={{ fontSize: "12px" }}>Current</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full border-2 border-[#F59E0B] border-dashed" />
            <span className="text-[#1A2332]/60" style={{ fontSize: "12px" }}>Target</span>
          </div>
        </div>
      </motion.div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: "Sessions", value: sessionsCompleted, icon: MessageCircle, color: "#2563EB" },
          { label: "Day Streak", value: currentStreak, icon: Flame, color: "#F59E0B" },
          { label: "Insights", value: insightsGained, icon: Target, color: "#2563EB" },
          { label: "Level", value: 3, icon: Award, color: "#F59E0B" },
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              className="p-5 rounded-2xl glass-strong"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              style={{
                boxShadow: `0 8px 24px ${stat.color}20`,
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${stat.color}20, ${stat.color}10)`,
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color: stat.color }} />
                </div>
              </div>
              <p className="text-[#1A2332]" style={{ fontSize: "28px", fontWeight: "600" }}>
                {stat.value}
              </p>
              <p className="text-[#1A2332]/50" style={{ fontSize: "13px" }}>
                {stat.label}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
