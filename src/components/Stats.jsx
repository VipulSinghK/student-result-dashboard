import React from "react";

function Stats({ students, totalMarks }) {
  if (students.length === 0 || totalMarks === null) return null;

  const total = students.length;
  const avgPercentage =
    students.reduce((acc, stu) => acc + (stu.marks / totalMarks) * 100, 0) /
    total;

  const maxMarks = Math.max(...students.map((stu) => stu.marks));
  const toppers = students.filter((stu) => stu.marks === maxMarks);

  return (
    <div className="mt-4 p-4 border rounded bg-gray-100">
      <p><strong>Total Students:</strong> {total}</p>
      <p><strong>Average Percentage:</strong> {avgPercentage.toFixed(2)}%</p>
      <p>
        <strong>Topper(s):</strong>{" "}
        {toppers.map((stu) => `${stu.name} (${((stu.marks / totalMarks) * 100).toFixed(2)}%)`).join(", ")}
      </p>
    </div>
  );
}

export default Stats;
