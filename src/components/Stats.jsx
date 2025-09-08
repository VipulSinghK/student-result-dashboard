import React from "react";

function Stats({ students }) {
  if (students.length === 0) return null;

  const total = students.length;
  const avg =
    students.reduce((acc, stu) => acc + stu.marks, 0) / total;
  const topper = students.reduce((a, b) => (a.marks > b.marks ? a : b));

  return (
    <div className="mt-4 p-4 border rounded bg-gray-100">
      <p><strong>Total Students:</strong> {total}</p>
      <p><strong>Average Percentage:</strong> {avg.toFixed(2)}%</p>
      <p>
        <strong>Topper:</strong> {topper.name} ({topper.marks}%)
      </p>
    </div>
  );
}

export default Stats;
