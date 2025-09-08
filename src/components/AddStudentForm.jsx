import React, { useState } from "react";

function AddStudentForm({ addStudent }) {
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !marks) return;

    const newStudent = {
      id: Date.now(), // unique id
      name,
      marks: Number(marks),
    };

    addStudent(newStudent);

    // reset form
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
        placeholder="Marks"
        value={marks}
        onChange={(e) => setMarks(e.target.value)}
        className="border p-2 rounded w-1/4"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 rounded cursor-pointer">
        Add
      </button>
    </form>
  );
}

export default AddStudentForm;
