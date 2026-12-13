
import { useState } from "react";

function Courses() {
  const [selectedCourse, setSelectedCourse] = useState(null);

  const courses = [
    {
      id: 1,
      name: "Computer Science Engineering",
      code: "CSE101",
      duration: "4 Years",
      department: "Computer Science",
      eligibility: "12th with Mathematics and Physics",
      description: "Learn programming, software development, databases and computer technologies.",
      subjects: ["Java", "Python", "DBMS", "Operating Systems", "Computer Networks"],
      syllabus: "Programming fundamentals, Data Structures, Algorithms, Web Development and Software Engineering."
    },
    {
      id: 2,
      name: "Information Technology",
      code: "IT102",
      duration: "4 Years",
      department: "Information Technology",
      eligibility: "12th with Mathematics and Physics",
      description: "Learn networking, web development and information systems.",
      subjects: ["Web Technology", "Cloud Computing", "Java", "Cyber Security", "Database Systems"],
      syllabus: "Web Development, Networking, Cloud Technologies and Information Systems."
    },
    {
      id: 3,
      name: "Electronics and Communication",
      code: "ECE103",
      duration: "4 Years",
      department: "Electronics",
      eligibility: "12th with Mathematics and Physics",
      description: "Learn electronics, communication systems and embedded technology.",
      subjects: ["Digital Electronics", "Signals and Systems", "Microprocessors", "VLSI", "Communication Systems"],
      syllabus: "Electronic Circuits, Digital Systems, Microprocessors and Communication Engineering."
    },
    {
      id: 4,
      name: "Computer and Communication Engineering",
      code: "CCE104",
      duration: "4 Years",
      department: "CCE",
      eligibility: "12th with Mathematics and Physics",
      description: "Learn computer science, communication technologies, networking and software development.",
      subjects: ["Java Programming", "Data Structures", "Computer Networks", "Digital Communication", "Wireless Communication", "Database Management"],
      syllabus: "Programming, Computer Architecture, Data Communication, Networking, Signal Processing and Software Development."
    },
    {
      id: 5,
      name: "Mechanical Engineering",
      code: "ME105",
      duration: "4 Years",
      department: "Mechanical",
      eligibility: "12th with Mathematics and Physics",
      description: "Learn machine design, manufacturing, thermodynamics and mechanical systems.",
      subjects: ["Engineering Mechanics", "Thermodynamics", "Fluid Mechanics", "Manufacturing Technology", "Machine Design", "CAD and CAM"],
      syllabus: "Engineering Mechanics, Material Science, Manufacturing, Thermal Engineering and Machine Design."
    },
    {
      id: 6,
      name: "Civil Engineering",
      code: "CE106",
      duration: "4 Years",
      department: "Civil",
      eligibility: "12th with Mathematics and Physics",
      description: "Learn building construction, structural design, surveying and infrastructure development.",
      subjects: ["Structural Engineering", "Surveying", "Building Materials", "Concrete Technology", "Geotechnical Engineering", "Environmental Engineering"],
      syllabus: "Construction Technology, Structural Analysis, Transportation Engineering, Water Resources and Geotechnical Engineering."
    }
  ];

  return (
    <div className="courses-page">

      <h2>📚 Courses Management</h2>
      <p>Explore all available college courses.</p>

      <div className="course-grid">

        {courses.map((course) => (
          <div className="course-card" key={course.id}>

            <h3>{course.name}</h3>

            <p><b>Course Code:</b> {course.code}</p>
            <p><b>Duration:</b> {course.duration}</p>
            <p><b>Department:</b> {course.department}</p>
            <p>{course.description}</p>

            <button
              onClick={() =>
                setSelectedCourse(
                  selectedCourse === course.id ? null : course.id
                )
              }
            >
              {selectedCourse === course.id
                ? "Hide Details"
                : "View Details"}
            </button>

            {selectedCourse === course.id && (
              <div className="course-extra-details">

                <h3>Course Details</h3>

                <p>
                  <b>Eligibility:</b> {course.eligibility}
                </p>

                <h4>Subjects</h4>

                <ul>
                  {course.subjects.map((subject, index) => (
                    <li key={index}>{subject}</li>
                  ))}
                </ul>

                <h4>Syllabus</h4>
                <p>{course.syllabus}</p>

              </div>
            )}

          </div>
        ))}

      </div>
    </div>
  );
}

export default Courses;
