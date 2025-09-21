import React, { useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Ali", grade: 85 },
    { id: 2, name: "Sara", grade: 92 },
    { id: 3, name: "Omar", grade: 76 },
  ]);
  const [newName, setNewName] = useState("");
  const [newGrade, setNewGrade] = useState("");
  const [editId, setEditId] = useState(null);

  const addStudent = () => {
    if (!newName || !newGrade) return;
    setStudents([
      ...students,
      { id: Date.now(), name: newName, grade: parseInt(newGrade) },
    ]);
    setNewName("");
    setNewGrade("");
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  const startEdit = (id) => {
    const student = students.find((s) => s.id === id);
    setNewName(student.name);
    setNewGrade(student.grade);
    setEditId(id);
  };

  const saveEdit = () => {
    setStudents(
      students.map((s) =>
        s.id === editId ? { ...s, name: newName, grade: parseInt(newGrade) } : s
      )
    );
    setNewName("");
    setNewGrade("");
    setEditId(null);
  };

  const chartData = {
    labels: students.map((s) => s.name),
    datasets: [
      {
        label: "Grades",
        data: students.map((s) => s.grade),
        backgroundColor: "#3b82f6",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-800 mb-6 text-center">
          🎓 Student Grades Dashboard
        </h1>

        {/* Form */}
        <div className="bg-white p-4 rounded-xl shadow mb-6 flex gap-3 items-center">
          <input
            type="text"
            placeholder="Student name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="border p-2 rounded-lg flex-1 focus:ring-2 focus:ring-blue-400 outline-none"
          />
          <input
            type="number"
            placeholder="Grade"
            value={newGrade}
            onChange={(e) => setNewGrade(e.target.value)}
            className="border p-2 rounded-lg w-28 focus:ring-2 focus:ring-blue-400 outline-none"
          />
          {editId ? (
            <button
              onClick={saveEdit}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium"
            >
              Save
            </button>
          ) : (
            <button
              onClick={addStudent}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium"
            >
              Add
            </button>
          )}
        </div>

        {/* Students Table */}
        <div className="bg-white rounded-xl shadow overflow-hidden mb-6">
          <table className="w-full text-left border-collapse">
            <thead className="bg-blue-100 text-gray-700">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Grade</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr
                  key={s.id}
                  className="border-t hover:bg-gray-50 transition-colors"
                >
                  <td className="p-3">{s.name}</td>
                  <td className="p-3">{s.grade}</td>
                  <td className="p-3 flex gap-2">
                    <button
                      onClick={() => startEdit(s.id)}
                      className="bg-yellow-400 hover:bg-yellow-500 px-3 py-1 rounded-lg text-sm font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteStudent(s.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Chart */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">
            Grades Overview
          </h2>
          <Bar data={chartData} />
        </div>
      </div>
    </div>
  );
}
