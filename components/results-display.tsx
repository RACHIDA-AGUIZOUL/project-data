"use client"

import { Card } from "@/components/ui/card"
import ResultCard from "./result-card"
import ResultChart from "./result-chart"

interface ResultsDisplayProps {
  results: {
    treesPerHectare: number
    totalTrees: number
    totalWaterPerMonth: number
    totalFertilizerPerYear: number
  }
  formData: {
    landArea: number
    treeType: string
  }
}

const TREE_EMOJIS: Record<string, string> = {
  olive: "🫒",
  palm: "🌴",
  apple: "🍎",
  orange: "🍊",
}

export default function ResultsDisplay({ results, formData }: ResultsDisplayProps) {
  const treeEmoji = TREE_EMOJIS[formData.treeType] || "🌳"

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
        <ResultCard title="Trees Per Hectare" value={results.treesPerHectare} unit="trees/ha" icon="🌲" color="green" />
        <ResultCard
          title="Total Trees"
          value={results.totalTrees}
          unit={`${treeEmoji} trees`}
          icon={treeEmoji}
          color="green"
        />
        <ResultCard
          title="Monthly Water Usage"
          value={results.totalWaterPerMonth.toLocaleString()}
          unit="liters/month"
          icon="💧"
          color="blue"
        />
        <ResultCard
          title="Annual Fertilizer Need"
          value={results.totalFertilizerPerYear.toLocaleString()}
          unit="kg/year"
          icon="🌾"
          color="amber"
        />
      </div>

      {/* Charts Section */}
      <Card className="p-6 border border-border bg-card shadow-lg">
        <h3 className="text-xl font-bold text-foreground mb-6">Resource Usage Analysis</h3>
        <ResultChart results={results} />
      </Card>

      {/* Details Table */}
      <Card className="p-6 border border-border bg-card shadow-lg">
        <h3 className="text-xl font-bold text-foreground mb-4">Calculation Details</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground">Metric</th>
                <th className="text-right py-3 px-4 font-semibold text-foreground">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border hover:bg-muted/50">
                <td className="py-3 px-4 text-foreground">Land Area</td>
                <td className="text-right py-3 px-4 text-foreground">{formData.landArea} hectares</td>
              </tr>
              <tr className="border-b border-border hover:bg-muted/50">
                <td className="py-3 px-4 text-foreground">Trees Per Hectare</td>
                <td className="text-right py-3 px-4 text-foreground">{results.treesPerHectare}</td>
              </tr>
              <tr className="border-b border-border hover:bg-muted/50">
                <td className="py-3 px-4 text-foreground">Total Trees</td>
                <td className="text-right py-3 px-4 text-foreground">{results.totalTrees}</td>
              </tr>
              <tr className="border-b border-border hover:bg-muted/50">
                <td className="py-3 px-4 text-foreground">Monthly Water Usage</td>
                <td className="text-right py-3 px-4 text-foreground">
                  {results.totalWaterPerMonth.toLocaleString()} L
                </td>
              </tr>
              <tr className="hover:bg-muted/50">
                <td className="py-3 px-4 text-foreground">Annual Fertilizer Need</td>
                <td className="text-right py-3 px-4 text-foreground">
                  {results.totalFertilizerPerYear.toLocaleString()} kg
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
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
    </div>
  )
}
