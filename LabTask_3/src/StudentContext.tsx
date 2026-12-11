import { createContext, useContext, useEffect, useState } from "react"
import type { ReactNode } from "react"
import PropTypes from "prop-types"
import type { SortOrder } from "./SortControls"
import type { StudentCardProps } from "./StudentCard"
import studentData from "./students"

const storageKey = "student-dashboard.students"

export function hasStudentId(students: StudentCardProps[], id: string) {
    const digits = id.trim().replaceAll("-", "")
    return students.some(student => student.id.trim().replaceAll("-", "") === digits)
}

function readStudents(): StudentCardProps[] | null {
    try {
        const saved = localStorage.getItem(storageKey)
        const parsed = saved === null ? null : JSON.parse(saved)
        return Array.isArray(parsed) ? parsed : null
    } catch {
        return null
    }
}

interface StudentState {
    students: StudentCardProps[] | null
    query: string
    setQuery: (query: string) => void
    sortOrder: SortOrder
    setSortOrder: (order: SortOrder) => void
    favoriteIds: ReadonlySet<string>
    toggleFavorite: (id: string) => void
    addStudent: (student: StudentCardProps) => void
    removeStudent: (id: string) => void
}

export const StudentContext = createContext<StudentState | null>(null)

export function useStudents() {
    const context = useContext(StudentContext)
    if (!context) throw new Error("StudentProvider is required")
    return context
}

export function StudentProvider({ children }: { children: ReactNode }) {
    const [students, setStudents] = useState(readStudents)
    const [query, setQuery] = useState("")
    const [sortOrder, setSortOrder] = useState<SortOrder>("default")
    const [favoriteIds, setFavoriteIds] = useState(() => new Set<string>())
    const isLoading = students === null

    useEffect(() => {
        if (!isLoading) return
        const timer = window.setTimeout(() => setStudents(studentData), 1500)
        return () => window.clearTimeout(timer)
    }, [isLoading])

    useEffect(() => {
        if (students === null) return
        try {
            localStorage.setItem(storageKey, JSON.stringify(students))
        } catch (error) {
            console.warn("Unable to save the student list.", error)
        }
    }, [students])

    function toggleFavorite(id: string) {
        setFavoriteIds(current => {
            const next = new Set(current)
            if (next.has(id)) next.delete(id)
            else next.add(id)
            return next
        })
    }

    function addStudent(student: StudentCardProps) {
        setStudents(current => {
            if (!current || hasStudentId(current, student.id)) return current
            return [...current, student]
        })
    }

    function removeStudent(id: string) {
        setStudents(current => current?.filter(student => student.id !== id) ?? null)
        setFavoriteIds(current => {
            const next = new Set(current)
            next.delete(id)
            return next
        })
    }

    return (
        <StudentContext.Provider value={{
            students, query, setQuery, sortOrder, setSortOrder,
            favoriteIds, toggleFavorite, addStudent, removeStudent
        }}>
            {children}
        </StudentContext.Provider>
    )
}

StudentProvider.propTypes = { children: PropTypes.node }
