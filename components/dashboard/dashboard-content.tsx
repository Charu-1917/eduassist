"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DashboardOverview } from "./dashboard-overview"
import { CodeAnalyzer } from "../features/code-analyzer"
import { StudyPlanner } from "../features/study-planner"
import { WritingAssistant } from "../features/writing-assistant"
import { CollaborationHub } from "../features/collaboration-hub"
import { useAuth } from "@/components/auth/auth-provider"

export function DashboardContent() {
  const [activeTab, setActiveTab] = useState("overview")
  const { user } = useAuth()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-balance">
          Welcome back, <span className="gradient-text">{user?.name || "Charu"}</span>
        </h1>
        <p className="text-muted-foreground mt-1">
          Your AI-powered productivity hub is ready. Let's achieve your goals today.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="w-full justify-start overflow-x-auto flex-nowrap bg-secondary/50 p-1 h-auto">
          <TabsTrigger
            value="overview"
            className="min-h-[44px] px-4 data-[state=active]:gradient-bg data-[state=active]:text-white"
          >
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="code"
            className="min-h-[44px] px-4 data-[state=active]:gradient-bg data-[state=active]:text-white"
          >
            Code Intelligence
          </TabsTrigger>
          <TabsTrigger
            value="study"
            className="min-h-[44px] px-4 data-[state=active]:gradient-bg data-[state=active]:text-white"
          >
            Study Planner
          </TabsTrigger>
          <TabsTrigger
            value="writing"
            className="min-h-[44px] px-4 data-[state=active]:gradient-bg data-[state=active]:text-white"
          >
            Writing Assistant
          </TabsTrigger>
          <TabsTrigger
            value="collab"
            className="min-h-[44px] px-4 data-[state=active]:gradient-bg data-[state=active]:text-white"
          >
            Collaboration
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <DashboardOverview onNavigate={setActiveTab} />
        </TabsContent>

        <TabsContent value="code" className="mt-6">
          <CodeAnalyzer />
        </TabsContent>

        <TabsContent value="study" className="mt-6">
          <StudyPlanner />
        </TabsContent>

        <TabsContent value="writing" className="mt-6">
          <WritingAssistant />
        </TabsContent>

        <TabsContent value="collab" className="mt-6">
          <CollaborationHub />
        </TabsContent>
      </Tabs>
    </div>
  )
}
