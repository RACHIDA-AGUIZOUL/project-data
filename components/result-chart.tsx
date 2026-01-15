"use client"

import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface ResultChartProps {
  results: {
    treesPerHectare: number
    totalTrees: number
    totalWaterPerMonth: number
    totalFertilizerPerYear: number
  }
}

export default function ResultChart({ results }: ResultChartProps) {
  const barChartData = [
    {
      name: "Water (1000L)",
      value: Math.round(results.totalWaterPerMonth / 1000),
    },
    {
      name: "Fertilizer (100kg)",
      value: Math.round(results.totalFertilizerPerYear / 100),
    },
  ]

  const pieChartData = [
    { name: "Water Usage", value: results.totalWaterPerMonth },
    { name: "Fertilizer (L eq.)", value: results.totalFertilizerPerYear * 100 },
  ]

  const COLORS = ["#EF4444", "#FBBF24"]
  const barColor = "#EC4899"

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Bar Chart */}
      <div className="flex flex-col items-center">
        <h4 className="text-sm font-medium text-muted-foreground mb-4">Resource Comparison</h4>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barChartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
            <XAxis dataKey="name" stroke="hsl(var(--color-chart-3))" />
            <YAxis stroke="hsl(var(--color-chart-3))" />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--color-card))",
                border: "1px solid hsl(var(--color-border))",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "hsl(var(--color-foreground))" }}
            />
            <Bar dataKey="value" fill={barColor} radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart */}
      <div className="flex flex-col items-center">
        <h4 className="text-sm font-medium text-muted-foreground mb-4">Usage Distribution</h4>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieChartData}
              cx="50%"
              cy="50%"
              labelLine={true}
              label={({ name, value }) => `${name}: ${value.toLocaleString()}`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {COLORS.map((color, index) => (
                <Cell key={`cell-${index}`} fill={color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--color-card))",
                border: "1px solid hsl(var(--color-border))",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "hsl(var(--color-foreground))" }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
