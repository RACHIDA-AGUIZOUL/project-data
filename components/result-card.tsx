interface ResultCardProps {
  title: string
  value: number
  unit: string
  icon: string
  color: "green" | "blue" | "amber"
}

const colorStyles = {
  /* Updated color palette to custom agricultural colors */
  green:
    "bg-gradient-to-br from-[#C9E3CC] to-[#E8F5E0] dark:from-[#679436] dark:to-[#7AA95C] border-[#A4BD01] dark:border-[#7AA95C]",
  blue: "bg-gradient-to-br from-[#A4BD01]/10 to-[#7AA95C]/10 dark:from-[#A4BD01]/20 dark:to-[#7AA95C]/20 border-[#679436] dark:border-[#7AA95C]",
  amber:
    "bg-gradient-to-br from-[#7AA95C]/10 to-[#679436]/10 dark:from-[#679436]/20 dark:to-[#A4BD01]/20 border-[#C9E3CC] dark:border-[#679436]",
}

const textStyles = {
  green: "text-[#679436] dark:text-[#C9E3CC]",
  blue: "text-[#7AA95C] dark:text-[#A4BD01]",
  amber: "text-[#A4BD01] dark:text-[#7AA95C]",
}

export default function ResultCard({ title, value, unit, icon, color }: ResultCardProps) {
  return (
    <div className={`p-6 rounded-lg border ${colorStyles[color]} shadow-sm hover:shadow-md transition-shadow`}>
      <div className="flex items-start justify-between mb-4">
        <h4 className="text-sm font-medium text-muted-foreground">{title}</h4>
        <span className="text-2xl">{icon}</span>
      </div>
      <div className={`text-3xl font-bold ${textStyles[color]} mb-1`}>{value.toLocaleString()}</div>
      <p className="text-xs text-muted-foreground">{unit}</p>
    </div>
  )
}
