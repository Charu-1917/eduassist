"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Code2, Calendar, PenLine, Users, TrendingUp, Clock, Target, Zap, ArrowRight, CheckCircle2 } from "lucide-react"
import { Area, AreaChart, Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"

const productivityData = [
  { day: "Mon", hours: 4.5, tasks: 8 },
  { day: "Tue", hours: 5.2, tasks: 12 },
  { day: "Wed", hours: 3.8, tasks: 6 },
  { day: "Thu", hours: 6.1, tasks: 15 },
  { day: "Fri", hours: 4.9, tasks: 10 },
  { day: "Sat", hours: 2.3, tasks: 4 },
  { day: "Sun", hours: 3.1, tasks: 5 },
]

const featureUsageData = [
  { name: "Code", usage: 42 },
  { name: "Study", usage: 28 },
  { name: "Write", usage: 18 },
  { name: "Collab", usage: 12 },
]

const stats = [
  {
    title: "Study Hours",
    value: "32.4h",
    change: "+12%",
    icon: Clock,
    color: "text-chart-1",
  },
  {
    title: "Tasks Completed",
    value: "64",
    change: "+8%",
    icon: CheckCircle2,
    color: "text-chart-2",
  },
  {
    title: "AI Interactions",
    value: "156",
    change: "+24%",
    icon: Zap,
    color: "text-chart-3",
  },
  {
    title: "Goals Met",
    value: "89%",
    change: "+5%",
    icon: Target,
    color: "text-chart-4",
  },
]

const quickActions = [
  {
    title: "Code Intelligence",
    description: "Analyze and debug your code with AI",
    icon: Code2,
    tab: "code",
  },
  {
    title: "Study Planner",
    description: "Create optimized study schedules",
    icon: Calendar,
    tab: "study",
  },
  {
    title: "Writing Assistant",
    description: "Enhance your essays and documents",
    icon: PenLine,
    tab: "writing",
  },
  {
    title: "Collaboration Hub",
    description: "Work together on group projects",
    icon: Users,
    tab: "collab",
  },
]

interface DashboardOverviewProps {
  onNavigate: (tab: string) => void
}

export function DashboardOverview({ onNavigate }: DashboardOverviewProps) {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-border/50">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl md:text-3xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className={`p-2 rounded-lg bg-secondary ${stat.color}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-2 text-sm">
                <TrendingUp className="h-4 w-4 text-green-500" />
                <span className="text-green-500 font-medium">{stat.change}</span>
                <span className="text-muted-foreground">vs last week</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>Weekly Productivity</CardTitle>
            <CardDescription>Hours studied and tasks completed</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={productivityData}>
                  <defs>
                    <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#888", fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "#888", fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e1b4b",
                      border: "none",
                      borderRadius: "8px",
                      color: "#fff",
                    }}
                  />
                  <Area type="monotone" dataKey="hours" stroke="#7c3aed" strokeWidth={2} fill="url(#colorHours)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>Feature Usage</CardTitle>
            <CardDescription>How you've used each AI feature</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={featureUsageData} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis
                    dataKey="name"
                    type="category"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#888", fontSize: 12 }}
                    width={50}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e1b4b",
                      border: "none",
                      borderRadius: "8px",
                      color: "#fff",
                    }}
                  />
                  <Bar dataKey="usage" fill="#7c3aed" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Card
              key={action.title}
              className="border-border/50 hover:border-primary/50 transition-colors cursor-pointer group"
              onClick={() => onNavigate(action.tab)}
            >
              <CardContent className="p-4 md:p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg gradient-bg">
                    <action.icon className="h-5 w-5 text-white" />
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <h3 className="font-semibold mb-1">{action.title}</h3>
                <p className="text-sm text-muted-foreground">{action.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Activity & Goals */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>Current Goals</CardTitle>
            <CardDescription>Track your weekly objectives</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: "Complete Data Structures Assignment", progress: 75 },
              { name: "Review Machine Learning Notes", progress: 40 },
              { name: "Submit Research Paper Draft", progress: 90 },
              { name: "Practice Algorithm Problems", progress: 60 },
            ].map((goal) => (
              <div key={goal.name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="truncate pr-2">{goal.name}</span>
                  <span className="text-muted-foreground shrink-0">{goal.progress}%</span>
                </div>
                <Progress value={goal.progress} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest AI interactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  action: "Analyzed Python code",
                  feature: "Code Intelligence",
                  time: "2 minutes ago",
                  icon: Code2,
                },
                {
                  action: "Generated study schedule",
                  feature: "Study Planner",
                  time: "15 minutes ago",
                  icon: Calendar,
                },
                {
                  action: "Improved essay introduction",
                  feature: "Writing Assistant",
                  time: "1 hour ago",
                  icon: PenLine,
                },
                {
                  action: "Joined project team",
                  feature: "Collaboration Hub",
                  time: "3 hours ago",
                  icon: Users,
                },
              ].map((activity, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-secondary shrink-0">
                    <activity.icon className="h-4 w-4 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.feature}</p>
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0">{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
