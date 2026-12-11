import PropTypes from "prop-types"
import { useContext } from "react"
import { ThemeContext } from "./ThemeContext"
import { useStudents } from "./StudentContext"

interface DashboardHeaderProps {
    title: string
    tagline: string
}

export default function DashboardHeader({ title, tagline }: DashboardHeaderProps) {
    const { theme, toggleTheme } = useContext(ThemeContext)
    const { favoriteIds } = useStudents()
    return (
        <header className="dashboardHeader">
            <div className="pageWidth headerContent">
                <div>
                    <h1>{title}</h1>
                    <p>{tagline}</p>
                </div>

                <nav aria-label="Dashboard navigation">
                    <a href="#overview">Overview</a>
                    <a href="#add-student">Add Student</a>
                    <a href="#students">Students</a>
                </nav>
                <div className="headerActions">
                    <p className="favoriteCount" role="status">Favorites: {favoriteIds.size}</p>
                    <button className="themeButton" type="button" onClick={toggleTheme}>
                        {theme === "light" ? "Dark mode" : "Light mode"}
                    </button>
                </div>
            </div>
        </header>
    )
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired
}
