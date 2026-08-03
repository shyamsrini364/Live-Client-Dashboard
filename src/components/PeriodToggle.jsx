export default function PeriodToggle({ options, selected, onChange }) {
  return (
    <div
      role="tablist"
      aria-label="Reporting period"
      className="inline-flex items-center gap-1 rounded-full bg-[#f0efec] p-1"
    >
      {options.map((option) => {
        const isSelected = option.key === selected
        return (
          <button
            key={option.key}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onChange(option.key)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
              isSelected
                ? 'bg-accent-500 text-white shadow-sm'
                : 'text-ink-secondary hover:text-ink-primary'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
