import { useStudents } from "./StudentContext"

const sortOptions = [
    { value: "default", label: "Default" },
    { value: "name", label: "Name (A–Z)" },
    { value: "gpa", label: "GPA (high to low)" }
] as const

export type SortOrder = typeof sortOptions[number]["value"]

export default function SortControls() {
    const { sortOrder, setSortOrder } = useStudents()
    return (
        <fieldset className="sortControls">
            <legend>Sort by</legend>
            <div className="sortButtons">
                {sortOptions.map(option => (
                    <button
                        key={option.value}
                        type="button"
                        aria-pressed={sortOrder === option.value}
                        onClick={() => setSortOrder(option.value)}
                    >
                        {option.label}
                    </button>
                ))}
            </div>
        </fieldset>
    )
}
