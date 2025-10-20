import { motion } from "motion/react";
import { Check, BookOpen, MessageSquare, Users, Circle, ChevronLeft } from "lucide-react";

interface Task {
  id: number;
  title: string;
  description: string;
  type: "practice" | "reflection" | "learning" | "team";
  level: string;
  completed: boolean;
  duration?: string;
}

interface TasksScreenProps {
  onBack?: () => void;
}

const mockTasks: Task[] = [
  {
    id: 1,
    title: "Send one message of encouragement",
    description: "Add value to a team member today",
    type: "practice",
    level: "Level 2 — Permission",
    completed: false,
    duration: "5 min",
  },
  {
    id: 2,
    title: "Where did you show intentionality today?",
    description: "Voice or text reflection",
    type: "reflection",
    level: "Level 3 — Production",
    completed: true,
  },
  {
    id: 3,
    title: "The Law of Influence",
    description: "Short audio summary",
    type: "learning",
    level: "Level 3 — Production",
    completed: false,
    duration: "3 min",
  },
  {
    id: 4,
    title: "Ask how you can serve better",
    description: "Team member check-in",
    type: "team",
    level: "Level 2 — Permission",
    completed: false,
    duration: "10 min",
  },
];

const typeConfig = {
  practice: { icon: Circle, color: "#2563EB", label: "Daily Practice" },
  reflection: { icon: MessageSquare, color: "#60A5FA", label: "Reflection" },
  learning: { icon: BookOpen, color: "#1A2332", label: "Learning" },
  team: { icon: Users, color: "#2563EB", label: "Team Exercise" },
};

export function TasksScreen({ onBack }: TasksScreenProps) {
  return (
    <div className="flex-1 overflow-y-auto bg-white pb-6">
      {/* Header with Back Button */}
      <div className="px-6 pt-6 pb-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {onBack && (
            <motion.button
              onClick={onBack}
              className="flex items-center gap-2 text-[#2563EB] mb-4 -ml-1"
              whileTap={{ scale: 0.95 }}
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Back</span>
            </motion.button>
          )}
          <h1 className="text-[#1A2332] mb-1">Today's Tasks</h1>
          <p className="text-[#1A2332]/60">Leadership develops daily, not in a day</p>
        </motion.div>
      </div>

      {/* Progress Overview */}
      <motion.div
        className="mx-6 mb-6 p-5 rounded-2xl bg-white"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[#1A2332]">Today's Progress</h3>
          <span className="text-[#F59E0B]">1/4 completed</span>
        </div>
        
        {/* Progress bar */}
        <div className="w-full h-2 rounded-full bg-[#1A2332]/10 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: "#F59E0B" }}
            initial={{ width: 0 }}
            animate={{ width: "25%" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </div>
      </motion.div>

      {/* Tasks by Category */}
      <div className="px-6 space-y-6">
        {Object.entries(
          mockTasks.reduce((acc, task) => {
            if (!acc[task.type]) acc[task.type] = [];
            acc[task.type].push(task);
            return acc;
          }, {} as Record<string, Task[]>)
        ).map(([type, tasks], categoryIndex) => {
          const config = typeConfig[type as keyof typeof typeConfig];
          const Icon = config.icon;

          return (
            <motion.div
              key={type}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + categoryIndex * 0.1 }}
            >
              <div className="flex items-center gap-2 mb-3">
                <Icon className="w-5 h-5" style={{ color: config.color }} />
                <h3 className="text-[#1A2332]">{config.label}</h3>
              </div>

              <div className="space-y-2">
                {tasks.map((task) => (
                  <motion.div
                    key={task.id}
                    className="p-4 rounded-2xl bg-white border-2 transition-all"
                    style={{
                      borderColor: task.completed ? "#F59E0B" : "transparent",
                      opacity: task.completed ? 0.7 : 1,
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-start gap-3">
                      {/* Checkbox */}
                      <motion.div
                        className="w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{
                          borderColor: task.completed ? "#F59E0B" : "#2563EB",
                          backgroundColor: task.completed ? "#F59E0B" : "transparent",
                        }}
                        whileTap={{ scale: 0.9 }}
                      >
                        {task.completed && (
                          <Check className="w-4 h-4 text-white" strokeWidth={3} />
                        )}
                      </motion.div>

                      <div className="flex-1">
                        <h4
                          className="text-[#1A2332] mb-1"
                          style={{
                            textDecoration: task.completed ? "line-through" : "none",
                          }}
                        >
                          {task.title}
                        </h4>
                        <p className="text-[#1A2332]/60 mb-2">{task.description}</p>
                        
                        <div className="flex items-center gap-3">
                          <span
                            className="px-2 py-1 rounded-full"
                            style={{
                              backgroundColor: "rgba(245, 158, 11, 0.1)",
                              color: "#F59E0B",
                              fontSize: "12px",
                            }}
                          >
                            {task.level}
                          </span>
                          {task.duration && (
                            <span className="text-[#1A2332]/40">{task.duration}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
