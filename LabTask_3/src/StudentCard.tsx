import PropTypes from "prop-types"
import { useStudents } from "./StudentContext"
import CourseTag from "./CourseTag"
import type { CourseTagProps } from "./CourseTag"
import StatBadge from "./StatBadge"

export interface StudentCardProps {
    name: string
    id: string
    avatar: string
    gpa: number
    major: string
    credits: number
    courses: CourseTagProps[]
}

export default function StudentCard({
    name, id, avatar, gpa, major, credits, courses
}: StudentCardProps) {
    const { favoriteIds, toggleFavorite, removeStudent } = useStudents()
    const isFavorite = favoriteIds.has(id)

    return (
        <article className="studentCard">
            <div className="studentDetails">
                <span className="avatar" aria-hidden="true">{avatar}</span>
                <div>
                    <h3>{name}</h3>
                    <p>{major}</p>
                    <p className="studentId">ID {id}</p>
                </div>
            </div>

            <button
                className="favoriteButton"
                type="button"
                aria-pressed={isFavorite}
                aria-label={`Favorite ${name}`}
                onClick={() => toggleFavorite(id)}
            >
                <span aria-hidden="true">{isFavorite ? "★" : "☆"}</span> Favorite
            </button>

            <dl className="studentStats">
                <StatBadge label="GPA" value={gpa.toFixed(2)}></StatBadge>
                <StatBadge label="Credits" value={credits}></StatBadge>
            </dl>

            <h4>Enrolled Courses</h4>
            <ul className="courseList">
                {courses.map(function renderCourse(course) {
                    return (
                        <li key={course.courseName}>
                            <CourseTag courseName={course.courseName} color={course.color}></CourseTag>
                        </li>
                    )
                })}
            </ul>

            {courses.length === 0 && <p className="studentStatus">No courses listed.</p>}
            <button
                className="removeStudent"
                type="button"
                aria-label={`Remove Student: ${name}`}
                onClick={() => removeStudent(id)}
            >
                Remove Student
            </button>
        </article>
    )
}

StudentCard.propTypes = {
    name: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    gpa: PropTypes.number.isRequired,
    major: PropTypes.string.isRequired,
    credits: PropTypes.number.isRequired,
    courses: PropTypes.arrayOf(PropTypes.shape(CourseTag.propTypes).isRequired).isRequired
}
