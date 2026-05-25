"use client"

import { useState } from "react"
import { MathJaxContext } from "better-react-mathjax"
import { Header } from "@/components/header"
import { MathDiscussion } from "@/components/math-discussion"
import { WorkedExamples } from "@/components/worked-examples"
import { Calculator } from "@/components/calculator"

const mathJaxConfig = {
  loader: { load: ["[tex]/ams"] },
  tex: {
    packages: { "[+]": ["ams"] },
    inlineMath: [["$", "$"]],
    displayMath: [["$$", "$$"]],
  },
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<"discussion" | "examples" | "calculator">("discussion")

  return (
    <MathJaxContext config={mathJaxConfig}>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8 max-w-5xl">
          {/* Navigation Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 border-b border-border pb-4">
            <button
              onClick={() => setActiveTab("discussion")}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === "discussion"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              Mathematical Discussion
            </button>
            <button
              onClick={() => setActiveTab("examples")}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === "examples"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              Worked Examples
            </button>
            <button
              onClick={() => setActiveTab("calculator")}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === "calculator"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              Interactive Calculator
            </button>
          </div>

          {/* Content */}
          {activeTab === "discussion" && <MathDiscussion />}
          {activeTab === "examples" && <WorkedExamples />}
          {activeTab === "calculator" && <Calculator />}
        </main>

        <footer className="border-t border-border py-6 mt-12">
          <div className="container mx-auto px-4 text-center text-muted-foreground">
            <p>Numerical Methods Online Calculator - Composite Simpson&apos;s 3/8 Rule</p>
            <p className="text-sm mt-2">PIT Project - Numerical Methods</p>
          </div>
        </footer>
      </div>
    </MathJaxContext>
  )
}
