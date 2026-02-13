import { motion } from 'framer-motion';
import {
  Users,
  CalendarDays,
  Trophy,
  TrendingUp,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import clsx from 'clsx';
import StatCard from '../components/StatCard';
import GlassCard from '../components/GlassCard';
import PageTransition from '../components/PageTransition';

const lineData = [
  { month: 'Jan', members: 320, events: 12 },
  { month: 'Feb', members: 450, events: 18 },
  { month: 'Mar', members: 580, events: 24 },
  { month: 'Apr', members: 620, events: 20 },
  { month: 'May', members: 790, events: 32 },
  { month: 'Jun', members: 940, events: 28 },
  { month: 'Jul', members: 1100, events: 35 },
];

const pieData = [
  { name: 'Tech', value: 35, color: '#00f5ff' },
  { name: 'Arts', value: 25, color: '#a855f7' },
  { name: 'Sports', value: 20, color: '#10b981' },
  { name: 'Academic', value: 15, color: '#f59e0b' },
  { name: 'Social', value: 5, color: '#ef4444' },
];

const recentActivity = [
  { id: 1, action: 'New member joined', detail: 'Robotics Club', time: '2 min ago', color: 'bg-neon-cyan' },
  { id: 2, action: 'Event created', detail: 'AI Workshop 2026', time: '15 min ago', color: 'bg-neon-purple' },
  { id: 3, action: 'Society approved', detail: 'Quantum Computing', time: '1 hr ago', color: 'bg-emerald-500' },
  { id: 4, action: 'Registration open', detail: 'Hackathon Spring', time: '2 hrs ago', color: 'bg-amber-500' },
  { id: 5, action: 'New member joined', detail: 'Photography Club', time: '3 hrs ago', color: 'bg-neon-cyan' },
];

const upcomingEvents = [
  { id: 1, name: 'AI & ML Workshop', date: 'Feb 18', society: 'Tech Society', attendees: 120 },
  { id: 2, name: 'Photography Walk', date: 'Feb 20', society: 'Photo Club', attendees: 45 },
  { id: 3, name: 'Debate Championship', date: 'Feb 22', society: 'Debate Society', attendees: 80 },
  { id: 4, name: 'Hackathon 2026', date: 'Mar 01', society: 'CS Society', attendees: 200 },
];

export default function Dashboard() {
  return (
    <PageTransition>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <motion.h1
            className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Welcome back, <span className="text-gradient">Admin</span> 👋
          </motion.h1>
          <motion.p
            className="text-gray-500 dark:text-gray-400 mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Here&apos;s what&apos;s happening with your societies today.
          </motion.p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          <StatCard
            title="Total Societies"
            value={42}
            icon={Users}
            trend={{ value: 12, isUp: true }}
            color="cyan"
            delay={0}
          />
          <StatCard
            title="Active Events"
            value={18}
            icon={CalendarDays}
            trend={{ value: 8, isUp: true }}
            color="purple"
            delay={0.1}
          />
          <StatCard
            title="Total Members"
            value={2847}
            icon={TrendingUp}
            trend={{ value: 23, isUp: true }}
            color="emerald"
            delay={0.2}
          />
          <StatCard
            title="Achievements"
            value={156}
            icon={Trophy}
            trend={{ value: 5, isUp: true }}
            color="amber"
            delay={0.3}
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Line Chart */}
          <GlassCard className="lg:col-span-2" hover={false}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Growth Overview
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Members &amp; Events this year
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-neon-cyan" />
                  <span className="text-gray-500 dark:text-gray-400">Members</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-neon-purple" />
                  <span className="text-gray-500 dark:text-gray-400">Events</span>
                </div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis
                  dataKey="month"
                  stroke="rgba(156,163,175,0.5)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="rgba(156,163,175,0.5)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(17, 24, 39, 0.9)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '16px',
                    padding: '12px 16px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="members"
                  stroke="#00f5ff"
                  strokeWidth={3}
                  dot={{ fill: '#00f5ff', r: 4 }}
                  activeDot={{ r: 6, stroke: '#00f5ff', strokeWidth: 2 }}
                />
                <Line
                  type="monotone"
                  dataKey="events"
                  stroke="#a855f7"
                  strokeWidth={3}
                  dot={{ fill: '#a855f7', r: 4 }}
                  activeDot={{ r: 6, stroke: '#a855f7', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Pie Chart */}
          <GlassCard hover={false}>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Society Categories
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              Distribution by type
            </p>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(17, 24, 39, 0.9)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    padding: '8px 12px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {pieData.map((item) => (
                <div key={item.name} className="flex items-center gap-2 text-xs">
                  <div
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-gray-500 dark:text-gray-400">{item.name}</span>
                  <span className="ml-auto font-semibold text-gray-700 dark:text-gray-300">
                    {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Activity & Events Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <GlassCard hover={false}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Recent Activity
              </h3>
              <button className="text-xs font-medium text-neon-cyan hover:underline">
                View all
              </button>
            </div>
            <div className="space-y-4">
              {recentActivity.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                  className="flex items-center gap-3"
                >
                  <div className={clsx('w-2 h-2 rounded-full flex-shrink-0', item.color)} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {item.action}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{item.detail}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-400 flex-shrink-0">
                    <Clock className="w-3 h-3" />
                    {item.time}
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>

          {/* Upcoming Events */}
          <GlassCard hover={false}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Upcoming Events
              </h3>
              <button className="text-xs font-medium text-neon-cyan hover:underline">
                View all
              </button>
            </div>
            <div className="space-y-3">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                  className={clsx(
                    'flex items-center gap-4 p-3 rounded-2xl',
                    'bg-white/5 dark:bg-white/5 hover:bg-white/10 dark:hover:bg-white/10',
                    'transition-colors duration-200 cursor-pointer group'
                  )}
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-neon flex flex-col items-center justify-center flex-shrink-0">
                    <span className="text-[10px] text-white/70 uppercase leading-none">
                      {event.date.split(' ')[0]}
                    </span>
                    <span className="text-sm font-bold text-white leading-none mt-0.5">
                      {event.date.split(' ')[1]}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                      {event.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {event.society} · {event.attendees} attendees
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-neon-cyan transition-colors" />
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </PageTransition>
  );
}
