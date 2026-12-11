import PropTypes from "prop-types"

interface DashboardHeaderProps {
    title: string
    tagline: string
    favoriteCount: number
}

export default function DashboardHeader({ title, tagline, favoriteCount }: DashboardHeaderProps) {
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
                <p className="favoriteCount" role="status">Favorites: {favoriteCount}</p>
            </div>
        </header>
    )
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired,
    favoriteCount: PropTypes.number.isRequired
}
