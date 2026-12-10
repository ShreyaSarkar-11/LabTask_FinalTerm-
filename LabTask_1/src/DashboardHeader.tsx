import PropTypes from "prop-types"

interface DashboardHeaderProps {
    title: string
    tagline: string
}

export default function DashboardHeader({ title, tagline }: DashboardHeaderProps) {
    return (
        <header className="dashboardHeader">
            <div className="pageWidth headerContent">
                <div>
                    <h1>{title}</h1>
                    <p>{tagline}</p>
                </div>

                <nav aria-label="Dashboard navigation">
                    <a href="#overview">Overview</a>
                    <a href="#students">Students</a>
                </nav>
            </div>
        </header>
    )
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired
}
