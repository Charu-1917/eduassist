"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Users,
  Plus,
  MessageSquare,
  FileText,
  Calendar,
  CheckCircle2,
  Circle,
  AlertCircle,
  Send,
  Paperclip,
  MoreVertical,
  UserPlus,
  Sparkles,
  Loader2,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Project {
  id: string
  name: string
  description: string
  progress: number
  dueDate: string
  members: Array<{
    id: string
    name: string
    avatar?: string
    role: string
  }>
  tasks: Array<{
    id: string
    title: string
    status: "todo" | "in-progress" | "done"
    assignee: string
  }>
}

interface Message {
  id: string
  sender: string
  avatar?: string
  content: string
  timestamp: string
  isAI?: boolean
}

const mockProjects: Project[] = [
  {
    id: "1",
    name: "Machine Learning Research Paper",
    description: "Collaborative research on neural network optimization techniques",
    progress: 65,
    dueDate: "Dec 20, 2024",
    members: [
      { id: "1", name: "Jane Doe", role: "Lead Researcher" },
      { id: "2", name: "Alex Smith", role: "Data Analyst" },
      { id: "3", name: "Sam Wilson", role: "Writer" },
    ],
    tasks: [
      { id: "1", title: "Literature Review", status: "done", assignee: "Jane" },
      { id: "2", title: "Data Collection", status: "done", assignee: "Alex" },
      { id: "3", title: "Model Implementation", status: "in-progress", assignee: "Jane" },
      { id: "4", title: "Results Analysis", status: "todo", assignee: "Alex" },
      { id: "5", title: "Paper Writing", status: "in-progress", assignee: "Sam" },
    ],
  },
  {
    id: "2",
    name: "Mobile App Development",
    description: "Building a student productivity app for iOS and Android",
    progress: 40,
    dueDate: "Jan 15, 2025",
    members: [
      { id: "1", name: "Jane Doe", role: "Project Manager" },
      { id: "4", name: "Chris Lee", role: "Developer" },
    ],
    tasks: [
      { id: "1", title: "UI/UX Design", status: "done", assignee: "Jane" },
      { id: "2", title: "Backend Setup", status: "in-progress", assignee: "Chris" },
      { id: "3", title: "Frontend Development", status: "todo", assignee: "Chris" },
      { id: "4", title: "Testing", status: "todo", assignee: "Jane" },
    ],
  },
]

const mockMessages: Message[] = [
  {
    id: "1",
    sender: "Alex Smith",
    content: "Just finished the data preprocessing. Ready for model training!",
    timestamp: "10:30 AM",
  },
  {
    id: "2",
    sender: "Jane Doe",
    content: "Great work! I'll start the training pipeline this afternoon.",
    timestamp: "10:45 AM",
  },
  {
    id: "3",
    sender: "EduAssist AI",
    content:
      "📊 Project Update: Based on your current progress, you're on track to complete 2 days ahead of schedule. Consider allocating extra time for the results analysis phase.",
    timestamp: "11:00 AM",
    isAI: true,
  },
  {
    id: "4",
    sender: "Sam Wilson",
    content: "I've drafted the introduction section. Can someone review it?",
    timestamp: "11:15 AM",
  },
]

export function CollaborationHub() {
  const [projects] = useState<Project[]>(mockProjects)
  const [selectedProject, setSelectedProject] = useState<Project>(mockProjects[0])
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [newMessage, setNewMessage] = useState("")
  const [isAIThinking, setIsAIThinking] = useState(false)
  const [showNewProject, setShowNewProject] = useState(false)

  const sendMessage = async () => {
    if (!newMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: "Jane Doe",
      content: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }

    setMessages([...messages, userMessage])
    setNewMessage("")

    // Simulate AI response for questions
    if (newMessage.includes("?") || newMessage.toLowerCase().includes("help")) {
      setIsAIThinking(true)
      await new Promise((resolve) => setTimeout(resolve, 1500))

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: "EduAssist AI",
        content:
          "🤖 Based on your project timeline, I recommend prioritizing the model implementation task. Would you like me to suggest a detailed breakdown of sub-tasks?",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        isAI: true,
      }

      setMessages((prev) => [...prev, aiMessage])
      setIsAIThinking(false)
    }
  }

  const statusIcons = {
    todo: Circle,
    "in-progress": AlertCircle,
    done: CheckCircle2,
  }

  const statusColors = {
    todo: "text-muted-foreground",
    "in-progress": "text-yellow-500",
    done: "text-green-500",
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Project Collaboration Hub
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Work together on group projects with AI-powered assistance
          </p>
        </div>
        <Dialog open={showNewProject} onOpenChange={setShowNewProject}>
          <DialogTrigger asChild>
            <Button className="min-h-[44px] gradient-bg hover:opacity-90">
              <Plus className="h-4 w-4 mr-2" />
              New Project
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Create New Project</DialogTitle>
              <DialogDescription>Set up a new collaborative project</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label>Project Name</Label>
                <Input placeholder="Enter project name..." className="min-h-[44px]" />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea placeholder="Describe your project..." />
              </div>
              <div className="space-y-2">
                <Label>Due Date</Label>
                <Input type="date" className="min-h-[44px]" />
              </div>
              <Button className="w-full min-h-[44px] gradient-bg" onClick={() => setShowNewProject(false)}>
                Create Project
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Projects List */}
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Your Projects</CardTitle>
            <CardDescription>{projects.length} active projects</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {projects.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className={cn(
                  "p-4 rounded-lg cursor-pointer transition-all",
                  selectedProject.id === project.id
                    ? "bg-primary/10 border border-primary/30"
                    : "bg-secondary hover:bg-secondary/80",
                )}
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium text-sm line-clamp-1">{project.name}</h3>
                  <Badge variant="outline" className="text-xs shrink-0 ml-2">
                    {project.progress}%
                  </Badge>
                </div>
                <Progress value={project.progress} className="h-1.5 mb-3" />
                <div className="flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {project.members.slice(0, 3).map((member) => (
                      <Avatar key={member.id} className="h-6 w-6 border-2 border-background">
                        <AvatarImage src={`/.jpg?height=24&width=24&query=${member.name}`} />
                        <AvatarFallback className="text-xs gradient-bg text-white">
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                    {project.members.length > 3 && (
                      <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center text-xs border-2 border-background">
                        +{project.members.length - 3}
                      </div>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {project.dueDate}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Project Details */}
        <Card className="border-border/50 lg:col-span-2">
          <Tabs defaultValue="tasks" className="h-full flex flex-col">
            <CardHeader className="pb-3">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <CardTitle className="text-base">{selectedProject.name}</CardTitle>
                  <CardDescription>{selectedProject.description}</CardDescription>
                </div>
                <TabsList>
                  <TabsTrigger value="tasks" className="min-h-[44px]">
                    <FileText className="h-4 w-4 mr-2" />
                    Tasks
                  </TabsTrigger>
                  <TabsTrigger value="chat" className="min-h-[44px]">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Chat
                  </TabsTrigger>
                </TabsList>
              </div>
            </CardHeader>

            <CardContent className="flex-1">
              <TabsContent value="tasks" className="mt-0 space-y-4">
                {/* Team Members */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">Team</span>
                    <div className="flex -space-x-2">
                      {selectedProject.members.map((member) => (
                        <Avatar
                          key={member.id}
                          className="h-8 w-8 border-2 border-background"
                          title={`${member.name} - ${member.role}`}
                        >
                          <AvatarImage src={`/.jpg?height=32&width=32&query=${member.name}`} />
                          <AvatarFallback className="text-xs gradient-bg text-white">
                            {member.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="min-h-[44px] bg-transparent">
                    <UserPlus className="h-4 w-4 mr-2" />
                    Invite
                  </Button>
                </div>

                {/* Tasks */}
                <div className="space-y-2">
                  {selectedProject.tasks.map((task) => {
                    const StatusIcon = statusIcons[task.status]
                    return (
                      <div key={task.id} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                        <StatusIcon className={cn("h-5 w-5 shrink-0", statusColors[task.status])} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{task.title}</p>
                          <p className="text-xs text-muted-foreground">Assigned to {task.assignee}</p>
                        </div>
                        <Badge
                          variant="outline"
                          className={cn(
                            "capitalize shrink-0",
                            task.status === "done" && "border-green-500/50 text-green-500",
                            task.status === "in-progress" && "border-yellow-500/50 text-yellow-500",
                          )}
                        >
                          {task.status.replace("-", " ")}
                        </Badge>
                        <Button variant="ghost" size="icon" className="min-h-[44px] min-w-[44px]">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    )
                  })}
                </div>

                <Button variant="outline" className="w-full min-h-[44px] bg-transparent">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Task
                </Button>
              </TabsContent>

              <TabsContent value="chat" className="mt-0 h-[400px] flex flex-col">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
                  {messages.map((message) => (
                    <div key={message.id} className="flex gap-3">
                      <Avatar className="h-8 w-8 shrink-0">
                        {message.isAI ? (
                          <div className="h-full w-full gradient-bg flex items-center justify-center">
                            <Sparkles className="h-4 w-4 text-white" />
                          </div>
                        ) : (
                          <>
                            <AvatarImage
                              src={`/.jpg?height=32&width=32&query=${message.sender}`}
                            />
                            <AvatarFallback className="text-xs">
                              {message.sender
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </>
                        )}
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={cn("text-sm font-medium", message.isAI && "text-primary")}>
                            {message.sender}
                          </span>
                          <span className="text-xs text-muted-foreground">{message.timestamp}</span>
                        </div>
                        <p
                          className={cn(
                            "text-sm p-3 rounded-lg",
                            message.isAI ? "bg-primary/10 border border-primary/20" : "bg-secondary",
                          )}
                        >
                          {message.content}
                        </p>
                      </div>
                    </div>
                  ))}
                  {isAIThinking && (
                    <div className="flex gap-3">
                      <Avatar className="h-8 w-8 shrink-0">
                        <div className="h-full w-full gradient-bg flex items-center justify-center">
                          <Sparkles className="h-4 w-4 text-white" />
                        </div>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium text-primary">EduAssist AI</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Thinking...
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Message Input */}
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" className="min-h-[44px] min-w-[44px] shrink-0 bg-transparent">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    placeholder="Type a message... (Ask AI for help!)"
                    className="min-h-[44px]"
                  />
                  <Button
                    onClick={sendMessage}
                    disabled={!newMessage.trim()}
                    className="min-h-[44px] min-w-[44px] gradient-bg hover:opacity-90"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </TabsContent>
            </CardContent>
          </Tabs>
        </Card>
      </div>
    </div>
  )
}
