import { Chart } from "@/components/ui/chart"
// Tree type emojis mapping
const TREE_EMOJIS = {
  olive: "🫒",
  palm: "🌴",
  apple: "🍎",
  orange: "🍊",
}

// Chart instances
let barChartInstance = null
let pieChartInstance = null

// Form elements
const landAreaInput = document.getElementById("landArea")
const treeTypeSelect = document.getElementById("treeType")
const distanceInput = document.getElementById("distance")
const irrigationsInput = document.getElementById("irrigations")
const waterInput = document.getElementById("water")
const fertilizerInput = document.getElementById("fertilizer")
const calculateBtn = document.getElementById("calculateBtn")

// Result elements
const resultsContainer = document.getElementById("resultsContainer")
const emptyState = document.getElementById("emptyState")

// Event listeners
calculateBtn.addEventListener("click", handleCalculate)

// Form inputs clear errors on change
;[landAreaInput, distanceInput, irrigationsInput, waterInput, fertilizerInput].forEach((input) => {
  input.addEventListener("change", () => clearError(input.id))
})

function clearError(fieldId) {
  const errorElement = document.getElementById(fieldId + "Error")
  if (errorElement) {
    errorElement.textContent = ""
  }
}

function showError(fieldId, message) {
  const errorElement = document.getElementById(fieldId + "Error")
  if (errorElement) {
    errorElement.textContent = message
  }
}

function validateForm() {
  let isValid = true

  const landArea = Number.parseFloat(landAreaInput.value)
  if (isNaN(landArea) || landArea <= 0) {
    showError("landArea", "Land area must be greater than 0")
    isValid = false
  }

  const distance = Number.parseFloat(distanceInput.value)
  if (isNaN(distance) || distance <= 0) {
    showError("distance", "Distance must be greater than 0")
    isValid = false
  }

  const irrigations = Number.parseFloat(irrigationsInput.value)
  if (isNaN(irrigations) || irrigations <= 0) {
    showError("irrigations", "Irrigations must be greater than 0")
    isValid = false
  }

  const waterPerTree = Number.parseFloat(waterInput.value)
  if (isNaN(waterPerTree) || waterPerTree < 0) {
    showError("water", "Water amount cannot be negative")
    isValid = false
  }

  const fertilizer = Number.parseFloat(fertilizerInput.value)
  if (isNaN(fertilizer) || fertilizer < 0) {
    showError("fertilizer", "Fertilizer amount cannot be negative")
    isValid = false
  }

  return isValid
}

function handleCalculate() {
  if (!validateForm()) return

  const landArea = Number.parseFloat(landAreaInput.value)
  const treeType = treeTypeSelect.value
  const distanceBetweenTrees = Number.parseFloat(distanceInput.value)
  const irrigationsPerMonth = Number.parseFloat(irrigationsInput.value)
  const waterPerTree = Number.parseFloat(waterInput.value)
  const fertilizerPerYear = Number.parseFloat(fertilizerInput.value)

  // Calculate results
  const landAreaSqMeters = landArea * 10000 // 1 hectare = 10000 m²
  const treeSpacingSqMeters = distanceBetweenTrees * distanceBetweenTrees
  const treesPerHectare = Math.floor(10000 / treeSpacingSqMeters)
  const totalTrees = Math.floor(landArea * treesPerHectare)
  const totalWaterPerMonth = totalTrees * waterPerTree * irrigationsPerMonth
  const totalFertilizerPerYear = totalTrees * fertilizerPerYear

  const results = {
    treesPerHectare,
    totalTrees,
    totalWaterPerMonth,
    totalFertilizerPerYear,
  }

  displayResults(results, landArea, treeType)
}

function displayResults(results, landArea, treeType) {
  const treeEmoji = TREE_EMOJIS[treeType] || "🌳"

  // Update summary cards
  document.getElementById("treesPerHectareValue").textContent = results.treesPerHectare.toLocaleString()
  document.getElementById("totalTreesValue").textContent = results.totalTrees.toLocaleString()
  document.getElementById("treeTypeIcon").textContent = treeEmoji
  document.getElementById("treeTypeUnit").textContent = `${treeEmoji} trees`
  document.getElementById("waterUsageValue").textContent = results.totalWaterPerMonth.toLocaleString()
  document.getElementById("fertilizerNeedValue").textContent = results.totalFertilizerPerYear.toLocaleString()

  // Update table
  document.getElementById("tableArea").textContent = `${landArea} hectares`
  document.getElementById("tableTreesPerHa").textContent = results.treesPerHectare
  document.getElementById("tableTotalTrees").textContent = results.totalTrees.toLocaleString()
  document.getElementById("tableMonthlyWater").textContent = `${results.totalWaterPerMonth.toLocaleString()} L`
  document.getElementById("tableAnnualFertilizer").textContent = `${results.totalFertilizerPerYear.toLocaleString()} kg`

  // Update charts
  updateCharts(results)

  // Show results, hide empty state
  resultsContainer.style.display = "block"
  emptyState.style.display = "none"
}

function updateCharts(results) {
  // Bar Chart Data
  const barChartData = {
    labels: ["Water (1000L)", "Fertilizer (100kg)"],
    datasets: [
      {
        label: "Resource Comparison",
        data: [Math.round(results.totalWaterPerMonth / 1000), Math.round(results.totalFertilizerPerYear / 100)],
        backgroundColor: "#EC4899",
        borderColor: "#EC4899",
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  }

  // Pie Chart Data
  const pieChartData = {
    labels: ["Water Usage", "Fertilizer (L eq.)"],
    datasets: [
      {
        data: [results.totalWaterPerMonth, results.totalFertilizerPerYear * 100],
        backgroundColor: ["#EF4444", "#FBBF24"],
        borderColor: ["#FCA5A5", "#FCD34D"],
        borderWidth: 2,
      },
    ],
  }

  // Destroy existing charts
  if (barChartInstance) barChartInstance.destroy()
  if (pieChartInstance) pieChartInstance.destroy()

  // Create Bar Chart
  const barCtx = document.getElementById("barChart").getContext("2d")
  barChartInstance = new Chart(barCtx, {
    type: "bar",
    data: barChartData,
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: false,
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            color: "rgba(0, 0, 0, 0.05)",
          },
        },
        x: {
          grid: {
            display: false,
          },
        },
      },
    },
  })

  // Create Pie Chart
  const pieCtx = document.getElementById("pieChart").getContext("2d")
  pieChartInstance = new Chart(pieCtx, {
    type: "doughnut",
    data: pieChartData,
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: "bottom",
        },
      },
    },
  })
}
