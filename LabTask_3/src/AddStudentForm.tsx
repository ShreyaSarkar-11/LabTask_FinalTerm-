import { useEffect, useState } from "react"
import type { FormEvent } from "react"
import { hasStudentId, useStudents } from "./StudentContext"

const initialValues = { name: "", id: "", major: "", gpa: "", credits: "", courses: "" }
const fields = [
    { key: "name", label: "Full Name", type: "text" },
    { key: "id", label: "Student ID", type: "text", placeholder: "24-55989-1" },
    { key: "major", label: "Major", type: "text" },
    { key: "gpa", label: "GPA", type: "number", min: 0, max: 4, step: "any", inputMode: "decimal" },
    { key: "credits", label: "Completed Credits", type: "number", min: 0, step: 1, inputMode: "numeric" },
    { key: "courses", label: "Courses (comma-separated)", type: "text" }
] as const

type Errors = Partial<Record<keyof typeof initialValues, string>>

export default function AddStudentForm() {
    const { students, addStudent } = useStudents()
    const [values, setValues] = useState(initialValues)
    const [errors, setErrors] = useState<Errors>({})
    const [notification, setNotification] = useState<{ name: string } | null>(null)

    useEffect(() => {
        if (!notification) return
        const timer = window.setTimeout(() => setNotification(null), 3000)
        return () => window.clearTimeout(timer)
    }, [notification])

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (!students) return

        const name = values.name.trim()
        const id = values.id.trim()
        const major = values.major.trim()
        const gpa = Number(values.gpa)
        const credits = Number(values.credits)
        const nextErrors: Errors = {}

        if (!name) nextErrors.name = "Enter the student's full name."
        if (!/^\d{2}-\d{5}-\d$/.test(id)) {
            nextErrors.id = "Use the format 24-55989-1."
        } else if (hasStudentId(students, id)) {
            nextErrors.id = "This student ID already exists."
        }
        if (!major) nextErrors.major = "Enter a major."
        if (!values.gpa.trim() || !Number.isFinite(gpa) || gpa < 0 || gpa > 4) {
            nextErrors.gpa = "Enter a GPA between 0 and 4.0."
        }
        if (!values.credits.trim() || !Number.isSafeInteger(credits) || credits < 0) {
            nextErrors.credits = "Enter completed credits as a whole number of 0 or more."
        }

        setErrors(nextErrors)
        if (Object.keys(nextErrors).length) return

        const courseNames = new Set(values.courses.split(",").map(course => course.trim()).filter(Boolean))
        const avatar = name.split(/\s+/).slice(0, 2).map(word => word[0]).join("").toUpperCase()

        addStudent({
            name, id, major, gpa, avatar, credits,
            courses: Array.from(courseNames, courseName => ({ courseName, color: "blue" }))
        })
        setValues(initialValues)
        setNotification({ name })
    }

    return (
        <section id="add-student" aria-labelledby="addStudentTitle">
            <h2 id="addStudentTitle">Add Student</h2>
            <form className="registrationForm" onSubmit={handleSubmit} noValidate>
                <fieldset disabled={students === null}>
                    {fields.map(({ key, label, ...input }) => (
                        <div key={key} className="formField">
                            <label htmlFor={`student-${key}`}>{label}</label>
                            <input
                                {...input}
                                id={`student-${key}`}
                                required={key !== "courses"}
                                aria-invalid={Boolean(errors[key])}
                                aria-describedby={errors[key] ? `error-${key}` : undefined}
                                value={values[key]}
                                onChange={event => setValues({ ...values, [key]: event.target.value })}
                            />
                            {errors[key] && <p id={`error-${key}`} className="fieldError">{errors[key]}</p>}
                        </div>
                    ))}
                    <button className="submitStudent" type="submit">Add Student</button>
                </fieldset>
                <div role="status">
                    {notification && <p className="successMessage">{notification.name} was added.</p>}
                </div>
            </form>
        </section>
    )
}
