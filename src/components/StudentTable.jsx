import React, { useState } from "react";

function StudentTable({ students, deleteStudent, editStudent, totalMarks }) {
  const [editId, setEditId] = useState(null);
  const [newMarks, setNewMarks] = useState("");

  const handleEdit = (id, marks) => {
    setEditId(id);
    setNewMarks(marks);
  };

  const handleSave = (id) => {
    const value = Number(newMarks);
    if (value < 0 || value > totalMarks) {
      alert(`⚠️ Marks should be between 0 and ${totalMarks}`);
      return;
    }
    editStudent(id, value);
    setEditId(null);
    setNewMarks("");
  };

  return (
    <table className="w-full border-collapse border">
      <thead>
        <tr className="bg-gray-200">
          <th className="border p-2">Name</th>
          <th className="border p-2">Marks</th>
          <th className="border p-2">Percentage</th>
          <th className="border p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {students.length === 0 ? (
          <tr>
            <td colSpan="4" className="text-center p-4">
              No students added yet
            </td>
          </tr>
        ) : (
          students.map((stu) => {
            const percentage = ((stu.marks / totalMarks) * 100).toFixed(2);
            return (
              <tr key={stu.id}>
                <td className="border p-2">{stu.name}</td>
                <td className="border p-2">
                  {editId === stu.id ? (
                    <input
                      type="number"
                      value={newMarks}
                      onChange={(e) => setNewMarks(e.target.value)}
                      className="border p-1 rounded"
                    />
                  ) : (
                    stu.marks
                  )}
                </td>
                <td className="border p-2">{percentage}%</td>
                <td className="border p-2 flex gap-2 justify-center">
                  {editId === stu.id ? (
                    <button
                      onClick={() => handleSave(stu.id)}
                      className="bg-green-500 text-white px-3 py-1 rounded"
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      onClick={() => handleEdit(stu.id, stu.marks)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>
                  )}
                  <button
                    onClick={() => deleteStudent(stu.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })
        )}
      </tbody>
    </table>
  );
}

export default StudentTable;
