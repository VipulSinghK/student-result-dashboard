import React, { useState, useEffect } from "react";
import AddStudentForm from "./components/AddStudentForm";
import StudentTable from "./components/StudentTable";
import Stats from "./components/Stats";

function App() {
  const [students, setStudents] = useState([]);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("students");
    if (saved) {
      setStudents(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage whenever students change
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Add student
  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  // Delete student
  const deleteStudent = (id) => {
    setStudents(students.filter((stu) => stu.id !== id));
  };

  // Edit student
  const editStudent = (id, updatedMarks) => {
    setStudents(
      students.map((stu) =>
        stu.id === id ? { ...stu, marks: updatedMarks } : stu
      )
    );
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">🎓 Student Result Dashboard</h1>

      <AddStudentForm addStudent={addStudent} />
      <StudentTable
        students={students}
        deleteStudent={deleteStudent}
        editStudent={editStudent}
      />
      <Stats students={students} />
    </div>
  );
}

export default App;
