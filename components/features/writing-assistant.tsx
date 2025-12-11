"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import {
  PenLine,
  Sparkles,
  Loader2,
  Copy,
  CheckCircle2,
  Download,
  RefreshCw,
  FileText,
  MessageSquare,
  ListChecks,
  Wand2,
} from "lucide-react"
import { cn } from "@/lib/utils"

type AssistMode = "improve" | "summarize" | "expand" | "grammar" | "tone"

interface SuggestionResult {
  original: string
  improved: string
  changes: Array<{
    type: "grammar" | "style" | "clarity" | "tone"
    original: string
    suggestion: string
    reason: string
  }>
  stats: {
    readability: number
    wordCount: number
    sentenceCount: number
    avgSentenceLength: number
  }
}

const sampleText = `Technology has changed our lives in many ways. It has made communication easier and more efficient. People can now talk to each other from anywhere in the world. This is very important for business and personal relationships.

The internet has also changed how we learn. Students can access information from anywhere. Online courses make education more accessible. However, some people think that too much screen time is bad.`

const mockResult: SuggestionResult = {
  original: sampleText,
  improved: `Technology has fundamentally transformed modern society, revolutionizing how we communicate and connect across vast distances. The advent of digital communication tools has enabled instantaneous global connectivity, fostering both business relationships and personal connections that transcend geographical boundaries.

Furthermore, the internet has democratized access to knowledge, empowering students and lifelong learners to explore information from virtually any location. Online learning platforms have dismantled traditional barriers to education, making quality instruction accessible to diverse populations. Nevertheless, ongoing debates persist regarding the potential cognitive and social impacts of excessive screen exposure, warranting thoughtful consideration of how we integrate technology into our daily lives.`,
  changes: [
    {
      type: "style",
      original: "Technology has changed our lives in many ways",
      suggestion: "Technology has fundamentally transformed modern society",
      reason: "More impactful opening with stronger verb choice",
    },
    {
      type: "clarity",
      original: "It has made communication easier and more efficient",
      suggestion: "revolutionizing how we communicate and connect",
      reason: "More specific and vivid description",
    },
    {
      type: "tone",
      original: "This is very important",
      suggestion: "fostering both business relationships and personal connections",
      reason: "Academic tone with concrete examples",
    },
    {
      type: "grammar",
      original: "some people think that too much screen time is bad",
      suggestion: "ongoing debates persist regarding the potential cognitive and social impacts",
      reason: "More formal academic phrasing",
    },
  ],
  stats: {
    readability: 72,
    wordCount: 156,
    sentenceCount: 8,
    avgSentenceLength: 19.5,
  },
}

export function WritingAssistant() {
  const [text, setText] = useState(sampleText)
  const [mode, setMode] = useState<AssistMode>("improve")
  const [tone, setTone] = useState("academic")
  const [formality, setFormality] = useState([70])
  const [isProcessing, setIsProcessing] = useState(false)
  const [result, setResult] = useState<SuggestionResult | null>(null)
  const [copied, setCopied] = useState(false)
  const [activeTab, setActiveTab] = useState("editor")

  const processText = async () => {
    if (!text.trim()) return

    setIsProcessing(true)
    setResult(null)

    await new Promise((resolve) => setTimeout(resolve, 2500))

    setResult(mockResult)
    setIsProcessing(false)
    setActiveTab("result")
  }

  const copyToClipboard = async (content: string) => {
    await navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const exportResult = () => {
    if (!result) return

    const content = `
WRITING ASSISTANT REPORT
========================

Mode: ${mode.toUpperCase()}
Tone: ${tone}

ORIGINAL TEXT:
${result.original}

IMPROVED TEXT:
${result.improved}

CHANGES MADE:
${result.changes.map((c) => `[${c.type.toUpperCase()}]\nOriginal: "${c.original}"\nSuggestion: "${c.suggestion}"\nReason: ${c.reason}`).join("\n\n")}

STATISTICS:
- Readability Score: ${result.stats.readability}/100
- Word Count: ${result.stats.wordCount}
- Sentences: ${result.stats.sentenceCount}
- Avg. Sentence Length: ${result.stats.avgSentenceLength} words
    `.trim()

    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "writing-assistant-report.txt"
    a.click()
    URL.revokeObjectURL(url)
  }

  const modeOptions = [
    { value: "improve", label: "Improve Writing", icon: Wand2 },
    { value: "summarize", label: "Summarize", icon: FileText },
    { value: "expand", label: "Expand Ideas", icon: MessageSquare },
    { value: "grammar", label: "Fix Grammar", icon: ListChecks },
    { value: "tone", label: "Change Tone", icon: PenLine },
  ]

  const changeTypeColors = {
    grammar: "bg-red-500/20 text-red-400",
    style: "bg-purple-500/20 text-purple-400",
    clarity: "bg-blue-500/20 text-blue-400",
    tone: "bg-green-500/20 text-green-400",
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <PenLine className="h-5 w-5 text-primary" />
          Real-time Writing Assistant
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Enhance your writing with AI-powered suggestions and improvements
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="w-full grid grid-cols-2">
          <TabsTrigger value="editor" className="min-h-[44px]">
            <PenLine className="h-4 w-4 mr-2" />
            Editor
          </TabsTrigger>
          <TabsTrigger value="result" className="min-h-[44px]" disabled={!result}>
            <Sparkles className="h-4 w-4 mr-2" />
            Results
          </TabsTrigger>
        </TabsList>

        <TabsContent value="editor" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Settings */}
            <Card className="border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Settings</CardTitle>
                <CardDescription>Configure how AI processes your text</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label>Assistance Mode</Label>
                  <div className="grid grid-cols-1 gap-2">
                    {modeOptions.map((option) => (
                      <Button
                        key={option.value}
                        variant={mode === option.value ? "default" : "outline"}
                        className={cn("justify-start min-h-[44px]", mode === option.value && "gradient-bg")}
                        onClick={() => setMode(option.value as AssistMode)}
                      >
                        <option.icon className="h-4 w-4 mr-2" />
                        {option.label}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>Target Tone</Label>
                  <Select value={tone} onValueChange={setTone}>
                    <SelectTrigger className="min-h-[44px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="academic">Academic</SelectItem>
                      <SelectItem value="professional">Professional</SelectItem>
                      <SelectItem value="casual">Casual</SelectItem>
                      <SelectItem value="persuasive">Persuasive</SelectItem>
                      <SelectItem value="creative">Creative</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <Label>Formality Level</Label>
                    <span className="text-sm text-muted-foreground">{formality[0]}%</span>
                  </div>
                  <Slider value={formality} onValueChange={setFormality} max={100} step={10} className="py-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Casual</span>
                    <span>Formal</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Text Editor */}
            <Card className="border-border/50 lg:col-span-2">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Your Text</CardTitle>
                <CardDescription>Enter or paste the text you want to improve</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Start writing or paste your text here..."
                  className="min-h-[300px] resize-none"
                />
                <div className="flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center">
                  <div className="text-sm text-muted-foreground">
                    {text.split(/\s+/).filter(Boolean).length} words • {text.split(/[.!?]+/).filter(Boolean).length}{" "}
                    sentences
                  </div>
                  <div className="flex gap-3 w-full sm:w-auto">
                    <Button
                      variant="outline"
                      onClick={() => setText("")}
                      className="flex-1 sm:flex-initial min-h-[44px]"
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Clear
                    </Button>
                    <Button
                      onClick={processText}
                      disabled={isProcessing || !text.trim()}
                      className="flex-1 sm:flex-initial min-h-[44px] gradient-bg hover:opacity-90"
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4 mr-2" />
                          Enhance Text
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="result" className="space-y-6">
          {result && (
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Improved Text */}
              <Card className="border-border/50">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-base">Enhanced Text</CardTitle>
                      <CardDescription>AI-improved version of your writing</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(result.improved)}
                        className="min-h-[44px]"
                      >
                        {copied ? (
                          <>
                            <CheckCircle2 className="h-4 w-4 mr-2 text-green-500" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4 mr-2" />
                            Copy
                          </>
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={exportResult}
                        className="min-h-[44px] bg-transparent"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="p-4 rounded-lg bg-secondary/50 text-sm leading-relaxed whitespace-pre-wrap">
                    {result.improved}
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                    <div className="p-3 rounded-lg bg-secondary text-center">
                      <p className="text-xs text-muted-foreground">Readability</p>
                      <p className="font-bold text-primary">{result.stats.readability}/100</p>
                    </div>
                    <div className="p-3 rounded-lg bg-secondary text-center">
                      <p className="text-xs text-muted-foreground">Words</p>
                      <p className="font-bold">{result.stats.wordCount}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-secondary text-center">
                      <p className="text-xs text-muted-foreground">Sentences</p>
                      <p className="font-bold">{result.stats.sentenceCount}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-secondary text-center">
                      <p className="text-xs text-muted-foreground">Avg. Length</p>
                      <p className="font-bold">{result.stats.avgSentenceLength}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Changes */}
              <Card className="border-border/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Changes Made</CardTitle>
                  <CardDescription>Detailed breakdown of improvements</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                    {result.changes.map((change, i) => (
                      <div key={i} className="p-4 rounded-lg bg-secondary/50 space-y-2">
                        <Badge className={cn("uppercase text-xs", changeTypeColors[change.type])}>{change.type}</Badge>
                        <div className="space-y-1">
                          <p className="text-sm">
                            <span className="text-muted-foreground">Original: </span>
                            <span className="line-through opacity-60">"{change.original}"</span>
                          </p>
                          <p className="text-sm">
                            <span className="text-muted-foreground">Suggestion: </span>
                            <span className="text-primary">"{change.suggestion}"</span>
                          </p>
                        </div>
                        <p className="text-xs text-muted-foreground italic">💡 {change.reason}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
