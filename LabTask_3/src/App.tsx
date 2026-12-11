import { useEffect } from "react"
import DashboardHeader from "./DashboardHeader"
import SearchBar from "./SearchBar"
import SortControls from "./SortControls"
import StatBadge from "./StatBadge"
import StudentCard from "./StudentCard"
import { useStudents } from "./StudentContext"
import AddStudentForm from "./AddStudentForm"
import "./App.css"

function App() {
    const { students, query, sortOrder } = useStudents()

    const isLoading = students === null
    const totalStudents = students?.length ?? 0
    const averageGpa = students?.length
        ? students.reduce((total, student) => total + student.gpa, 0) / students.length
        : null
    const searchTerm = query.trim().toLowerCase()
    const visibleStudents = (students ?? []).filter(({ name, major }) =>
        name.toLowerCase().includes(searchTerm) || major.toLowerCase().includes(searchTerm)
    )

    if (sortOrder === "name") {
        visibleStudents.sort((first, second) => first.name.localeCompare(second.name))
    } else if (sortOrder === "gpa") {
        visibleStudents.sort((first, second) => second.gpa - first.gpa)
    }

    const visibleCount = visibleStudents.length

    useEffect(() => {
        const previousTitle = document.title
        document.title = isLoading
            ? "Dashboard — Loading…"
            : `Dashboard — ${visibleCount} Student${visibleCount === 1 ? "" : "s"}`
        return () => { document.title = previousTitle }
    }, [isLoading, visibleCount])

    return (
        <>
            <DashboardHeader
                title="Student Dashboard"
                tagline="Student records and course enrollments"
            ></DashboardHeader>

            <main className="pageWidth">
                <section id="overview" aria-labelledby="overviewTitle">
                    <h2 id="overviewTitle">Overview</h2>
                    <dl className="overviewStats">
                        <StatBadge label="Total Students" value={isLoading ? "—" : totalStudents}></StatBadge>
                        <StatBadge label="Average GPA" value={averageGpa?.toFixed(2) ?? "—"}></StatBadge>
                    </dl>
                </section>

                <AddStudentForm />

                <section id="students" aria-labelledby="studentsTitle">
                    <h2 id="studentsTitle">Students</h2>
                    <div className="studentControls">
                        <SearchBar />
                        <SortControls />
                    </div>
                    {isLoading && (
                        <p className="studentStatus" role="status">
                            <span className="spinner" aria-hidden="true" /> Loading students…
                        </p>
                    )}
                    {!isLoading && visibleCount === 0 && (
                        <p className="studentStatus" role="status">No students found.</p>
                    )}
                    <div className="studentGrid" aria-busy={isLoading}>
                        {visibleStudents.map(student => (
                            <StudentCard
                                key={student.id}
                                {...student}
                            />
                        ))}
                    </div>
                </section>
            </main>
        </>
    )
}

export default App
