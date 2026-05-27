    interface Props {
  step: number
  total: number
}

export default function ProgressBar({ step, total }: Props) {
  const percentage = (step / total) * 100

  return (
    <div className="mb-8">
      <div className="flex justify-between text-sm mb-2 text-zinc-300">
        <span>Progresso</span>
        <span>{Math.round(percentage)}%</span>
      </div>

      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-[#C60018] transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
