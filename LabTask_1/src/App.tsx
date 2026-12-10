import DashboardHeader from "./DashboardHeader"
import StatBadge from "./StatBadge"
import StudentCard from "./StudentCard"
import students from "./students"
import "./App.css"

function App() {
    const averageGpa = students.reduce((total, student) => total + student.gpa, 0) / students.length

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
                        <StatBadge label="Total Students" value={students.length}></StatBadge>
                        <StatBadge label="Average GPA" value={averageGpa.toFixed(2)}></StatBadge>
                    </dl>
                </section>

                <section id="students" aria-labelledby="studentsTitle">
                    <h2 id="studentsTitle">Students</h2>
                    <div className="studentGrid">
                        {students.map(function renderStudent(student) {
                            return <StudentCard key={student.id} {...student}></StudentCard>
                        })}
                    </div>
                </section>
            </main>
        </>
    )
}

export default App
