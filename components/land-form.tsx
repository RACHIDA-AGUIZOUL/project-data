"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card } from "@/components/ui/card"

const TREE_TYPES = [
  { value: "olive", label: "🫒 Olive" },
  { value: "palm", label: "🌴 Palm" },
  { value: "apple", label: "🍎 Apple" },
  { value: "orange", label: "🍊 Orange" },
]

interface FormData {
  landArea: number
  treeType: string
  distanceBetweenTrees: number
  irrigationsPerMonth: number
  waterPerTree: number
  fertilizerPerYear: number
}

interface LandFormProps {
  onCalculate: (data: FormData, results: any) => void
}

export default function LandForm({ onCalculate }: LandFormProps) {
  const [formData, setFormData] = useState<FormData>({
    landArea: 1,
    treeType: "olive",
    distanceBetweenTrees: 5,
    irrigationsPerMonth: 4,
    waterPerTree: 50,
    fertilizerPerYear: 5,
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (formData.landArea <= 0) newErrors.landArea = "Land area must be greater than 0"
    if (formData.distanceBetweenTrees <= 0) newErrors.distanceBetweenTrees = "Distance must be greater than 0"
    if (formData.irrigationsPerMonth <= 0) newErrors.irrigationsPerMonth = "Irrigations must be greater than 0"
    if (formData.waterPerTree < 0) newErrors.waterPerTree = "Water amount cannot be negative"
    if (formData.fertilizerPerYear < 0) newErrors.fertilizerPerYear = "Fertilizer amount cannot be negative"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const calculateResults = () => {
    if (!validateForm()) return

    const landAreaSqMeters = formData.landArea * 10000 // 1 hectare = 10000 m²
    const treeSpacingSqMeters = formData.distanceBetweenTrees * formData.distanceBetweenTrees
    const treesPerHectare = Math.floor(10000 / treeSpacingSqMeters)
    const totalTrees = Math.floor(formData.landArea * treesPerHectare)
    const totalWaterPerMonth = totalTrees * formData.waterPerTree * formData.irrigationsPerMonth
    const totalFertilizerPerYear = totalTrees * formData.fertilizerPerYear

    const results = {
      treesPerHectare,
      totalTrees,
      totalWaterPerMonth,
      totalFertilizerPerYear,
    }

    onCalculate(formData, results)
  }

  const handleChange = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: field === "treeType" ? value : Number.parseFloat(value) || 0,
    }))
    // Clear error for this field
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  return (
    <Card className="p-6 border border-border bg-card shadow-lg">
      <h2 className="text-2xl font-bold text-foreground mb-6">Land Details</h2>

      <div className="space-y-5">
        {/* Land Area */}
        <div className="space-y-2">
          <Label htmlFor="landArea" className="text-sm font-medium">
            Land Area (hectares)
          </Label>
          <Input
            id="landArea"
            type="number"
            step="0.1"
            min="0"
            value={formData.landArea}
            onChange={(e) => handleChange("landArea", e.target.value)}
            placeholder="Enter land area"
            className="bg-input text-foreground"
          />
          {errors.landArea && <p className="text-sm text-destructive">{errors.landArea}</p>}
        </div>

        {/* Tree Type */}
        <div className="space-y-2">
          <Label htmlFor="treeType" className="text-sm font-medium">
            Type of Tree
          </Label>
          <Select value={formData.treeType} onValueChange={(value) => handleChange("treeType", value)}>
            <SelectTrigger id="treeType" className="bg-input text-foreground">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TREE_TYPES.map((tree) => (
                <SelectItem key={tree.value} value={tree.value}>
                  {tree.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Distance Between Trees */}
        <div className="space-y-2">
          <Label htmlFor="distance" className="text-sm font-medium">
            Distance Between Trees (meters)
          </Label>
          <Input
            id="distance"
            type="number"
            step="0.5"
            min="0"
            value={formData.distanceBetweenTrees}
            onChange={(e) => handleChange("distanceBetweenTrees", e.target.value)}
            placeholder="Enter distance"
            className="bg-input text-foreground"
          />
          {errors.distanceBetweenTrees && <p className="text-sm text-destructive">{errors.distanceBetweenTrees}</p>}
        </div>

        {/* Irrigations Per Month */}
        <div className="space-y-2">
          <Label htmlFor="irrigations" className="text-sm font-medium">
            Irrigations Per Month
          </Label>
          <Input
            id="irrigations"
            type="number"
            min="0"
            value={formData.irrigationsPerMonth}
            onChange={(e) => handleChange("irrigationsPerMonth", e.target.value)}
            placeholder="Enter number of irrigations"
            className="bg-input text-foreground"
          />
          {errors.irrigationsPerMonth && <p className="text-sm text-destructive">{errors.irrigationsPerMonth}</p>}
        </div>

        {/* Water Per Tree Per Irrigation */}
        <div className="space-y-2">
          <Label htmlFor="water" className="text-sm font-medium">
            Water Per Tree Per Irrigation (liters)
          </Label>
          <Input
            id="water"
            type="number"
            step="5"
            min="0"
            value={formData.waterPerTree}
            onChange={(e) => handleChange("waterPerTree", e.target.value)}
            placeholder="Enter water amount"
            className="bg-input text-foreground"
          />
          {errors.waterPerTree && <p className="text-sm text-destructive">{errors.waterPerTree}</p>}
        </div>

        {/* Fertilizer Per Year */}
        <div className="space-y-2">
          <Label htmlFor="fertilizer" className="text-sm font-medium">
            Fertilizer Per Tree Per Year (kg)
          </Label>
          <Input
            id="fertilizer"
            type="number"
            step="0.5"
            min="0"
            value={formData.fertilizerPerYear}
            onChange={(e) => handleChange("fertilizerPerYear", e.target.value)}
            placeholder="Enter fertilizer amount"
            className="bg-input text-foreground"
          />
          {errors.fertilizerPerYear && <p className="text-sm text-destructive">{errors.fertilizerPerYear}</p>}
        </div>

        {/* Calculate Button */}
        <Button
          onClick={calculateResults}
          className="w-full mt-6 bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-lg font-semibold rounded-lg transition-all duration-200 hover:shadow-lg"
        >
          Calculate Results
        </Button>
      </div>
    </Card>
  )
}
