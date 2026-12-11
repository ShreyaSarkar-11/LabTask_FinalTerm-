interface SearchBarProps {
    query: string
    onQueryChange: (query: string) => void
}

export default function SearchBar({ query, onQueryChange }: SearchBarProps) {
    return (
        <label className="searchBar">
            Search students
            <input
                type="search"
                placeholder="Search by name or major"
                value={query}
                onChange={event => onQueryChange(event.target.value)}
            />
        </label>
    )
}
