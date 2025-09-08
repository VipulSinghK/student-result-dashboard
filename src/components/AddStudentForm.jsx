import React, { useState } from "react";

function AddStudentForm({ addStudent, students, totalMarks }) {
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || marks === "") return;

    // Duplicate check
    const exists = students.some(
      (stu) => stu.name.toLowerCase() === name.toLowerCase()
    );
    if (exists) {
      alert("⚠️ This student has been recorded previously!");
      return;
    }

    // Marks validation
    const marksValue = Number(marks);
    if (marksValue < 0 || marksValue > totalMarks) {
      alert(`⚠️ Marks should be between 0 and ${totalMarks}`);
      return;
    }
    if(totalMarks===0){
      alert("⚠️ Please set the total marks of the test first!");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name,
      marks: marksValue,
    };

    addStudent(newStudent);
    setName("");
    setMarks("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 rounded w-1/2"
      />
      <input
        type="number"
        placeholder={`Marks (0-${totalMarks})`}
        value={marks}
        onChange={(e) => setMarks(e.target.value)}
        className="border p-2 rounded w-1/4"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 rounded">
        Add
      </button>
    </form>
  );
}

export default AddStudentForm;
