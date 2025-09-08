import React, { useState, useEffect } from "react";
import AddStudentForm from "./components/AddStudentForm";
import StudentTable from "./components/StudentTable";
import Stats from "./components/Stats";

function App() {
  const [students, setStudents] = useState([]);
  const [totalMarks, setTotalMarks] = useState(null); // ✅ null means not set yet

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("students");
    const savedTotal = localStorage.getItem("totalMarks");
    if (saved) setStudents(JSON.parse(saved));
    if (savedTotal) setTotalMarks(Number(savedTotal));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
    if (totalMarks !== null) {
      localStorage.setItem("totalMarks", totalMarks);
    }
  }, [students, totalMarks]);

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

      {/* Input for Total Marks */}
      <div className="mb-4">
        <label className="mr-2 font-semibold">Total Marks of Test:</label>
        <input
          type="number"
          value={totalMarks === null ? "" : totalMarks} // ✅ allow empty
          onChange={(e) => {
            const val = e.target.value;
            setTotalMarks(val === "" ? null : Number(val)); // ✅ handle empty
          }}
          className="border p-2 rounded w-24"
          min="1"
        />
      </div>

      {/* Disable children if totalMarks not set */}
      {totalMarks === null ? (
        <p className="text-red-500 font-semibold">
          ⚠️ Please set total marks of the test before adding students.
        </p>
      ) : (
        <>
          <AddStudentForm
            addStudent={addStudent}
            students={students}
            totalMarks={totalMarks}
          />
          <StudentTable
            students={students}
            deleteStudent={deleteStudent}
            editStudent={editStudent}
            totalMarks={totalMarks}
          />
          <Stats students={students} totalMarks={totalMarks} />
        </>
      )}
    </div>
  );
}

export default App;
