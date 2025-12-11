"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Code2,
  Play,
  Download,
  Copy,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Lightbulb,
  Loader2,
  RefreshCw,
  Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"

const sampleCode = `def fibonacci(n):
    if n <= 1:
        return n
    else:
        return fibonacci(n-1) + fibonacci(n-2)

# This could be optimized
result = fibonacci(40)
print(result)`

interface AnalysisResult {
  complexity: {
    time: string
    space: string
    score: number
  }
  issues: Array<{
    type: "error" | "warning" | "suggestion"
    line: number
    message: string
    fix?: string
  }>
  suggestions: string[]
  optimizedCode?: string
}

const mockAnalysis: AnalysisResult = {
  complexity: {
    time: "O(2^n)",
    space: "O(n)",
    score: 35,
  },
  issues: [
    {
      type: "warning",
      line: 5,
      message: "Recursive implementation without memoization causes exponential time complexity",
      fix: "Use dynamic programming or memoization to cache computed values",
    },
    {
      type: "suggestion",
      line: 8,
      message: "Consider using a generator for large sequences",
    },
    {
      type: "error",
      line: 8,
      message: "fibonacci(40) will cause significant performance issues",
      fix: "Use iterative approach or limit input size",
    },
  ],
  suggestions: [
    "Implement memoization using @lru_cache decorator",
    "Consider iterative approach for better performance",
    "Add input validation for negative numbers",
    "Use type hints for better code documentation",
  ],
  optimizedCode: `from functools import lru_cache

@lru_cache(maxsize=None)
def fibonacci(n: int) -> int:
    """Calculate nth Fibonacci number with memoization."""
    if n < 0:
        raise ValueError("Input must be non-negative")
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

# Now runs efficiently
result = fibonacci(40)
print(result)`,
}

export function CodeAnalyzer() {
  const [code, setCode] = useState(sampleCode)
  const [language, setLanguage] = useState("python")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const analyzeCode = async () => {
    if (!code.trim()) {
      setError("Please enter some code to analyze")
      return
    }

    setIsAnalyzing(true)
    setError(null)
    setAnalysis(null)

    // Simulate AI analysis
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Randomly simulate error for demo
    if (Math.random() < 0.1) {
      setError("Analysis failed. Please try again.")
      setIsAnalyzing(false)
      return
    }

    setAnalysis(mockAnalysis)
    setIsAnalyzing(false)
  }

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const exportAnalysis = () => {
    if (!analysis) return

    const content = `
CODE ANALYSIS REPORT
====================

Original Code:
${code}

Time Complexity: ${analysis.complexity.time}
Space Complexity: ${analysis.complexity.space}
Performance Score: ${analysis.complexity.score}/100

Issues Found:
${analysis.issues.map((i) => `- [${i.type.toUpperCase()}] Line ${i.line}: ${i.message}`).join("\n")}

Suggestions:
${analysis.suggestions.map((s) => `- ${s}`).join("\n")}

${analysis.optimizedCode ? `\nOptimized Code:\n${analysis.optimizedCode}` : ""}
    `.trim()

    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "code-analysis-report.txt"
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Code2 className="h-5 w-5 text-primary" />
            Code Intelligence Analyzer
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Analyze your code for performance, bugs, and best practices
          </p>
        </div>
        <Select value={language} onValueChange={setLanguage}>
          <SelectTrigger className="w-full sm:w-40 min-h-[44px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="python">Python</SelectItem>
            <SelectItem value="javascript">JavaScript</SelectItem>
            <SelectItem value="typescript">TypeScript</SelectItem>
            <SelectItem value="java">Java</SelectItem>
            <SelectItem value="cpp">C++</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Code Input */}
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Input Code</CardTitle>
            <CardDescription>Paste your code below for AI analysis</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Paste your code here..."
              className="min-h-[300px] font-mono text-sm resize-none"
            />
            {error && (
              <div className="flex items-center gap-2 text-destructive text-sm">
                <XCircle className="h-4 w-4" />
                {error}
              </div>
            )}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={analyzeCode}
                disabled={isAnalyzing}
                className="flex-1 min-h-[44px] gradient-bg hover:opacity-90"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 mr-2" />
                    Analyze Code
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setCode("")
                  setAnalysis(null)
                  setError(null)
                }}
                className="min-h-[44px]"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Clear
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Analysis Results */}
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">Analysis Results</CardTitle>
                <CardDescription>AI-powered code insights</CardDescription>
              </div>
              {analysis && (
                <Button variant="outline" size="sm" onClick={exportAnalysis} className="min-h-[44px] bg-transparent">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {!analysis && !isAnalyzing && (
              <div className="flex flex-col items-center justify-center h-[300px] text-center">
                <Sparkles className="h-12 w-12 text-muted-foreground/50 mb-4" />
                <p className="text-muted-foreground">Click "Analyze Code" to get AI-powered insights</p>
              </div>
            )}

            {isAnalyzing && (
              <div className="flex flex-col items-center justify-center h-[300px]">
                <div className="relative">
                  <div className="h-16 w-16 rounded-full border-4 border-primary/30 border-t-primary animate-spin" />
                  <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-6 w-6 text-primary" />
                </div>
                <p className="mt-4 text-muted-foreground">Analyzing your code...</p>
              </div>
            )}

            {analysis && (
              <Tabs defaultValue="overview" className="space-y-4">
                <TabsList className="w-full grid grid-cols-3">
                  <TabsTrigger value="overview" className="min-h-[44px]">
                    Overview
                  </TabsTrigger>
                  <TabsTrigger value="issues" className="min-h-[44px]">
                    Issues ({analysis.issues.length})
                  </TabsTrigger>
                  <TabsTrigger value="optimized" className="min-h-[44px]">
                    Optimized
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 rounded-lg bg-secondary text-center">
                      <p className="text-xs text-muted-foreground">Time</p>
                      <p className="font-mono font-bold">{analysis.complexity.time}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-secondary text-center">
                      <p className="text-xs text-muted-foreground">Space</p>
                      <p className="font-mono font-bold">{analysis.complexity.space}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-secondary text-center">
                      <p className="text-xs text-muted-foreground">Score</p>
                      <p
                        className={cn(
                          "font-bold",
                          analysis.complexity.score >= 70
                            ? "text-green-500"
                            : analysis.complexity.score >= 40
                              ? "text-yellow-500"
                              : "text-red-500",
                        )}
                      >
                        {analysis.complexity.score}/100
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2 flex items-center gap-2">
                      <Lightbulb className="h-4 w-4 text-yellow-500" />
                      AI Suggestions
                    </h4>
                    <ul className="space-y-2">
                      {analysis.suggestions.map((suggestion, i) => (
                        <li key={i} className="text-sm text-muted-foreground pl-4 border-l-2 border-primary/50">
                          {suggestion}
                        </li>
                      ))}
                    </ul>
                  </div>
                </TabsContent>

                <TabsContent value="issues" className="space-y-3">
                  {analysis.issues.map((issue, i) => (
                    <div
                      key={i}
                      className={cn(
                        "p-3 rounded-lg border",
                        issue.type === "error"
                          ? "border-red-500/50 bg-red-500/10"
                          : issue.type === "warning"
                            ? "border-yellow-500/50 bg-yellow-500/10"
                            : "border-blue-500/50 bg-blue-500/10",
                      )}
                    >
                      <div className="flex items-start gap-2">
                        {issue.type === "error" ? (
                          <XCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                        ) : issue.type === "warning" ? (
                          <AlertTriangle className="h-4 w-4 text-yellow-500 shrink-0 mt-0.5" />
                        ) : (
                          <Lightbulb className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="secondary" className="text-xs">
                              Line {issue.line}
                            </Badge>
                            <span className="text-xs capitalize text-muted-foreground">{issue.type}</span>
                          </div>
                          <p className="text-sm">{issue.message}</p>
                          {issue.fix && <p className="text-xs text-muted-foreground mt-1">💡 Fix: {issue.fix}</p>}
                        </div>
                      </div>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="optimized" className="space-y-3">
                  {analysis.optimizedCode && (
                    <>
                      <div className="flex justify-end">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => copyToClipboard(analysis.optimizedCode!)}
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
                              Copy Code
                            </>
                          )}
                        </Button>
                      </div>
                      <pre className="p-4 rounded-lg bg-secondary overflow-x-auto text-sm font-mono">
                        <code>{analysis.optimizedCode}</code>
                      </pre>
                    </>
                  )}
                </TabsContent>
              </Tabs>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
