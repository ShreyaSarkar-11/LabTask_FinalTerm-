import { useStudents } from "./StudentContext"

export default function SearchBar() {
    const { query, setQuery } = useStudents()
    return (
        <label className="searchBar">
            Search students
            <input
                type="search"
                placeholder="Search by name or major"
                value={query}
                onChange={event => setQuery(event.target.value)}
            />
        </label>
    )
}
