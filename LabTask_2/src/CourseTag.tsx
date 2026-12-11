import PropTypes from "prop-types"

export interface CourseTagProps {
    courseName: string
    color: "blue" | "green" | "purple"
}

export default function CourseTag({ courseName, color }: CourseTagProps) {
    return <span className={`courseTag ${color}`}>{courseName}</span>
}

CourseTag.propTypes = {
    courseName: PropTypes.string.isRequired,
    color: PropTypes.oneOf<CourseTagProps["color"]>(["blue", "green", "purple"]).isRequired
}
