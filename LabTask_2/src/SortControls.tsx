const sortOptions = [
    { value: "default", label: "Default" },
    { value: "name", label: "Name (A–Z)" },
    { value: "gpa", label: "GPA (high to low)" }
] as const

export type SortOrder = typeof sortOptions[number]["value"]

interface SortControlsProps {
    value: SortOrder
    onChange: (value: SortOrder) => void
}

export default function SortControls({ value, onChange }: SortControlsProps) {
    return (
        <fieldset className="sortControls">
            <legend>Sort by</legend>
            <div className="sortButtons">
                {sortOptions.map(option => (
                    <button
                        key={option.value}
                        type="button"
                        aria-pressed={value === option.value}
                        onClick={() => onChange(option.value)}
                    >
                        {option.label}
                    </button>
                ))}
            </div>
        </fieldset>
    )
}
