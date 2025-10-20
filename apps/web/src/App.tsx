import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { 
	WelcomeScreen,
	Dashboard,
	TasksScreen,
	ProgressScreen,
	ProfileScreen,
	MicroTaskScreen,
	VoiceChatScreen,
} from './components/screens';
import React from 'react';
import { BottomTabBar, TabType } from './components/BottomTabBar';

// Temporary BottomTabBar shim until we migrate the real one
function BottomNav() {
	const location = useLocation();
	const navigate = useNavigate();

	if (location.pathname === '/') return null;

	const pathToTab: Record<string, TabType> = {
		'/dashboard': 'dashboard',
		'/tasks': 'tasks',
		'/progress': 'progress',
		'/profile': 'profile',
	};

	const activeTab: TabType = pathToTab[location.pathname] ?? 'dashboard';

			return (
				<div className="fixed bottom-0 left-0 right-0 bottom-nav z-50">
			<BottomTabBar
				activeTab={activeTab}
				onTabChange={(tab) => {
					const tabToPath: Record<TabType, string> = {
						dashboard: '/dashboard',
						tasks: '/tasks',
						progress: '/progress',
						profile: '/profile',
					};
					navigate(tabToPath[tab]);
				}}
				onTalkWithJohn={() => navigate('/voice')}
			/>
		</div>
	);
}

export default function App() {
	return (
		<BrowserRouter>
			<div className="min-h-screen bg-white pb-bottom-nav overflow-x-hidden flex flex-col">
				<Routes>
					<Route path="/" element={<Landing />} />
						<Route path="/dashboard" element={<DashboardRoute />} />
					<Route path="/tasks" element={<TasksScreen />} />
					<Route path="/progress" element={<ProgressScreen />} />
					<Route path="/profile" element={<ProfileScreen />} />
					<Route path="/micro" element={<MicroTaskScreen />} />
					<Route path="/voice" element={<VoiceChatScreen />} />
				</Routes>
				<BottomNav />
			</div>
		</BrowserRouter>
	);
}

function Landing() {
	const navigate = useNavigate();
	return (
		<WelcomeScreen
			onCreateAccount={() => navigate('/dashboard')}
			onLogin={() => navigate('/dashboard')}
		/>
	);
}

function DashboardRoute() {
	const navigate = useNavigate();
	return (
		<Dashboard
			onStartCoaching={() => navigate('/voice')}
			onViewTasks={() => navigate('/tasks')}
			onViewMicroTask={() => navigate('/micro')}
		/>
	);
}
