"use client"

import { useState } from "react"
import LandForm from "@/components/land-form"
import ResultsDisplay from "@/components/results-display"

export default function Home() {
  const [results, setResults] = useState(null)
  const [formData, setFormData] = useState(null)

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-muted/30 py-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">🌱 Agriculture Land Planner</h1>
          <p className="text-lg text-muted-foreground">
            Calculate optimal tree placement, water consumption, and fertilizer needs
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <LandForm
              onCalculate={(data, result) => {
                setFormData(data)
                setResults(result)
              }}
            />
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2">
            {results ? (
              <ResultsDisplay results={results} formData={formData} />
            ) : (
              <div className="bg-card rounded-lg border border-border p-12 text-center">
                <p className="text-muted-foreground text-lg">
                  Fill in the form and click "Calculate" to see your land planning results
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        :global(.animate-fade-in) {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>
    </main>
  )
}
