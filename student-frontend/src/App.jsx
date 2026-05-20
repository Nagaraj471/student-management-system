import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const STUDENT_API = "http://localhost:8080/students";
  const COURSE_API = "http://localhost:8080/courses";
  const ENROLLMENT_API = "http://localhost:8080/enrollments";
  const MARKS_API = "http://localhost:8080/marks";

  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [marksList, setMarksList] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [editingStudentId, setEditingStudentId] = useState(null);

  const [courseName, setCourseName] = useState("");
  const [credits, setCredits] = useState("");
  const [editingCourseId, setEditingCourseId] = useState(null);

  const [studentId, setStudentId] = useState("");
  const [courseId, setCourseId] = useState("");
  const [semester, setSemester] = useState("");

  const [enrollmentId, setEnrollmentId] = useState("");
  const [marks, setMarks] = useState("");

  useEffect(() => {
    loadAll();
  }, []);

  function loadAll() {
    loadStudents();
    loadCourses();
    loadEnrollments();
    loadMarks();
  }

  async function loadStudents() {
    const res = await fetch(STUDENT_API);
    setStudents(await res.json());
  }

  async function loadCourses() {
    const res = await fetch(COURSE_API);
    setCourses(await res.json());
  }

  async function loadEnrollments() {
    const res = await fetch(ENROLLMENT_API);
    setEnrollments(await res.json());
  }

  async function loadMarks() {
    const res = await fetch(MARKS_API);
    setMarksList(await res.json());
  }

  async function saveStudent() {
    const student = { name, email, phone };

    const url = editingStudentId
        ? `${STUDENT_API}/${editingStudentId}`
        : STUDENT_API;

    const method = editingStudentId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student),
    });

    if (res.ok) {
      alert(editingStudentId ? "Student Updated" : "Student Added");
      setName("");
      setEmail("");
      setPhone("");
      setEditingStudentId(null);
      loadStudents();
    } else {
      alert(JSON.stringify(await res.json()));
    }
  }

  function editStudent(student) {
    setEditingStudentId(student.id);
    setName(student.name);
    setEmail(student.email);
    setPhone(student.phone);
  }

  async function deleteStudent(id) {
    const res = await fetch(`${STUDENT_API}/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      alert("Student Deleted");
      loadStudents();
    }
  }

  async function saveCourse() {
    const course = {
      courseName,
      credits,
    };

    const url = editingCourseId
        ? `${COURSE_API}/${editingCourseId}`
        : COURSE_API;

    const method = editingCourseId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(course),
    });

    if (res.ok) {
      alert(editingCourseId ? "Course Updated" : "Course Added");
      setCourseName("");
      setCredits("");
      setEditingCourseId(null);
      loadCourses();
    } else {
      alert(JSON.stringify(await res.json()));
    }
  }

  function editCourse(course) {
    setEditingCourseId(course.id);
    setCourseName(course.courseName);
    setCredits(course.credits);
  }

  async function deleteCourse(id) {
    const res = await fetch(`${COURSE_API}/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      alert("Course Deleted");
      loadCourses();
    }
  }

  async function addEnrollment() {
    const enrollment = {
      semester,
      student: { id: studentId },
      course: { id: courseId },
    };

    const res = await fetch(ENROLLMENT_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enrollment),
    });

    if (res.ok) {
      alert("Enrollment Added");
      setStudentId("");
      setCourseId("");
      setSemester("");
      loadEnrollments();
    } else {
      alert(JSON.stringify(await res.json()));
    }
  }

  async function addMarksUsingProcedure() {
    const res = await fetch(
        `${MARKS_API}/procedure?marks=${marks}&enrollmentId=${enrollmentId}`,
        {
          method: "POST",
        }
    );

    if (res.ok) {
      alert("Marks Added Using Procedure");
      setMarks("");
      setEnrollmentId("");
      loadMarks();
    } else {
      alert("Error adding marks");
    }
  }

  return (
      <div className="container">
        <h1>Student Course Registration System</h1>

        <section className="section">
          <h2>Student Management</h2>

          <div className="form-box">
            <input
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                placeholder="Enter Phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
            />

            <button onClick={saveStudent}>
              {editingStudentId ? "Update Student" : "Add Student"}
            </button>
          </div>

          <div className="grid">
            {students.map((student) => (
                <div className="card" key={student.id}>
                  <h3>{student.name}</h3>
                  <p>{student.email}</p>
                  <p>{student.phone}</p>

                  <button onClick={() => editStudent(student)}>Edit</button>
                  <button onClick={() => deleteStudent(student.id)}>Delete</button>
                </div>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>Course Management</h2>

          <div className="form-box">
            <input
                placeholder="Enter Course Name"
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
            />

            <input
                type="number"
                placeholder="Enter Credits"
                value={credits}
                onChange={(e) => setCredits(e.target.value)}
            />

            <button onClick={saveCourse}>
              {editingCourseId ? "Update Course" : "Add Course"}
            </button>
          </div>

          <div className="grid">
            {courses.map((course) => (
                <div className="card" key={course.id}>
                  <h3>{course.courseName}</h3>
                  <p>Credits: {course.credits}</p>

                  <button onClick={() => editCourse(course)}>Edit</button>
                  <button onClick={() => deleteCourse(course.id)}>Delete</button>
                </div>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>Enrollment Management</h2>

          <div className="form-box">
            <select value={studentId} onChange={(e) => setStudentId(e.target.value)}>
              <option value="">Select Student</option>
              {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
              ))}
            </select>

            <select value={courseId} onChange={(e) => setCourseId(e.target.value)}>
              <option value="">Select Course</option>
              {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.courseName}
                  </option>
              ))}
            </select>

            <input
                placeholder="Enter Semester"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
            />

            <button onClick={addEnrollment}>Add Enrollment</button>
          </div>

          <div className="grid">
            {enrollments.map((e) => (
                <div className="card" key={e.id}>
                  <h3>Enrollment ID: {e.id}</h3>
                  <p>Student: {e.student?.name}</p>
                  <p>Course: {e.course?.courseName}</p>
                  <p>Semester: {e.semester}</p>
                </div>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>Marks Management</h2>

          <div className="form-box">
            <select
                value={enrollmentId}
                onChange={(e) => setEnrollmentId(e.target.value)}
            >
              <option value="">Select Enrollment</option>
              {enrollments.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.id} - {e.student?.name} - {e.course?.courseName}
                  </option>
              ))}
            </select>

            <input
                type="number"
                placeholder="Enter Marks"
                value={marks}
                onChange={(e) => setMarks(e.target.value)}
            />

            <button onClick={addMarksUsingProcedure}>
              Add Marks Using Procedure
            </button>
          </div>

          <div className="grid">
            {marksList.map((m) => (
                <div className="card" key={m.id}>
                  <h3>{m.enrollment?.student?.name}</h3>
                  <p>Course: {m.enrollment?.course?.courseName}</p>
                  <p>Marks: {m.marks}</p>
                  <p>Grade: {m.grade}</p>
                </div>
            ))}
          </div>
        </section>
      </div>
  );
}

export default App;