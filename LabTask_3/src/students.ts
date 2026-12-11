import type { StudentCardProps } from "./StudentCard"

const students: StudentCardProps[] = [
    {
        name: "Ayswarjo Sarkar",
        id: "24-55990-1",
        avatar: "AS",
        gpa: 3.96,
        major: "Information System",
        credits: 130,
        courses: [
            { courseName: "AWT", color: "blue" },
            { courseName: "Operating System", color: "blue" },
            { courseName: "Research Methodology", color: "blue" },
            { courseName: "Data Science", color: "blue" },
            { courseName: "CADD", color: "blue" },
            { courseName: "Business Communication", color: "blue" }
        ]
    },
    {
        name: "Kazi Samia Mostofa",
        id: "23-54980-3",
        avatar: "KS",
        gpa: 3.94,
        major: "Information System",
        credits: 142,
        courses: [
            { courseName: "AWT", color: "blue" },
            { courseName: "Operating System", color: "blue" },
            { courseName: "CVPR", color: "blue" },
            { courseName: "CADD", color: "blue" },
            { courseName: "Business Communication", color: "blue" },
            { courseName: "HCI", color: "blue" }
        ]
    },
    {
        name: "Md.Izaz Bin Touhid Noyon",
        id: "23-54951-3",
        avatar: "IN",
        gpa: 3.85,
        major: "Information System",
        credits: 142,
        courses: [
            { courseName: "AWT", color: "blue" },
            { courseName: "Operating System", color: "blue" },
            { courseName: "CVPR", color: "blue" },
            { courseName: "CADD", color: "blue" },
            { courseName: "Business Communication", color: "blue" },
            { courseName: "HCI", color: "blue" }
        ]
    },
    {
        name: "Nusrat Jahan",
        id: "24-56004-1",
        avatar: "NJ",
        gpa: 3.91,
        major: "Computer Science",
        credits: 126,
        courses: [
            { courseName: "Data Structures", color: "blue" },
            { courseName: "Algorithms", color: "purple" },
            { courseName: "Database Systems", color: "green" }
        ]
    }
]

export default students
